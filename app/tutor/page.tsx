"use client";

import { useEffect, useRef, useState } from "react";
import { ui } from "@/lib/i18n";
import { useLanguage } from "@/components/LanguageContext";

type ChatMessage = { role: "user" | "assistant"; content: string };

const NO_KEY_MESSAGE: Record<string, string> = {
  gu: "AI શિક્ષક હજી સેટ થયો નથી. સર્વર પર GEMINI_API_KEY ઉમેરો અને ફરી પ્રયત્ન કરો.",
  hi: "AI शिक्षक अभी सेट नहीं हुआ है। सर्वर पर GEMINI_API_KEY जोड़ें और फिर कोशिश करें।",
};

const ERROR_MESSAGE: Record<string, string> = {
  gu: "કંઈક ખોટું થયું. થોડી વાર પછી ફરી પ્રયત્ન કરો.",
  hi: "कुछ गड़बड़ हो गई। थोड़ी देर बाद फिर कोशिश करें।",
};

export default function TutorPage() {
  const { lang } = useLanguage();
  const t = ui[lang];
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = async () => {
    const text = input.trim();
    if (!text || busy) return;

    const history: ChatMessage[] = [...messages, { role: "user", content: text }];
    setMessages([...history, { role: "assistant", content: "" }]);
    setInput("");
    setBusy(true);

    try {
      const res = await fetch("/api/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lang, messages: history }),
      });

      if (!res.ok) {
        const fallback =
          res.status === 503 ? NO_KEY_MESSAGE[lang] : ERROR_MESSAGE[lang];
        setMessages([...history, { role: "assistant", content: fallback }]);
        return;
      }

      const reader = res.body!.getReader();
      const decoder = new TextDecoder();
      let answer = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        answer += decoder.decode(value, { stream: true });
        setMessages([...history, { role: "assistant", content: answer }]);
      }
    } catch {
      setMessages([...history, { role: "assistant", content: ERROR_MESSAGE[lang] }]);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto flex max-w-2xl flex-col" style={{ minHeight: "70vh" }}>
      <h1 className="animate-fade-up text-gradient mb-4 font-heading text-2xl font-bold text-primary sm:text-3xl">
        {t.tutor}
      </h1>

      <div className="clay-card flex flex-1 flex-col gap-3 overflow-y-auto p-4 sm:p-6">
        <div className="animate-fade-up max-w-[85%] self-start rounded-2xl rounded-bl-md bg-primary-soft/20 px-4 py-3 font-semibold">
          {t.tutorIntro}
        </div>

        {messages.map((m, i) =>
          m.role === "user" ? (
            <div
              key={i}
              className="animate-fade-up max-w-[85%] self-end rounded-2xl rounded-br-md bg-primary px-4 py-3 font-semibold text-white"
            >
              {m.content}
            </div>
          ) : (
            <div
              key={i}
              className="animate-fade-up max-w-[85%] self-start whitespace-pre-wrap rounded-2xl rounded-bl-md bg-primary-soft/20 px-4 py-3 font-semibold"
            >
              {m.content || t.thinking}
            </div>
          ),
        )}
        <div ref={bottomRef} />
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send();
        }}
        className="mt-4 flex gap-2"
      >
        <label htmlFor="tutor-input" className="sr-only">
          {t.askTutor}
        </label>
        <input
          id="tutor-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t.tutorPlaceholder}
          className="clay-card flex-1 rounded-full px-5 py-3 font-semibold outline-none focus:ring-4 focus:ring-primary-soft/50"
          autoComplete="off"
        />
        <button
          type="submit"
          disabled={busy || !input.trim()}
          className="clay-btn bg-cta px-6 py-3 font-bold text-white shadow-clay-green hover:bg-cta-dark disabled:cursor-not-allowed disabled:opacity-50"
        >
          {busy ? "…" : t.send}
        </button>
      </form>
    </div>
  );
}
