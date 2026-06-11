export type Lang = "gu" | "hi";

type UIStrings = {
  appName: string;
  tagline: string;
  lessons: string;
  quiz: string;
  tutor: string;
  startLearning: string;
  takeQuiz: string;
  listen: string;
  next: string;
  previous: string;
  card: string;
  of: string;
  meaning: string;
  howToSay: string;
  example: string;
  chooseAnswer: string;
  correct: string;
  wrong: string;
  yourScore: string;
  tryAgain: string;
  backToHome: string;
  askTutor: string;
  tutorIntro: string;
  tutorPlaceholder: string;
  send: string;
  thinking: string;
  whichWordMeans: string;
  bestScore: string;
};

export const ui: Record<Lang, UIStrings> = {
  gu: {
    appName: "Bolo English",
    tagline: "ગુજરાતીમાં સમજીને અંગ્રેજી શીખો — સરળ પાઠ, ક્વિઝ અને AI શિક્ષક સાથે.",
    lessons: "પાઠ",
    quiz: "ક્વિઝ",
    tutor: "AI શિક્ષક",
    startLearning: "શીખવાનું શરૂ કરો",
    takeQuiz: "ક્વિઝ આપો",
    listen: "સાંભળો",
    next: "આગળ",
    previous: "પાછળ",
    card: "કાર્ડ",
    of: "/",
    meaning: "અર્થ",
    howToSay: "કેવી રીતે બોલવું",
    example: "ઉદાહરણ",
    chooseAnswer: "સાચો જવાબ પસંદ કરો",
    correct: "સાચું! 🎉",
    wrong: "ખોટું. સાચો જવાબ:",
    yourScore: "તમારો સ્કોર",
    tryAgain: "ફરી પ્રયત્ન કરો",
    backToHome: "મુખ્ય પાનું",
    askTutor: "શિક્ષકને પૂછો",
    tutorIntro:
      "નમસ્તે! હું તમારો AI અંગ્રેજી શિક્ષક છું. કોઈ પણ અંગ્રેજી શબ્દ, વાક્ય કે વ્યાકરણ વિશે ગુજરાતીમાં પૂછો.",
    tutorPlaceholder: "દા.ત. 'is' અને 'are' નો ઉપયોગ ક્યારે થાય?",
    send: "મોકલો",
    thinking: "વિચારી રહ્યો છું...",
    whichWordMeans: "આ શબ્દનો અંગ્રેજી અર્થ શું?",
    bestScore: "શ્રેષ્ઠ સ્કોર",
  },
  hi: {
    appName: "Bolo English",
    tagline: "हिंदी में समझकर अंग्रेज़ी सीखें — आसान पाठ, क्विज़ और AI शिक्षक के साथ।",
    lessons: "पाठ",
    quiz: "क्विज़",
    tutor: "AI शिक्षक",
    startLearning: "सीखना शुरू करें",
    takeQuiz: "क्विज़ दें",
    listen: "सुनिए",
    next: "आगे",
    previous: "पीछे",
    card: "कार्ड",
    of: "/",
    meaning: "अर्थ",
    howToSay: "कैसे बोलें",
    example: "उदाहरण",
    chooseAnswer: "सही उत्तर चुनिए",
    correct: "सही! 🎉",
    wrong: "ग़लत। सही उत्तर:",
    yourScore: "आपका स्कोर",
    tryAgain: "फिर से कोशिश करें",
    backToHome: "मुख्य पृष्ठ",
    askTutor: "शिक्षक से पूछें",
    tutorIntro:
      "नमस्ते! मैं आपका AI अंग्रेज़ी शिक्षक हूँ। कोई भी अंग्रेज़ी शब्द, वाक्य या व्याकरण के बारे में हिंदी में पूछिए।",
    tutorPlaceholder: "जैसे: 'is' और 'are' का इस्तेमाल कब होता है?",
    send: "भेजें",
    thinking: "सोच रहा हूँ...",
    whichWordMeans: "इस शब्द का अंग्रेज़ी अर्थ क्या है?",
    bestScore: "सर्वश्रेष्ठ स्कोर",
  },
};
