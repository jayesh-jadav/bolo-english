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
  generating: string;
  newSet: string;
  yourLevel: string;
  auto: string;
  autoHint: string;
  mastery: string;
  mastered: string;
  recommendTitle: string;
  recommendBody: string;
  practiceNow: string;
  paceFast: string;
  paceSteady: string;
  paceCareful: string;
  paceHintFast: string;
  paceHintSteady: string;
  paceHintCareful: string;
  levelUpMsg: string;
  levelDownMsg: string;
  nextLevelQuiz: string;
  accuracy: string;
  yourProgress: string;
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
    generating: "નવો પાઠ તૈયાર થઈ રહ્યો છે...",
    newSet: "નવા શબ્દો",
    yourLevel: "તમારું સ્તર",
    auto: "ઑટો ✨",
    autoHint: "દરેક વિષય તમારી ક્ષમતા પ્રમાણે",
    mastery: "નિપુણતા",
    mastered: "નિપુણ ✅",
    recommendTitle: "તમારા માટે સૂચન",
    recommendBody: "આ વિષય પર અભ્યાસ કરો — તમારે અહીં વધુ મહેનતની જરૂર છે.",
    practiceNow: "હમણાં અભ્યાસ કરો",
    paceFast: "ઝડપી શીખનાર 🚀",
    paceSteady: "સ્થિર શીખનાર 🎯",
    paceCareful: "ધ્યાનથી શીખનાર 🐢",
    paceHintFast: "તમે ઝડપથી શીખો છો — મોટા પાઠ આપ્યા છે.",
    paceHintSteady: "સારી ગતિ — સંતુલિત પાઠ.",
    paceHintCareful: "કોઈ ઉતાવળ નહીં — નાના પાઠ, વધુ અભ્યાસ.",
    levelUpMsg: "વાહ! તમે આગળના સ્તરે પહોંચ્યા! 🎉",
    levelDownMsg: "ચિંતા નહીં — થોડું સરળ સ્તર આપ્યું, ફરી પ્રયત્ન કરો.",
    nextLevelQuiz: "આગળના સ્તરની ક્વિઝ",
    accuracy: "ચોકસાઈ",
    yourProgress: "તમારી પ્રગતિ",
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
    generating: "नया पाठ तैयार हो रहा है...",
    newSet: "नए शब्द",
    yourLevel: "आपका स्तर",
    auto: "ऑटो ✨",
    autoHint: "हर विषय आपकी क्षमता के अनुसार",
    mastery: "महारत",
    mastered: "निपुण ✅",
    recommendTitle: "आपके लिए सुझाव",
    recommendBody: "इस विषय पर अभ्यास करें — यहाँ आपको थोड़ी और मेहनत चाहिए।",
    practiceNow: "अभी अभ्यास करें",
    paceFast: "तेज़ सीखने वाले 🚀",
    paceSteady: "स्थिर सीखने वाले 🎯",
    paceCareful: "ध्यान से सीखने वाले 🐢",
    paceHintFast: "आप तेज़ी से सीखते हैं — बड़े पाठ दिए हैं।",
    paceHintSteady: "अच्छी गति — संतुलित पाठ।",
    paceHintCareful: "कोई जल्दी नहीं — छोटे पाठ, ज़्यादा अभ्यास।",
    levelUpMsg: "वाह! आप अगले स्तर पर पहुँच गए! 🎉",
    levelDownMsg: "कोई बात नहीं — थोड़ा आसान स्तर दिया, फिर कोशिश करें।",
    nextLevelQuiz: "अगले स्तर की क्विज़",
    accuracy: "सटीकता",
    yourProgress: "आपकी प्रगति",
  },
};
