import { GoogleGenerativeAI, SchemaType, type Schema } from "@google/generative-ai";
import { NextRequest } from "next/server";
import { rateLimit, clientIp, tooMany } from "@/lib/ratelimit";

export const runtime = "nodejs";

/**
 * AI Coach — takes one English sentence written by a Gujarati/Hindi learner and
 * returns a structured correction: the fixed sentence, a plain-language reason,
 * one new vocabulary word and a follow-up question to keep practising. Returning
 * JSON (not free chat) lets the UI render each part as its own card and is what
 * makes this a teaching tool rather than a chatbot.
 */

type T = { en: string; gu: string; hi: string };

const NATIVE: Record<string, T> = {
  lang: {
    en: "English",
    gu: "Gujarati (ગુજરાતી)",
    hi: "Hindi (हिंदी)",
  },
};

const responseSchema = {
  type: SchemaType.OBJECT,
  properties: {
    corrected: {
      type: SchemaType.STRING,
      description: "The corrected, natural English sentence. If the input is already correct, repeat it unchanged.",
    },
    isCorrect: {
      type: SchemaType.BOOLEAN,
      description: "true if the learner's sentence was already correct",
    },
    explanation: {
      type: SchemaType.STRING,
      description: "Short, friendly explanation of the main fix, written in the learner's native language",
    },
    word: { type: SchemaType.STRING, description: "One useful new English word related to the sentence" },
    wordMeaning: {
      type: SchemaType.STRING,
      description: "Meaning of that word in the learner's native language",
    },
    followUp: {
      type: SchemaType.STRING,
      description: "A short, simple follow-up question in English to continue the conversation",
    },
    errorTag: {
      type: SchemaType.STRING,
      description:
        "The single main grammar error category — exactly one of: articles, tense, prepositions, word-order, subject-verb, plurals, vocabulary, spelling, other. Use \"other\" if the sentence was already correct.",
    },
  },
  required: ["corrected", "isCorrect", "explanation", "word", "wordMeaning", "followUp", "errorTag"],
} satisfies Schema;

const MODELS = ["gemini-2.5-flash-lite", "gemini-2.0-flash", "gemini-2.5-flash"];

export async function POST(req: NextRequest) {
  const rl = rateLimit(`coach:${clientIp(req)}`, 20);
  if (!rl.ok) return tooMany(rl.retryAfter);

  let body: { lang?: string; text?: string };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "invalid_json" }, { status: 400 });
  }

  const lang = body.lang === "hi" ? "hi" : "gu";
  const text = (body.text ?? "").trim().slice(0, 500);
  if (!text) return Response.json({ error: "empty" }, { status: 400 });

  if (!process.env.GEMINI_API_KEY) {
    return Response.json({ error: "missing_api_key" }, { status: 503 });
  }

  const nativeName = NATIVE.lang[lang];
  const prompt = `A working professional whose native language is ${nativeName} wrote this English sentence:
"""${text}"""
Act as a sharp, professional English coach (their goal: fluent speaking, professional writing, fewer grammar mistakes). Do not treat them as a beginner or child.
- "corrected": rewrite it as correct, natural, professional English (keep their meaning). If it is already correct, repeat it unchanged.
- "isCorrect": whether the original was already correct.
- "explanation": in clear ${nativeName}, name the grammar rule or issue and explain the single most important fix in one or two short sentences. It is fine to use grammar terms, but keep it clear.
- "word": one useful English word or phrase they could use in a professional / workplace context related to the sentence.
- "wordMeaning": that word's meaning in ${nativeName}.
- "followUp": one short English question to keep the learner practising, ideally in a work context.
- "errorTag": the single main grammar error category — exactly one of: articles, tense, prepositions, word-order, subject-verb, plurals, vocabulary, spelling, other. Use "other" if the sentence was already correct.`;

  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

  for (const modelName of MODELS) {
    try {
      const model = genAI.getGenerativeModel({
        model: modelName,
        generationConfig: {
          temperature: 0.4,
          responseMimeType: "application/json",
          responseSchema,
        },
      });
      const result = await model.generateContent(prompt);
      const parsed = JSON.parse(result.response.text()) as Record<string, unknown>;
      if (typeof parsed.corrected === "string" && typeof parsed.explanation === "string") {
        return Response.json({ ...parsed, source: "ai" });
      }
    } catch (err) {
      const status = (err as { status?: number })?.status;
      // Retry with the next model on rate-limit (429) or transient server
      // errors (5xx, e.g. 503 "high demand"); give up on client errors.
      if (status === 429 || (typeof status === "number" && status >= 500)) continue;
      console.error("coach route error:", err);
      break;
    }
  }

  return Response.json({ error: "unavailable" }, { status: 502 });
}
