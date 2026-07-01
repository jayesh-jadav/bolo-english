import { GoogleGenerativeAI, SchemaType, type Schema } from "@google/generative-ai";
import { NextRequest } from "next/server";
import { rateLimit, clientIp, tooMany } from "@/lib/ratelimit";

export const runtime = "nodejs";

/**
 * Writing assistant — takes a message a professional wrote (Slack / email /
 * chat) and rewrites it into natural, professional English in a chosen tone,
 * plus short notes (in the native language) on what was improved. This is the
 * point-of-work writing help the app was missing.
 */

type T = { en: string; gu: string; hi: string };

const NATIVE: Record<string, T> = {
  lang: { en: "English", gu: "Gujarati (ગુજરાતી)", hi: "Hindi (हिंदी)" },
};

const TONES: Record<string, string> = {
  concise: "clear and concise",
  formal: "polished and formal",
  friendly: "warm but professional",
};

const responseSchema = {
  type: SchemaType.OBJECT,
  properties: {
    rewrite: { type: SchemaType.STRING, description: "The message rewritten in natural, professional English in the requested tone" },
    changes: {
      type: SchemaType.ARRAY,
      description: "2-4 short notes, in the learner's native language, explaining the main improvements",
      items: { type: SchemaType.STRING },
    },
  },
  required: ["rewrite", "changes"],
} satisfies Schema;

const MODELS = ["gemini-2.5-flash-lite", "gemini-2.0-flash", "gemini-2.5-flash"];

export async function POST(req: NextRequest) {
  const rl = rateLimit(`write:${clientIp(req)}`, 20);
  if (!rl.ok) return tooMany(rl.retryAfter);

  let body: { lang?: string; text?: string; tone?: string };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "invalid_json" }, { status: 400 });
  }

  const lang = body.lang === "hi" ? "hi" : "gu";
  const text = (body.text ?? "").trim().slice(0, 1200);
  const tone = TONES[body.tone ?? ""] ? (body.tone as string) : "concise";
  if (!text) return Response.json({ error: "empty" }, { status: 400 });
  if (!process.env.GEMINI_API_KEY) return Response.json({ error: "missing_api_key" }, { status: 503 });

  const nativeName = NATIVE.lang[lang];
  const prompt = `A working professional whose native language is ${nativeName} wrote this message (for work — email, Slack or chat):
"""${text}"""
Rewrite it into natural, professional English with a ${TONES[tone]} tone. Keep their meaning and intent; fix grammar, word choice and awkward phrasing; make it sound like a confident professional wrote it.
- "rewrite": the improved message in English only.
- "changes": 2-4 short notes in ${nativeName} explaining the main things you improved (grammar, tone, clarity, word choice).`;

  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

  for (const modelName of MODELS) {
    try {
      const model = genAI.getGenerativeModel({
        model: modelName,
        generationConfig: { temperature: 0.5, responseMimeType: "application/json", responseSchema },
      });
      const result = await model.generateContent(prompt);
      const parsed = JSON.parse(result.response.text()) as Record<string, unknown>;
      if (typeof parsed.rewrite === "string") {
        return Response.json({ ...parsed, source: "ai" });
      }
    } catch (err) {
      const status = (err as { status?: number })?.status;
      // Retry next model on 429 or transient 5xx (e.g. 503 "high demand").
      if (status === 429 || (typeof status === "number" && status >= 500)) continue;
      console.error("write route error:", err);
      break;
    }
  }

  return Response.json({ error: "unavailable" }, { status: 502 });
}
