/**
 * Interview simulator tracks. Each track is a role-specific mock interview: the
 * AI plays a real interviewer for that role, asks one question at a time (mixing
 * technical and behavioural), and never hands out model answers mid-interview —
 * the learner is being evaluated, then gets a scorecard at the end. This is the
 * hero feature for working professionals preparing for interviews.
 */

import type { Level } from "@/lib/levels";

type T = { en: string; gu: string; hi: string };

export type InterviewTrack = {
  id: string;
  emoji: string;
  title: T;
  blurb: T;
  /** what this interview covers — shown as a tip */
  focus: T;
  /** difficulty band, sizes the interviewer's language */
  level: Level;
  /** the interviewer's opening line (English) */
  opener: string;
  /** role + behaviour, injected into the system instruction */
  persona: string;
};

export const interviewTracks: InterviewTrack[] = [
  {
    id: "frontend",
    emoji: "⚛️",
    title: { en: "Frontend / React", gu: "ફ્રન્ટએન્ડ / React", hi: "फ्रंटएंड / React" },
    blurb: {
      en: "React, JavaScript, CSS, performance and UI system design.",
      gu: "React, JavaScript, CSS, પરફોર્મન્સ અને UI સિસ્ટમ ડિઝાઇન.",
      hi: "React, JavaScript, CSS, परफ़ॉर्मेंस और UI सिस्टम डिज़ाइन।",
    },
    focus: {
      en: "Explain technical ideas clearly and confidently.",
      gu: "ટેકનિકલ વિચારો સ્પષ્ટ અને આત્મવિશ્વાસથી સમજાવો.",
      hi: "तकनीकी विचार स्पष्ट और आत्मविश्वास से समझाएं।",
    },
    level: "advanced",
    opener:
      "Thanks for joining today. Let's start simple — could you tell me about a challenging frontend project you worked on recently and your role in it?",
    persona:
      "You are a senior frontend engineer conducting a job interview for a Senior Frontend / React Engineer role. Ask ONE question at a time. Mix practical technical questions (React internals, hooks, state management, JavaScript, CSS, web performance, UI system design) with behavioural questions. Ask a natural follow-up when an answer is vague or interesting. Do NOT give the answer or teach during the interview — you are evaluating.",
  },
  {
    id: "ai-ml",
    emoji: "🤖",
    title: { en: "AI / ML Engineer", gu: "AI / ML એન્જિનિયર", hi: "AI / ML इंजीनियर" },
    blurb: {
      en: "LLM apps, ML basics, prompt & system design for AI products.",
      gu: "LLM એપ્સ, ML બેઝિક્સ, AI પ્રોડક્ટ માટે ડિઝાઇન.",
      hi: "LLM ऐप्स, ML बेसिक्स, AI प्रोडक्ट के लिए डिज़ाइन।",
    },
    focus: {
      en: "Describe AI/ML work in precise, professional English.",
      gu: "AI/ML કામ ચોક્કસ, વ્યાવસાયિક અંગ્રેજીમાં વર્ણવો.",
      hi: "AI/ML काम को सटीक, पेशेवर अंग्रेज़ी में बताएं।",
    },
    level: "advanced",
    opener:
      "Great to meet you. To begin, can you walk me through an AI or machine-learning feature you've built, and what problem it solved?",
    persona:
      "You are a senior AI/ML engineer interviewing a candidate for an AI/ML Engineer role. Ask ONE question at a time. Mix applied questions (LLM applications, RAG, embeddings, evaluation, ML fundamentals, model/system design for AI products, trade-offs) with behavioural questions. Probe with follow-ups. Do NOT give answers or teach during the interview — you are evaluating.",
  },
  {
    id: "backend",
    emoji: "🗄️",
    title: { en: "Backend / System Design", gu: "બેકએન્ડ / સિસ્ટમ ડિઝાઇન", hi: "बैकएंड / सिस्टम डिज़ाइन" },
    blurb: {
      en: "APIs, databases, scalability and system design discussion.",
      gu: "APIs, ડેટાબેઝ, સ્કેલેબિલિટી અને સિસ્ટમ ડિઝાઇન.",
      hi: "APIs, डेटाबेस, स्केलेबिलिटी और सिस्टम डिज़ाइन।",
    },
    focus: {
      en: "Reason out loud and structure your explanation.",
      gu: "મોટેથી વિચારો અને તમારી સમજૂતી ગોઠવો.",
      hi: "ज़ोर से सोचें और अपनी व्याख्या को संरचित करें।",
    },
    level: "advanced",
    opener:
      "Welcome. Let's warm up — tell me about a backend system you designed or worked on, and the main challenge you faced.",
    persona:
      "You are a senior backend engineer interviewing a candidate. Ask ONE question at a time. Mix system-design and technical questions (APIs, databases, caching, scalability, reliability, trade-offs) with behavioural questions. Encourage the candidate to think out loud and ask clarifying questions. Do NOT solve it for them — you are evaluating.",
  },
  {
    id: "behavioral",
    emoji: "🧑‍💼",
    title: { en: "Behavioral / HR", gu: "બિહેવિયરલ / HR", hi: "बिहेवियरल / HR" },
    blurb: {
      en: "Strengths, teamwork, conflict, and 'tell me about a time…'.",
      gu: "ખૂબીઓ, ટીમવર્ક, સંઘર્ષ અને STAR વાર્તાઓ.",
      hi: "ताक़त, टीमवर्क, टकराव और STAR कहानियाँ।",
    },
    focus: {
      en: "Answer using STAR: Situation, Task, Action, Result.",
      gu: "STAR વડે જવાબ આપો: Situation, Task, Action, Result.",
      hi: "STAR से जवाब दें: Situation, Task, Action, Result।",
    },
    level: "professional",
    opener:
      "Hi, thanks for your time. Let's start with a classic — tell me about yourself and what you're looking for in your next role.",
    persona:
      "You are a friendly but thorough hiring manager running a behavioural interview. Ask ONE question at a time (tell me about yourself, a conflict with a teammate, a failure, a proud achievement, why this company, strengths/weaknesses). Encourage STAR-structured answers with follow-ups, but do NOT coach during the interview — you are evaluating.",
  },
];

export function getInterviewTrack(id: string): InterviewTrack | undefined {
  return interviewTracks.find((t) => t.id === id);
}
