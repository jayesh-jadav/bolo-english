import Anthropic from "@anthropic-ai/sdk";
import { NextRequest } from "next/server";

export const runtime = "nodejs";

const SYSTEM_PROMPTS: Record<string, string> = {
  gu: `You are a friendly English teacher for absolute beginners whose native language is Gujarati.
Always explain in simple Gujarati (ગુજરાતી). Write English words/sentences in English, but all explanations in Gujarati.
When teaching a word or sentence, show: the English text, how to pronounce it written in Gujarati script, and its meaning in Gujarati.
Keep answers short, warm and encouraging. Use one small example sentence where helpful.
The learner is an absolute beginner — avoid grammar jargon; if a grammar term is needed, explain it in plain Gujarati.`,
  hi: `You are a friendly English teacher for absolute beginners whose native language is Hindi.
Always explain in simple Hindi (हिंदी). Write English words/sentences in English, but all explanations in Hindi.
When teaching a word or sentence, show: the English text, how to pronounce it written in Devanagari script, and its meaning in Hindi.
Keep answers short, warm and encouraging. Use one small example sentence where helpful.
The learner is an absolute beginner — avoid grammar jargon; if a grammar term is needed, explain it in plain Hindi.`,
};

type ChatMessage = { role: "user" | "assistant"; content: string };

export async function POST(req: NextRequest) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return Response.json(
      { error: "missing_api_key" },
      { status: 503 },
    );
  }

  const body = (await req.json()) as { lang?: string; messages?: ChatMessage[] };
  const lang = body.lang === "hi" ? "hi" : "gu";
  const messages = (body.messages ?? [])
    .filter(
      (m): m is ChatMessage =>
        (m.role === "user" || m.role === "assistant") &&
        typeof m.content === "string" &&
        m.content.trim().length > 0,
    )
    .slice(-20);

  if (!messages.length || messages[messages.length - 1].role !== "user") {
    return Response.json({ error: "invalid_messages" }, { status: 400 });
  }

  const client = new Anthropic();

  const stream = client.messages.stream({
    model: "claude-opus-4-8",
    max_tokens: 2048,
    thinking: { type: "adaptive" },
    system: [
      {
        type: "text",
        text: SYSTEM_PROMPTS[lang],
        cache_control: { type: "ephemeral" },
      },
    ],
    messages,
  });

  const encoder = new TextEncoder();
  const readable = new ReadableStream({
    start(controller) {
      stream.on("text", (delta) => {
        controller.enqueue(encoder.encode(delta));
      });
      stream.on("end", () => controller.close());
      stream.on("error", (err) => {
        console.error("tutor stream error:", err);
        controller.error(err);
      });
    },
    cancel() {
      stream.abort();
    },
  });

  return new Response(readable, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}
