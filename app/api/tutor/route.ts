import { GoogleGenerativeAI } from "@google/generative-ai";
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
  if (!process.env.GEMINI_API_KEY) {
    return Response.json(
      { error: "missing_api_key" },
      { status: 503 },
    );
  }

  let body: { lang?: string; messages?: ChatMessage[] };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "invalid_json" }, { status: 400 });
  }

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

  try {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash",
      systemInstruction: SYSTEM_PROMPTS[lang],
    });

    // Convert messages to Gemini history format (all except last user message)
    const history = messages.slice(0, -1).map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));

    const lastUserMessage = messages[messages.length - 1].content;
    const chat = model.startChat({ history });

    const encoder = new TextEncoder();
    const readable = new ReadableStream({
      async start(controller) {
        try {
          const result = await chat.sendMessageStream(lastUserMessage);
          for await (const chunk of result.stream) {
            const text = chunk.text();
            if (text) {
              controller.enqueue(encoder.encode(text));
            }
          }
          controller.close();
        } catch (err) {
          console.error("tutor stream error:", err);
          controller.error(err);
        }
      },
    });

    return new Response(readable, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    console.error("tutor route error:", err);
    return Response.json(
      { error: "internal_error", detail: err instanceof Error ? err.message : String(err) },
      { status: 500 },
    );
  }
}
