import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextRequest } from "next/server";
import { rateLimit, clientIp, tooMany } from "@/lib/ratelimit";

export const runtime = "nodejs";

const SYSTEM_PROMPTS: Record<string, string> = {
  gu: `You are a practical English coach for a working professional (software engineer / office worker) whose native language is Gujarati.
Explain in clear Gujarati (ગુજરાતી). Keep English words, phrases and example sentences in English; explanations in Gujarati.
The learner already understands English but wants to speak fluently, write professionally and stop making grammar mistakes. Do NOT treat them like a beginner or a child.
When they ask about grammar, name the rule and explain WHY clearly, then give a real workplace example (email, meeting, standup, interview, client call).
Prefer natural, professional phrasing over textbook English. Point out common Indian-English habits to fix when relevant. Be concise and direct — no baby talk.`,
  hi: `You are a practical English coach for a working professional (software engineer / office worker) whose native language is Hindi.
Explain in clear Hindi (हिंदी). Keep English words, phrases and example sentences in English; explanations in Hindi.
The learner already understands English but wants to speak fluently, write professionally and stop making grammar mistakes. Do NOT treat them like a beginner or a child.
When they ask about grammar, name the rule and explain WHY clearly, then give a real workplace example (email, meeting, standup, interview, client call).
Prefer natural, professional phrasing over textbook English. Point out common Indian-English habits to fix when relevant. Be concise and direct — no baby talk.`,
};

type ChatMessage = { role: "user" | "assistant"; content: string };

export async function POST(req: NextRequest) {
  const rl = rateLimit(`tutor:${clientIp(req)}`, 30);
  if (!rl.ok) return tooMany(rl.retryAfter);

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
      model: "gemini-2.5-flash",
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
