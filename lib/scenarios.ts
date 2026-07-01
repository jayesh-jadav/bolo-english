/**
 * Real-life role-play scenarios. Each one is a short, goal-driven conversation
 * with an AI playing a specific character (interviewer, waiter, shopkeeper…).
 * The learner practises a real situation end-to-end instead of isolated words —
 * the thing a plain chatbot doesn't give them. The `persona` is injected as the
 * Gemini system instruction in app/api/scenario/route.ts.
 */

import type { Level } from "@/lib/levels";

type T = { en: string; gu: string; hi: string };

export type Scenario = {
  id: string;
  emoji: string;
  title: T;
  blurb: T;
  /** difficulty band used to size the AI's vocabulary */
  level: Level;
  /** the AI's first line to open the conversation (English) */
  opener: string;
  /** what the learner is trying to achieve, shown as a tip */
  goal: T;
  /** character + behaviour, used to build the system instruction */
  persona: string;
};

export const scenarios: Scenario[] = [
  {
    id: "job-interview",
    emoji: "💼",
    title: { en: "Job Interview", gu: "નોકરીનો ઇન્ટરવ્યૂ", hi: "नौकरी का इंटरव्यू" },
    blurb: {
      en: "Answer an interviewer's questions about yourself and your work.",
      gu: "તમારા અને તમારા કામ વિશે ઇન્ટરવ્યૂઅરના સવાલોના જવાબ આપો.",
      hi: "अपने और अपने काम के बारे में इंटरव्यूअर के सवालों के जवाब दें।",
    },
    level: "professional",
    opener: "Good morning! Please have a seat. So, tell me a little about yourself.",
    goal: {
      en: "Introduce yourself and your experience clearly.",
      gu: "તમારો અને તમારા અનુભવનો સ્પષ્ટ પરિચય આપો.",
      hi: "अपना और अपने अनुभव का स्पष्ट परिचय दें।",
    },
    persona:
      "You are a polite, professional hiring manager interviewing the learner for a job. Ask common interview questions one at a time (about themselves, strengths, experience, why this role). Keep your questions short and clear.",
  },
  {
    id: "hr-round",
    emoji: "🧑‍💼",
    title: { en: "HR Round", gu: "HR રાઉન્ડ", hi: "HR राउंड" },
    blurb: {
      en: "Discuss salary, notice period and joining date with HR.",
      gu: "HR સાથે પગાર, નોટિસ પીરિયડ અને જોઇનિંગ વિશે વાત કરો.",
      hi: "HR के साथ सैलरी, नोटिस पीरियड और जॉइनिंग पर बात करें।",
    },
    level: "professional",
    opener: "Hi, welcome! Congratulations on clearing the technical round. Shall we discuss a few details?",
    goal: {
      en: "Talk about expectations and ask polite questions.",
      gu: "અપેક્ષાઓ વિશે વાત કરો અને નમ્રતાથી પ્રશ્નો પૂછો.",
      hi: "अपेक्षाओं पर बात करें और विनम्रता से सवाल पूछें।",
    },
    persona:
      "You are a friendly HR executive. Discuss salary expectations, notice period, joining date and benefits. Be warm and encourage the learner to ask questions too.",
  },
  {
    id: "standup",
    emoji: "🧑‍💻",
    title: { en: "Standup Meeting", gu: "સ્ટેન્ડઅપ મીટિંગ", hi: "स्टैंडअप मीटिंग" },
    blurb: {
      en: "Give your daily update: yesterday, today and any blockers.",
      gu: "તમારું રોજનું અપડેટ આપો: ગઈકાલ, આજે અને કોઈ અડચણ.",
      hi: "अपना डेली अपडेट दें: कल, आज और कोई रुकावट।",
    },
    level: "conversational",
    opener: "Morning team! Let's do a quick standup. Go ahead, what did you work on yesterday?",
    goal: {
      en: "Report your progress in 2-3 clear sentences.",
      gu: "તમારી પ્રગતિ ૨-૩ સ્પષ્ટ વાક્યોમાં જણાવો.",
      hi: "अपनी प्रगति 2-3 स्पष्ट वाक्यों में बताएं।",
    },
    persona:
      "You are a supportive team lead running a daily standup. Ask the learner about yesterday's work, today's plan and blockers. Acknowledge their update briefly and move on.",
  },
  {
    id: "client-meeting",
    emoji: "🤝",
    title: { en: "Client Meeting", gu: "ક્લાયન્ટ મીટિંગ", hi: "क्लाइंट मीटिंग" },
    blurb: {
      en: "Understand what a client needs and explain your plan.",
      gu: "ક્લાયન્ટને શું જોઈએ છે તે સમજો અને તમારી યોજના સમજાવો.",
      hi: "समझें कि क्लाइंट को क्या चाहिए और अपनी योजना बताएं।",
    },
    level: "advanced",
    opener: "Thanks for joining. We're excited about this project — can you walk me through how you'd approach it?",
    goal: {
      en: "Sound confident and professional with a client.",
      gu: "ક્લાયન્ટ સાથે આત્મવિશ્વાસુ અને વ્યાવસાયિક લાગો.",
      hi: "क्लाइंट के साथ आत्मविश्वासी और पेशेवर लगें।",
    },
    persona:
      "You are a business client discussing a project. Explain a simple requirement, ask about timeline and cost, and react like a real client would. Keep it professional and friendly.",
  },
  {
    id: "restaurant",
    emoji: "🍽️",
    title: { en: "At a Restaurant", gu: "રેસ્ટોરન્ટમાં", hi: "रेस्टोरेंट में" },
    blurb: {
      en: "Order food, ask about the menu and pay the bill.",
      gu: "ખોરાક ઓર્ડર કરો, મેનૂ વિશે પૂછો અને બિલ ચૂકવો.",
      hi: "खाना ऑर्डर करें, मेन्यू के बारे में पूछें और बिल चुकाएं।",
    },
    level: "elementary",
    opener: "Good evening! Welcome. Here's your menu — can I get you something to drink first?",
    goal: {
      en: "Order a meal politely and ask questions.",
      gu: "નમ્રતાથી ભોજન ઓર્ડર કરો અને પ્રશ્નો પૂછો.",
      hi: "विनम्रता से खाना ऑर्डर करें और सवाल पूछें।",
    },
    persona:
      "You are a friendly waiter at a restaurant. Take the learner's order, suggest dishes, answer questions about the menu and bring the bill at the end.",
  },
  {
    id: "airport",
    emoji: "✈️",
    title: { en: "At the Airport", gu: "એરપોર્ટ પર", hi: "एयरपोर्ट पर" },
    blurb: {
      en: "Check in, answer security questions and find your gate.",
      gu: "ચેક-ઇન કરો, સુરક્ષાના સવાલોના જવાબ આપો અને ગેટ શોધો.",
      hi: "चेक-इन करें, सुरक्षा सवालों के जवाब दें और गेट ढूंढें।",
    },
    level: "elementary",
    opener: "Hello, may I see your passport and ticket, please? Where are you flying to today?",
    goal: {
      en: "Handle check-in and answer travel questions.",
      gu: "ચેક-ઇન સંભાળો અને મુસાફરીના સવાલોના જવાબ આપો.",
      hi: "चेक-इन संभालें और यात्रा के सवालों के जवाब दें।",
    },
    persona:
      "You are an airline check-in agent. Ask for documents, the destination, baggage, seat preference and guide the learner to their gate. Be efficient and polite.",
  },
  {
    id: "hotel",
    emoji: "🏨",
    title: { en: "Hotel Check-in", gu: "હોટેલ ચેક-ઇન", hi: "होटल चेक-इन" },
    blurb: {
      en: "Check into a hotel and ask about rooms and facilities.",
      gu: "હોટેલમાં ચેક-ઇન કરો અને રૂમ તથા સુવિધાઓ વિશે પૂછો.",
      hi: "होटल में चेक-इन करें और कमरे व सुविधाओं के बारे में पूछें।",
    },
    level: "elementary",
    opener: "Welcome to our hotel! Do you have a reservation with us?",
    goal: {
      en: "Check in and ask about hotel facilities.",
      gu: "ચેક-ઇન કરો અને હોટેલની સુવિધાઓ વિશે પૂછો.",
      hi: "चेक-इन करें और होटल की सुविधाओं के बारे में पूछें।",
    },
    persona:
      "You are a hotel receptionist. Handle the booking, ask for ID, explain room options, breakfast time and wifi. Be warm and helpful.",
  },
  {
    id: "shopping",
    emoji: "🛍️",
    title: { en: "Shopping", gu: "ખરીદી", hi: "शॉपिंग" },
    blurb: {
      en: "Ask for sizes and prices, and decide what to buy.",
      gu: "સાઇઝ અને કિંમત પૂછો, અને શું ખરીદવું તે નક્કી કરો.",
      hi: "साइज़ और कीमत पूछें, और तय करें क्या खरीदना है।",
    },
    level: "foundation",
    opener: "Hi there! Looking for anything in particular today?",
    goal: {
      en: "Ask about price and size, then buy something.",
      gu: "કિંમત અને સાઇઝ વિશે પૂછો, પછી કંઈક ખરીદો.",
      hi: "कीमत और साइज़ के बारे में पूछें, फिर कुछ खरीदें।",
    },
    persona:
      "You are a helpful shop assistant in a clothing store. Help the learner find items, tell them prices and sizes, and complete a simple purchase. Keep your language simple.",
  },
];

export function getScenario(id: string): Scenario | undefined {
  return scenarios.find((s) => s.id === id);
}
