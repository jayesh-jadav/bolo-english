import { GoogleGenerativeAI, SchemaType, type Schema } from "@google/generative-ai";
import { NextRequest } from "next/server";
import { getInterviewTrack } from "@/lib/interview";
import { rateLimit, clientIp, tooMany } from "@/lib/ratelimit";

export const runtime = "nodejs";

/**
 * Interview scorecard — evaluates the candidate's answers after a mock interview
 * on an interview-specific rubric (communication, structure/STAR, technical
 * clarity, confidence), lists strengths and improvements in the native language,
 * and rewrites the candidate's weakest answer into a strong model answer.
 */

type ChatMessage = { role: "user" | "assistant"; content: string };

const NATIVE: Record<string, string> = { gu: "Gujarati (ગુજરાતી)", hi: "Hindi (हिंदी)" };

const responseSchema = {
  type: SchemaType.OBJECT,
  properties: {
    communication: { type: SchemaType.NUMBER, description: "0-100: clarity and fluency of spoken English" },
    structure: { type: SchemaType.NUMBER, description: "0-100: how well-structured the answers were (e.g. STAR for behavioural)" },
    technical: { type: SchemaType.NUMBER, description: "0-100: correctness and depth of technical content (for behavioural tracks, judge relevance/specificity instead)" },
    confidence: { type: SchemaType.NUMBER, description: "0-100: decisiveness and professional tone" },
    overall: { type: SchemaType.NUMBER, description: "0-100: overall interview performance" },
    verdict: { type: SchemaType.STRING, description: "One short honest line in the native language, e.g. leaning hire / needs work" },
    strengths: { type: SchemaType.ARRAY, description: "1-2 things the candidate did well, in the native language", items: { type: SchemaType.STRING } },
    improvements: { type: SchemaType.ARRAY, description: "2-3 specific, actionable improvements, in the native language", items: { type: SchemaType.STRING } },
    weakQuestion: { type: SchemaType.STRING, description: "The interviewer question whose answer was weakest (in English). Empty string if none." },
    modelAnswer: { type: SchemaType.STRING, description: "A strong, natural model answer in English to that question, tailored to what the candidate said. Empty string if weakQuestion is empty." },
  },
  required: ["communication", "structure", "technical", "confidence", "overall", "verdict", "strengths", "improvements", "weakQuestion", "modelAnswer"],
} satisfies Schema;

const MODELS = ["gemini-2.5-flash-lite", "gemini-2.0-flash", "gemini-2.5-flash"];

export async function POST(req: NextRequest) {
  const rl = rateLimit(`interview-review:${clientIp(req)}`, 15);
  if (!rl.ok) return tooMany(rl.retryAfter);

  let body: { lang?: string; trackId?: string; messages?: ChatMessage[] };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "invalid_json" }, { status: 400 });
  }

  const track = body.trackId ? getInterviewTrack(body.trackId) : undefined;
  if (!track) return Response.json({ error: "unknown_track" }, { status: 404 });

  const lang = body.lang === "hi" ? "hi" : "gu";
  const msgs = (body.messages ?? []).filter(
    (m): m is ChatMessage => (m?.role === "user" || m?.role === "assistant") && typeof m.content === "string" && m.content.trim().length > 0,
  );
  const answered = msgs.some((m) => m.role === "user");
  if (!answered) return Response.json({ error: "no_answers" }, { status: 400 });
  if (!process.env.GEMINI_API_KEY) return Response.json({ error: "missing_api_key" }, { status: 503 });

  const nativeName = NATIVE[lang];
  const transcript = msgs
    .map((m) => `${m.role === "assistant" ? "INTERVIEWER" : "CANDIDATE"}: ${m.content.trim()}`)
    .join("\n");

  const prompt = `Below is a transcript of a mock "${track.title.en}" interview. The candidate's native language is ${nativeName}; the interview was in English.
Transcript:
${transcript}

Evaluate ONLY the CANDIDATE's answers as a fair but honest interviewer.
- communication / structure / technical / confidence / overall: integers 0-100.
- verdict: one short honest line in ${nativeName}.
- strengths: 1-2 items in ${nativeName}.
- improvements: 2-3 specific, actionable items in ${nativeName}.
- weakQuestion: copy (in English) the interviewer question the candidate answered least well. Empty string if all answers were strong.
- modelAnswer: a strong, natural model answer in English to that question (tailored to the candidate's real details). Empty string if weakQuestion is empty.`;

  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

  for (const modelName of MODELS) {
    try {
      const model = genAI.getGenerativeModel({
        model: modelName,
        generationConfig: { temperature: 0.4, responseMimeType: "application/json", responseSchema },
      });
      const result = await model.generateContent(prompt);
      const parsed = JSON.parse(result.response.text()) as Record<string, unknown>;
      if (typeof parsed.overall === "number" && typeof parsed.verdict === "string") {
        return Response.json({ ...parsed, source: "ai" });
      }
    } catch (err) {
      const status = (err as { status?: number })?.status;
      // Retry next model on 429 or transient 5xx (e.g. 503 "high demand").
      if (status === 429 || (typeof status === "number" && status >= 500)) continue;
      console.error("interview-review route error:", err);
      break;
    }
  }

  return Response.json({ error: "unavailable" }, { status: 502 });
}
