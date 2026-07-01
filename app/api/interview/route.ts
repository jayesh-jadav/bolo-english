import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextRequest } from "next/server";
import { getInterviewTrack } from "@/lib/interview";
import { levelPrompt } from "@/lib/levels";
import { rateLimit, clientIp, tooMany } from "@/lib/ratelimit";

export const runtime = "nodejs";

/**
 * Interview simulator — streams a role-specific mock interview. Gemini plays the
 * interviewer (persona from lib/interview), asks one question at a time, mixes
 * technical + behavioural questions and probes with follow-ups. It deliberately
 * does NOT teach or hand out answers during the interview; feedback comes after
 * via /api/interview-review.
 */

type ChatMessage = { role: "user" | "assistant"; content: string };

const NATIVE: Record<string, string> = { gu: "Gujarati", hi: "Hindi" };

export async function POST(req: NextRequest) {
  const rl = rateLimit(`interview:${clientIp(req)}`, 30);
  if (!rl.ok) return tooMany(rl.retryAfter);

  if (!process.env.GEMINI_API_KEY) {
    return Response.json({ error: "missing_api_key" }, { status: 503 });
  }

  let body: { lang?: string; trackId?: string; messages?: ChatMessage[] };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "invalid_json" }, { status: 400 });
  }

  const track = body.trackId ? getInterviewTrack(body.trackId) : undefined;
  if (!track) return Response.json({ error: "unknown_track" }, { status: 404 });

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

  const systemInstruction = `${track.persona}
You are interviewing a candidate whose native language is ${NATIVE[lang]}, but the interview is conducted entirely in English.
You have already opened with: "${track.opener}". Continue naturally from there.
Language level to expect from the candidate: ${levelPrompt[track.level]}
Rules:
- Stay in character as the interviewer and reply ONLY in English.
- Ask ONE question at a time. Keep each turn to 1-3 natural sentences ending in a clear question.
- Probe with a short follow-up when an answer is vague, then move on to a new area.
- Do NOT give model answers, corrections or teaching during the interview — you are evaluating.
- If the candidate writes in their own language or is completely stuck, briefly encourage them to answer in English (one short nudge), then continue.
- Be professional, realistic and reasonably challenging.`;

  try {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash", systemInstruction });

    // Gemini history must start with a 'user' turn; drop the scripted opener.
    const firstUser = messages.findIndex((m) => m.role === "user");
    const history = messages
      .slice(firstUser < 0 ? messages.length : firstUser, -1)
      .map((m) => ({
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
            const t = chunk.text();
            if (t) controller.enqueue(encoder.encode(t));
          }
          controller.close();
        } catch (err) {
          console.error("interview stream error:", err);
          controller.error(err);
        }
      },
    });

    return new Response(readable, {
      headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
    });
  } catch (err) {
    console.error("interview route error:", err);
    return Response.json({ error: "internal_error" }, { status: 500 });
  }
}
