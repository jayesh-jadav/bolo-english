import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextRequest } from "next/server";
import { getScenario } from "@/lib/scenarios";
import { levelPrompt } from "@/lib/levels";
import { rateLimit, clientIp, tooMany } from "@/lib/ratelimit";

export const runtime = "nodejs";

/**
 * Scenario role-play — streams a conversation where Gemini stays in character
 * (interviewer, waiter, receptionist…) so the learner practises a whole real
 * situation. The persona comes from lib/scenarios; behaviour rules keep the
 * language simple and the turns short, and let the AI gently model a correct
 * sentence when the learner makes a clear mistake.
 */

type ChatMessage = { role: "user" | "assistant"; content: string };

const NATIVE: Record<string, string> = {
  gu: "Gujarati",
  hi: "Hindi",
};

export async function POST(req: NextRequest) {
  const rl = rateLimit(`scenario:${clientIp(req)}`, 30);
  if (!rl.ok) return tooMany(rl.retryAfter);

  if (!process.env.GEMINI_API_KEY) {
    return Response.json({ error: "missing_api_key" }, { status: 503 });
  }

  let body: { lang?: string; scenarioId?: string; messages?: ChatMessage[] };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "invalid_json" }, { status: 400 });
  }

  const scenario = body.scenarioId ? getScenario(body.scenarioId) : undefined;
  if (!scenario) return Response.json({ error: "unknown_scenario" }, { status: 404 });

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

  const systemInstruction = `${scenario.persona}
You are role-playing with an English learner whose native language is ${NATIVE[lang]}.
You have already opened the conversation by saying: "${scenario.opener}". Continue naturally from there.
Difficulty guidance: ${levelPrompt[scenario.level]}
Rules:
- Stay fully in character and reply ONLY in English.
- Keep each reply to 1-3 short, natural sentences and usually end with a question to keep the conversation going.
- If the learner makes a clear English mistake, naturally include the correct phrasing in your reply (model it, don't lecture).
- If the learner seems stuck or writes in their own language, give a tiny English hint of what they could say.
- Be warm, patient and realistic for this situation.`;

  try {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
      systemInstruction,
    });

    // Gemini requires chat history to begin with a 'user' turn, but our first
    // message is the character's scripted opener — drop any leading assistant
    // turns so history starts at the learner's first reply.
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
          console.error("scenario stream error:", err);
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
    console.error("scenario route error:", err);
    return Response.json({ error: "internal_error" }, { status: 500 });
  }
}
