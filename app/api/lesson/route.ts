import { GoogleGenerativeAI, SchemaType, type Schema } from "@google/generative-ai";
import { NextRequest } from "next/server";
import { getCategory } from "@/lib/lessons";
import { type Level, LEVELS, levelPrompt, levelLabel } from "@/lib/levels";
import { rateLimit, clientIp, tooMany } from "@/lib/ratelimit";

function asLevel(v: unknown): Level {
  return typeof v === "string" && (LEVELS as string[]).includes(v)
    ? (v as Level)
    : "conversational";
}

export const runtime = "nodejs";

// Hints that steer the model toward the right vocabulary for each category.
const TOPIC_HINTS: Record<string, string> = {
  office: "polite, natural office communication phrases — requests, acknowledgements, quick updates and everyday professional small talk",
  meetings: "English for meetings and daily standups — giving updates, reporting blockers, agreeing/disagreeing politely, summarizing and moving the discussion along",
  interviews: "English for job interviews — answering common questions, describing experience and strengths, handling behavioural questions and asking the interviewer questions",
  email: "professional email and workplace chat phrases — openings, closings, follow-ups, sharing attachments and polite requests",
  presentations: "English for giving presentations and demos — introducing, structuring, transitions, engaging the audience and wrapping up",
  tech: "practical English vocabulary and phrases software engineers use at work — code review, debugging, architecture, deployments and agile ceremonies",
};

const itemSchema = {
  type: SchemaType.OBJECT,
  properties: {
    en: { type: SchemaType.STRING, description: "The English word or short phrase" },
    gu: { type: SchemaType.STRING, description: "Gujarati translation/meaning" },
    hi: { type: SchemaType.STRING, description: "Hindi translation/meaning" },
    sayGu: { type: SchemaType.STRING, description: "How to pronounce the English, written in Gujarati script" },
    sayHi: { type: SchemaType.STRING, description: "How to pronounce the English, written in Devanagari script" },
    example: { type: SchemaType.STRING, description: "One short, simple English example sentence using the word" },
  },
  required: ["en", "gu", "hi", "sayGu", "sayHi", "example"],
} satisfies Schema;

const responseSchema = {
  type: SchemaType.OBJECT,
  properties: {
    items: { type: SchemaType.ARRAY, items: itemSchema },
  },
  required: ["items"],
} satisfies Schema;

export async function POST(req: NextRequest) {
  const rl = rateLimit(`lesson:${clientIp(req)}`, 30);
  if (!rl.ok) return tooMany(rl.retryAfter);

  let body: { slug?: string; count?: number; level?: string };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "invalid_json" }, { status: 400 });
  }

  const cat = body.slug ? getCategory(body.slug) : undefined;
  if (!cat) {
    return Response.json({ error: "unknown_category" }, { status: 404 });
  }

  const level = asLevel(body.level);
  const count = Math.min(Math.max(Number(body.count) || cat.items.length, 4), 12);

  // No key → fall back to the built-in static items so the app still works.
  if (!process.env.GEMINI_API_KEY) {
    return Response.json({ items: cat.items.slice(0, count), source: "static" });
  }

  // A throwaway seed nudges the model to return a fresh, varied set every call.
  const seed = Math.random().toString(36).slice(2, 8);

  const prompt = `Generate ${count} ${levelLabel[level].en}-level English learning cards about: ${
    TOPIC_HINTS[cat.slug] ?? cat.title.en
  }.
Each card teaches one English word or phrase to a learner whose native language is Gujarati and Hindi.
Difficulty: ${levelPrompt[level]}
Rules:
- "en": the English word/phrase only.
- "gu": its meaning in Gujarati script. "hi": its meaning in Devanagari (Hindi) script.
- "sayGu": how to pronounce the English, written in Gujarati script. "sayHi": same pronunciation in Devanagari script.
- "example": one example sentence using the word, matching the difficulty above.
- Keep words useful for this level. Do NOT repeat the same word twice.
- Give a fresh, varied selection (variety token: ${seed}). Order from easiest to slightly harder.`;

  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

  // Try cheaper, higher-quota models first; fall through on rate-limit (429).
  // flash-lite has a much larger free-tier daily quota than flash.
  const MODELS = ["gemini-2.5-flash-lite", "gemini-2.0-flash", "gemini-2.5-flash"];

  for (const modelName of MODELS) {
    try {
      const model = genAI.getGenerativeModel({
        model: modelName,
        generationConfig: {
          temperature: 1.1,
          responseMimeType: "application/json",
          responseSchema,
        },
      });

      const result = await model.generateContent(prompt);
      const parsed = JSON.parse(result.response.text()) as {
        items?: Array<Record<string, unknown>>;
      };

      const items = (parsed.items ?? [])
        .filter(
          (it) =>
            typeof it.en === "string" &&
            typeof it.gu === "string" &&
            typeof it.hi === "string" &&
            typeof it.sayGu === "string" &&
            typeof it.sayHi === "string",
        )
        .slice(0, count);

      if (items.length) {
        return Response.json({ items, source: "ai", model: modelName });
      }
    } catch (err) {
      const status = (err as { status?: number })?.status;
      // On rate-limit (429) or transient server errors (5xx, e.g. 503 "high
      // demand"), try the next model. Otherwise stop and fall back to static.
      if (status === 429 || (typeof status === "number" && status >= 500)) {
        console.warn(`lesson: ${modelName} returned ${status}, trying next model`);
        continue;
      }
      console.error("lesson route error:", err);
      break;
    }
  }

  // All models exhausted/failed — fall back to built-in static items.
  return Response.json({ items: cat.items.slice(0, count), source: "static" });
}
