import { GoogleGenerativeAI, SchemaType, type Schema } from "@google/generative-ai";
import { NextRequest } from "next/server";
import { getScenario } from "@/lib/scenarios";
import { rateLimit, clientIp, tooMany } from "@/lib/ratelimit";

export const runtime = "nodejs";

/**
 * Scenario scorecard — after a role-play finishes, evaluate ONLY the learner's
 * turns and return a structured report: fluency / grammar / relevance scores,
 * two concrete tips in the native language, and one rewrite of a weak sentence.
 * This is what turns the role-play from a chat toy into real practice with
 * feedback. Structured JSON (responseSchema) so the UI can render a scorecard.
 */

type ChatMessage = { role: "user" | "assistant"; content: string };

const NATIVE: Record<string, string> = { gu: "Gujarati (ગુજરાતી)", hi: "Hindi (हिंदी)" };

const responseSchema = {
  type: SchemaType.OBJECT,
  properties: {
    fluency: { type: SchemaType.NUMBER, description: "0-100: how natural and connected the learner's English was" },
    grammar: { type: SchemaType.NUMBER, description: "0-100: grammatical correctness of the learner's turns" },
    relevance: { type: SchemaType.NUMBER, description: "0-100: how well the learner responded to the situation and its goal" },
    overall: { type: SchemaType.NUMBER, description: "0-100: overall performance for this role-play" },
    summary: { type: SchemaType.STRING, description: "1-2 warm, honest sentences in the learner's native language" },
    tips: {
      type: SchemaType.ARRAY,
      description: "2-3 short, concrete improvements written in the learner's native language",
      items: { type: SchemaType.STRING },
    },
    rewriteOriginal: { type: SchemaType.STRING, description: "One real sentence the learner actually wrote that could be improved (in English). Empty string if every turn was already strong." },
    rewriteBetter: { type: SchemaType.STRING, description: "A more natural, professional English version of that sentence. Empty string if none." },
  },
  required: ["fluency", "grammar", "relevance", "overall", "summary", "tips", "rewriteOriginal", "rewriteBetter"],
} satisfies Schema;

const MODELS = ["gemini-2.5-flash-lite", "gemini-2.0-flash", "gemini-2.5-flash"];

export async function POST(req: NextRequest) {
  const rl = rateLimit(`scenario-review:${clientIp(req)}`, 15);
  if (!rl.ok) return tooMany(rl.retryAfter);

  let body: { lang?: string; scenarioId?: string; messages?: ChatMessage[] };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "invalid_json" }, { status: 400 });
  }

  const scenario = body.scenarioId ? getScenario(body.scenarioId) : undefined;
  if (!scenario) return Response.json({ error: "unknown_scenario" }, { status: 404 });

  const lang = body.lang === "hi" ? "hi" : "gu";
  const userTurns = (body.messages ?? [])
    .filter((m): m is ChatMessage => m?.role === "user" && typeof m.content === "string" && m.content.trim().length > 0)
    .map((m) => m.content.trim());

  if (!userTurns.length) return Response.json({ error: "no_turns" }, { status: 400 });
  if (!process.env.GEMINI_API_KEY) return Response.json({ error: "missing_api_key" }, { status: 503 });

  const nativeName = NATIVE[lang];
  const transcript = userTurns.map((t, i) => `${i + 1}. ${t}`).join("\n");
  const prompt = `A working professional whose native language is ${nativeName} just finished a role-play: "${scenario.title.en}".
Goal of the role-play: ${scenario.goal.en}
Here is EVERYTHING the learner said (their turns only), in order:
${transcript}

Evaluate ONLY the learner's English (ignore the AI character). Be honest but encouraging.
- fluency / grammar / relevance / overall: integers 0-100.
- summary: 1-2 sentences in ${nativeName}.
- tips: 2-3 short, specific, actionable improvements in ${nativeName}.
- rewriteOriginal: pick ONE sentence they actually wrote that could be more natural/professional (copy it in English). If every turn was already strong, use an empty string.
- rewriteBetter: an improved English version of that sentence (empty string if rewriteOriginal is empty).`;

  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

  for (const modelName of MODELS) {
    try {
      const model = genAI.getGenerativeModel({
        model: modelName,
        generationConfig: { temperature: 0.4, responseMimeType: "application/json", responseSchema },
      });
      const result = await model.generateContent(prompt);
      const parsed = JSON.parse(result.response.text()) as Record<string, unknown>;
      if (typeof parsed.overall === "number" && typeof parsed.summary === "string") {
        return Response.json({ ...parsed, source: "ai" });
      }
    } catch (err) {
      const status = (err as { status?: number })?.status;
      // Retry next model on 429 or transient 5xx (e.g. 503 "high demand").
      if (status === 429 || (typeof status === "number" && status >= 500)) continue;
      console.error("scenario-review route error:", err);
      break;
    }
  }

  return Response.json({ error: "unavailable" }, { status: 502 });
}
