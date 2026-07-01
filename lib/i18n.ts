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
  // stages / onboarding
  yourStage: string;
  chooseStage: string;
  placementTitle: string;
  placementIntro: string;
  getStarted: string;
  startHere: string;
  weStartYou: string;
  retakePlacement: string;
  notSure: string;
  // skill modes
  skillRead: string;
  skillListen: string;
  skillSpeak: string;
  skillWrite: string;
  practice: string;
  test: string;
  // listen
  listenPrompt: string;
  playAgain: string;
  revealMeaning: string;
  // speak
  speakPrompt: string;
  tapToSpeak: string;
  listeningNow: string;
  youSaid: string;
  speakGreat: string;
  speakTry: string;
  micUnsupported: string;
  // write
  writePrompt: string;
  typeHere: string;
  check: string;
  showAnswer: string;
  writeCorrect: string;
  writeWrong: string;
  // ── product modules ──
  themeToggle: string;
  navHome: string;
  coach: string;
  dashSub: string;
  dailyGoal: string;
  dayStreak: string;
  streak: string;
  xp: string;
  rank: string;
  words: string;
  goalMet: string;
  xpToGoal: string;
  modulesTitle: string;
  weeklyActivity: string;
  weakAreas: string;
  strongAreas: string;
  badgesTitle: string;
  noBadges: string;
  viewProgress: string;
  rankUp: string;
  badgeEarned: string;
  // coach
  coachTitle: string;
  coachIntro: string;
  coachPlaceholder: string;
  correction: string;
  explanationLabel: string;
  newWordLabel: string;
  practiceQ: string;
  alreadyCorrect: string;
  coachError: string;
  saveWord: string;
  savedWord: string;
  errorRadarTitle: string;
  // scenarios
  scenariosTitle: string;
  scenariosIntro: string;
  yourGoal: string;
  typeReply: string;
  youLabel: string;
  finishPractice: string;
  practiceComplete: string;
  grammarLabel: string;
  relevanceLabel: string;
  scorecardTitle: string;
  scorecardTips: string;
  scorecardRewrite: string;
  scoring: string;
  // interview simulator
  interviewTitle: string;
  interviewIntro: string;
  interviewFocus: string;
  startInterview: string;
  endInterview: string;
  communicationLabel: string;
  structureLabel: string;
  technicalLabel: string;
  verdictLabel: string;
  strengthsLabel: string;
  improvementsLabel: string;
  modelAnswerLabel: string;
  // writing assistant
  writeTitle: string;
  writeIntro: string;
  writePlaceholder2: string;
  toneLabel: string;
  toneConcise: string;
  toneFormal: string;
  toneFriendly: string;
  improveBtn: string;
  rewriteLabel: string;
  changesLabel: string;
  copyBtn: string;
  copiedBtn: string;
  // auth / accounts
  authLogIn: string;
  authSignUp: string;
  authLogOut: string;
  authEmail: string;
  authPassword: string;
  authContinueGoogle: string;
  authOrEmail: string;
  authNeedAccount: string;
  authHaveAccount: string;
  authCheckEmail: string;
  authError: string;
  authNotConfigured: string;
  authSubtitle: string;
  authAccount: string;
  // daily
  dailyTitle: string;
  dailyIntro: string;
  dailyDone: string;
  dailyDoneBody: string;
  startChallenge: string;
  todaysFocus: string;
  // speaking
  speakingTitle: string;
  speakingIntro: string;
  pronunciationLabel: string;
  fluencyLabel: string;
  confidenceLabel: string;
  overallLabel: string;
  tipGreat: string;
  tipGood: string;
  tipSlow: string;
  tipUnclear: string;
  nextSentence: string;
  readAloud: string;
  // vocab
  vocabTitle: string;
  reviewTitle: string;
  noReviews: string;
  knewIt: string;
  didntKnow: string;
  savedWords: string;
  vocabEmpty: string;
  reviewComplete: string;
  due: string;
  masteredWords: string;
  // progress
  vocabGrowth: string;
  recommendationsTitle: string;
  overallAccuracy: string;
  // onboarding extensions
  askName: string;
  namePlaceholder: string;
  askGoal: string;
  askTime: string;
  minPerDay: string;
  skip: string;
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
    yourStage: "તમારો તબક્કો",
    chooseStage: "તમારો તબક્કો પસંદ કરો",
    placementTitle: "ચાલો તમારી શરૂઆત શોધીએ",
    placementIntro: "થોડા સવાલોના જવાબ આપો — અમે તમારા માટે યોગ્ય તબક્કો નક્કી કરીશું.",
    getStarted: "શરૂ કરો",
    startHere: "અહીંથી શરૂ કરો",
    weStartYou: "અમે તમને અહીંથી શરૂ કરાવીશું",
    retakePlacement: "ફરી ટેસ્ટ આપો",
    notSure: "ખબર નથી? ઝડપી ટેસ્ટ આપો",
    skillRead: "વાંચો",
    skillListen: "સાંભળો",
    skillSpeak: "બોલો",
    skillWrite: "લખો",
    practice: "અભ્યાસ",
    test: "ટેસ્ટ",
    listenPrompt: "સાંભળો અને અર્થ વિચારો",
    playAgain: "ફરી સાંભળો",
    revealMeaning: "અર્થ બતાવો",
    speakPrompt: "આ શબ્દ મોટેથી બોલો",
    tapToSpeak: "બોલવા માટે દબાવો",
    listeningNow: "સાંભળી રહ્યો છું...",
    youSaid: "તમે કહ્યું",
    speakGreat: "સરસ ઉચ્ચાર! 🎉",
    speakTry: "ફરી પ્રયત્ન કરો",
    micUnsupported: "આ બ્રાઉઝરમાં માઇક કામ કરતું નથી. Chrome વાપરો.",
    writePrompt: "આ શબ્દ અંગ્રેજીમાં લખો",
    typeHere: "અહીં લખો...",
    check: "તપાસો",
    showAnswer: "જવાબ બતાવો",
    writeCorrect: "બરાબર! 🎉",
    writeWrong: "ફરી પ્રયત્ન કરો. સાચો જવાબ:",
    themeToggle: "થીમ બદલો",
    navHome: "હોમ",
    coach: "AI કોચ",
    dashSub: "ચાલો આજે અંગ્રેજી શીખીએ!",
    dailyGoal: "આજનું લક્ષ્ય",
    dayStreak: "દિવસની સ્ટ્રીક",
    streak: "સ્ટ્રીક",
    xp: "XP",
    rank: "રેન્ક",
    words: "શબ્દો",
    goalMet: "આજનું લક્ષ્ય પૂર્ણ! 🎉",
    xpToGoal: "XP બાકી",
    modulesTitle: "શું શીખશો?",
    weeklyActivity: "આ અઠવાડિયું",
    weakAreas: "નબળા વિષયો",
    strongAreas: "મજબૂત વિષયો",
    badgesTitle: "તમારા બેજ",
    noBadges: "હજી કોઈ બેજ નથી — શીખવાનું શરૂ કરો!",
    viewProgress: "પૂરી પ્રગતિ જુઓ",
    rankUp: "નવો રેન્ક! 🎉",
    badgeEarned: "નવો બેજ મળ્યો!",
    coachTitle: "AI કોચ",
    coachIntro: "તમારું કોઈ પણ અંગ્રેજી વાક્ય લખો — હું તેને સુધારીશ, સમજાવીશ અને નવો શબ્દ શીખવીશ.",
    coachPlaceholder: "દા.ત. I go office yesterday",
    correction: "સુધારો",
    explanationLabel: "સમજૂતી",
    newWordLabel: "નવો શબ્દ",
    practiceQ: "અભ્યાસ પ્રશ્ન",
    alreadyCorrect: "એકદમ સાચું! 🎉",
    coachError: "અત્યારે કોચ ઉપલબ્ધ નથી. થોડી વાર પછી પ્રયત્ન કરો.",
    saveWord: "શબ્દ સાચવો",
    savedWord: "સાચવ્યું ✓",
    errorRadarTitle: "તમારી વારંવારની ભૂલો",
    scenariosTitle: "રોલ-પ્લે અભ્યાસ",
    scenariosIntro: "વાસ્તવિક પરિસ્થિતિમાં અંગ્રેજી બોલવાનો અભ્યાસ કરો.",
    yourGoal: "તમારું લક્ષ્ય",
    typeReply: "તમારો જવાબ લખો...",
    youLabel: "તમે",
    finishPractice: "પૂર્ણ કરો (+XP)",
    practiceComplete: "સરસ અભ્યાસ! 🎉",
    grammarLabel: "વ્યાકરણ",
    relevanceLabel: "સુસંગતતા",
    scorecardTitle: "તમારું સ્કોરકાર્ડ",
    scorecardTips: "સુધારવા માટે",
    scorecardRewrite: "આમ કહો તો વધુ સારું",
    scoring: "તમારા જવાબોનું મૂલ્યાંકન થઈ રહ્યું છે...",
    interviewTitle: "ઇન્ટરવ્યૂ સિમ્યુલેટર",
    interviewIntro: "AI ઇન્ટરવ્યૂઅર સાથે મોક ઇન્ટરવ્યૂ આપો — અંતે સ્કોરકાર્ડ અને મોડેલ જવાબ મેળવો.",
    interviewFocus: "ધ્યાન",
    startInterview: "ઇન્ટરવ્યૂ શરૂ કરો",
    endInterview: "ઇન્ટરવ્યૂ પૂરું કરો",
    communicationLabel: "કમ્યુનિકેશન",
    structureLabel: "રચના",
    technicalLabel: "ટેકનિકલ",
    verdictLabel: "ચુકાદો",
    strengthsLabel: "ખૂબીઓ",
    improvementsLabel: "સુધારો",
    modelAnswerLabel: "મોડેલ જવાબ",
    writeTitle: "લેખન સહાયક",
    writeIntro: "તમારો ઈમેલ કે Slack સંદેશ પેસ્ટ કરો — હું તેને વ્યાવસાયિક અંગ્રેજીમાં ફરીથી લખી આપીશ.",
    writePlaceholder2: "દા.ત. i cant come office today i am not feeling well",
    toneLabel: "ટોન",
    toneConcise: "સંક્ષિપ્ત",
    toneFormal: "ઔપચારિક",
    toneFriendly: "મૈત્રીપૂર્ણ",
    improveBtn: "સુધારો",
    rewriteLabel: "સુધારેલો સંદેશ",
    changesLabel: "શું બદલ્યું",
    copyBtn: "કૉપિ કરો",
    copiedBtn: "કૉપિ થયું ✓",
    authLogIn: "લોગિન",
    authSignUp: "એકાઉન્ટ બનાવો",
    authLogOut: "લોગ આઉટ",
    authEmail: "ઈમેલ",
    authPassword: "પાસવર્ડ",
    authContinueGoogle: "Google થી ચાલુ રાખો",
    authOrEmail: "અથવા ઈમેલથી",
    authNeedAccount: "નવા છો? એકાઉન્ટ બનાવો",
    authHaveAccount: "પહેલેથી એકાઉન્ટ છે? લોગિન કરો",
    authCheckEmail: "તમારું ઈમેલ તપાસો — પુષ્ટિ લિંક મોકલી છે.",
    authError: "કંઈક ખોટું થયું. ફરી પ્રયત્ન કરો.",
    authNotConfigured: "ક્લાઉડ એકાઉન્ટ હજી સેટ નથી. પ્રગતિ આ બ્રાઉઝરમાં સાચવાય છે.",
    authSubtitle: "તમારી પ્રગતિ સાચવો અને બધા ડિવાઇસ પર સિંક કરો.",
    authAccount: "એકાઉન્ટ",
    dailyTitle: "આજનો પડકાર",
    dailyIntro: "આજે થોડી મિનિટ — તમારી સ્ટ્રીક જાળવો અને XP કમાવો.",
    dailyDone: "આજનો પડકાર પૂર્ણ! 🎉",
    dailyDoneBody: "કાલે ફરી આવો અને સ્ટ્રીક જાળવી રાખો.",
    startChallenge: "પડકાર શરૂ કરો",
    todaysFocus: "આજનો વિષય",
    speakingTitle: "બોલવાનો અભ્યાસ",
    speakingIntro: "વાક્ય મોટેથી બોલો — તમારો ઉચ્ચાર, પ્રવાહ અને આત્મવિશ્વાસ માપો.",
    pronunciationLabel: "ઉચ્ચાર",
    fluencyLabel: "પ્રવાહ",
    confidenceLabel: "આત્મવિશ્વાસ",
    overallLabel: "કુલ સ્કોર",
    tipGreat: "ઉત્તમ! એકદમ સ્પષ્ટ. 🎉",
    tipGood: "સારું! થોડો વધુ અભ્યાસ કરો.",
    tipSlow: "થોડું વધુ ઝડપથી અને સહજ બોલો.",
    tipUnclear: "ધીમે અને સ્પષ્ટ બોલો, દરેક શબ્દ પર ધ્યાન આપો.",
    nextSentence: "આગળનું વાક્ય",
    readAloud: "આ વાક્ય મોટેથી વાંચો",
    vocabTitle: "શબ્દભંડોળ",
    reviewTitle: "આજની સમીક્ષા",
    noReviews: "આજે સમીક્ષા માટે કોઈ શબ્દ બાકી નથી. 🎉",
    knewIt: "આવડ્યું ✓",
    didntKnow: "ભૂલી ગયો ✗",
    savedWords: "સાચવેલા શબ્દો",
    vocabEmpty: "હજી કોઈ શબ્દ સાચવ્યો નથી. પાઠમાં શબ્દ પર '+' દબાવી સાચવો.",
    reviewComplete: "સમીક્ષા પૂર્ણ! 🎉",
    due: "બાકી",
    masteredWords: "નિપુણ શબ્દો",
    vocabGrowth: "શબ્દભંડોળ વૃદ્ધિ",
    recommendationsTitle: "તમારા માટે ભલામણ",
    overallAccuracy: "કુલ ચોકસાઈ",
    askName: "તમારું નામ શું છે?",
    namePlaceholder: "તમારું નામ",
    askGoal: "તમારું મુખ્ય લક્ષ્ય શું છે?",
    askTime: "રોજ કેટલો સમય આપી શકશો?",
    minPerDay: "મિનિટ/દિવસ",
    skip: "છોડો",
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
    yourStage: "आपका चरण",
    chooseStage: "अपना चरण चुनें",
    placementTitle: "आइए आपकी शुरुआत ढूँढें",
    placementIntro: "कुछ सवालों के जवाब दें — हम आपके लिए सही चरण तय करेंगे।",
    getStarted: "शुरू करें",
    startHere: "यहाँ से शुरू करें",
    weStartYou: "हम आपको यहाँ से शुरू कराएँगे",
    retakePlacement: "फिर से टेस्ट दें",
    notSure: "पता नहीं? जल्दी टेस्ट दें",
    skillRead: "पढ़ें",
    skillListen: "सुनें",
    skillSpeak: "बोलें",
    skillWrite: "लिखें",
    practice: "अभ्यास",
    test: "टेस्ट",
    listenPrompt: "सुनें और अर्थ सोचें",
    playAgain: "फिर सुनें",
    revealMeaning: "अर्थ दिखाएँ",
    speakPrompt: "इस शब्द को ज़ोर से बोलें",
    tapToSpeak: "बोलने के लिए दबाएँ",
    listeningNow: "सुन रहा हूँ...",
    youSaid: "आपने कहा",
    speakGreat: "बढ़िया उच्चारण! 🎉",
    speakTry: "फिर कोशिश करें",
    micUnsupported: "इस ब्राउज़र में माइक काम नहीं करता। Chrome का उपयोग करें।",
    writePrompt: "इस शब्द को अंग्रेज़ी में लिखें",
    typeHere: "यहाँ लिखें...",
    check: "जाँचें",
    showAnswer: "उत्तर दिखाएँ",
    writeCorrect: "सही! 🎉",
    writeWrong: "फिर कोशिश करें। सही उत्तर:",
    themeToggle: "थीम बदलें",
    navHome: "होम",
    coach: "AI कोच",
    dashSub: "आइए आज अंग्रेज़ी सीखें!",
    dailyGoal: "आज का लक्ष्य",
    dayStreak: "दिन की स्ट्रीक",
    streak: "स्ट्रीक",
    xp: "XP",
    rank: "रैंक",
    words: "शब्द",
    goalMet: "आज का लक्ष्य पूरा! 🎉",
    xpToGoal: "XP बाकी",
    modulesTitle: "क्या सीखेंगे?",
    weeklyActivity: "इस सप्ताह",
    weakAreas: "कमज़ोर विषय",
    strongAreas: "मज़बूत विषय",
    badgesTitle: "आपके बैज",
    noBadges: "अभी कोई बैज नहीं — सीखना शुरू करें!",
    viewProgress: "पूरी प्रगति देखें",
    rankUp: "नया रैंक! 🎉",
    badgeEarned: "नया बैज मिला!",
    coachTitle: "AI कोच",
    coachIntro: "अपना कोई भी अंग्रेज़ी वाक्य लिखें — मैं उसे सुधारूँगा, समझाऊँगा और नया शब्द सिखाऊँगा।",
    coachPlaceholder: "जैसे: I go office yesterday",
    correction: "सुधार",
    explanationLabel: "समझाइश",
    newWordLabel: "नया शब्द",
    practiceQ: "अभ्यास सवाल",
    alreadyCorrect: "बिल्कुल सही! 🎉",
    coachError: "अभी कोच उपलब्ध नहीं है। थोड़ी देर बाद कोशिश करें।",
    saveWord: "शब्द सहेजें",
    savedWord: "सहेजा ✓",
    errorRadarTitle: "आपकी बार-बार होने वाली गलतियाँ",
    scenariosTitle: "रोल-प्ले अभ्यास",
    scenariosIntro: "असली परिस्थिति में अंग्रेज़ी बोलने का अभ्यास करें।",
    yourGoal: "आपका लक्ष्य",
    typeReply: "अपना जवाब लिखें...",
    youLabel: "आप",
    finishPractice: "पूरा करें (+XP)",
    practiceComplete: "बढ़िया अभ्यास! 🎉",
    grammarLabel: "व्याकरण",
    relevanceLabel: "प्रासंगिकता",
    scorecardTitle: "आपका स्कोरकार्ड",
    scorecardTips: "सुधार के लिए",
    scorecardRewrite: "ऐसे कहें तो बेहतर",
    scoring: "आपके जवाबों का मूल्यांकन हो रहा है...",
    interviewTitle: "इंटरव्यू सिम्युलेटर",
    interviewIntro: "AI इंटरव्यूअर के साथ मॉक इंटरव्यू दें — अंत में स्कोरकार्ड और मॉडल जवाब पाएं।",
    interviewFocus: "फ़ोकस",
    startInterview: "इंटरव्यू शुरू करें",
    endInterview: "इंटरव्यू खत्म करें",
    communicationLabel: "कम्युनिकेशन",
    structureLabel: "संरचना",
    technicalLabel: "टेक्निकल",
    verdictLabel: "फ़ैसला",
    strengthsLabel: "ताक़त",
    improvementsLabel: "सुधार",
    modelAnswerLabel: "मॉडल जवाब",
    writeTitle: "लेखन सहायक",
    writeIntro: "अपना ईमेल या Slack संदेश पेस्ट करें — मैं उसे पेशेवर अंग्रेज़ी में दोबारा लिख दूँगा।",
    writePlaceholder2: "जैसे: i cant come office today i am not feeling well",
    toneLabel: "टोन",
    toneConcise: "संक्षिप्त",
    toneFormal: "औपचारिक",
    toneFriendly: "मित्रवत",
    improveBtn: "बेहतर करें",
    rewriteLabel: "बेहतर संदेश",
    changesLabel: "क्या बदला",
    copyBtn: "कॉपी करें",
    copiedBtn: "कॉपी हुआ ✓",
    authLogIn: "लॉगिन",
    authSignUp: "अकाउंट बनाएं",
    authLogOut: "लॉग आउट",
    authEmail: "ईमेल",
    authPassword: "पासवर्ड",
    authContinueGoogle: "Google से जारी रखें",
    authOrEmail: "या ईमेल से",
    authNeedAccount: "नए हैं? अकाउंट बनाएं",
    authHaveAccount: "पहले से अकाउंट है? लॉगिन करें",
    authCheckEmail: "अपना ईमेल जांचें — पुष्टि लिंक भेजा है।",
    authError: "कुछ गलत हुआ। फिर से कोशिश करें।",
    authNotConfigured: "क्लाउड अकाउंट अभी सेट नहीं है। प्रगति इसी ब्राउज़र में सहेजी जाती है।",
    authSubtitle: "अपनी प्रगति सहेजें और सभी डिवाइस पर सिंक करें।",
    authAccount: "अकाउंट",
    dailyTitle: "आज की चुनौती",
    dailyIntro: "आज कुछ मिनट — अपनी स्ट्रीक बनाए रखें और XP कमाएं।",
    dailyDone: "आज की चुनौती पूरी! 🎉",
    dailyDoneBody: "कल फिर आएं और स्ट्रीक बनाए रखें।",
    startChallenge: "चुनौती शुरू करें",
    todaysFocus: "आज का विषय",
    speakingTitle: "बोलने का अभ्यास",
    speakingIntro: "वाक्य ज़ोर से बोलें — अपना उच्चारण, प्रवाह और आत्मविश्वास मापें।",
    pronunciationLabel: "उच्चारण",
    fluencyLabel: "प्रवाह",
    confidenceLabel: "आत्मविश्वास",
    overallLabel: "कुल स्कोर",
    tipGreat: "उत्तम! बिल्कुल स्पष्ट। 🎉",
    tipGood: "अच्छा! थोड़ा और अभ्यास करें।",
    tipSlow: "थोड़ा और तेज़ और सहज बोलें।",
    tipUnclear: "धीरे और स्पष्ट बोलें, हर शब्द पर ध्यान दें।",
    nextSentence: "अगला वाक्य",
    readAloud: "इस वाक्य को ज़ोर से पढ़ें",
    vocabTitle: "शब्दावली",
    reviewTitle: "आज की समीक्षा",
    noReviews: "आज समीक्षा के लिए कोई शब्द बाकी नहीं। 🎉",
    knewIt: "आता था ✓",
    didntKnow: "भूल गया ✗",
    savedWords: "सहेजे शब्द",
    vocabEmpty: "अभी कोई शब्द सहेजा नहीं। पाठ में शब्द पर '+' दबाकर सहेजें।",
    reviewComplete: "समीक्षा पूरी! 🎉",
    due: "बाकी",
    masteredWords: "निपुण शब्द",
    vocabGrowth: "शब्दावली वृद्धि",
    recommendationsTitle: "आपके लिए सिफ़ारिश",
    overallAccuracy: "कुल सटीकता",
    askName: "आपका नाम क्या है?",
    namePlaceholder: "आपका नाम",
    askGoal: "आपका मुख्य लक्ष्य क्या है?",
    askTime: "रोज़ कितना समय दे सकेंगे?",
    minPerDay: "मिनट/दिन",
    skip: "छोड़ें",
  },
};
