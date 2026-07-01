export type WordItem = {
  en: string;
  /** Gujarati translation */
  gu: string;
  /** Hindi translation */
  hi: string;
  /** English pronunciation written in Gujarati script */
  sayGu: string;
  /** English pronunciation written in Devanagari script */
  sayHi: string;
  /** Optional example sentence in simple English */
  example?: string;
};

export type Category = {
  slug: string;
  icon: "chat" | "people" | "briefcase" | "mail" | "present" | "code";
  title: { en: string; gu: string; hi: string };
  items: WordItem[];
};

// Professional English topics for working adults. These static items are the
// offline fallback; when GEMINI_API_KEY is set the lesson API generates fresh,
// level-appropriate cards for the same topic (see app/api/lesson/route.ts).
export const categories: Category[] = [
  {
    slug: "office",
    icon: "chat",
    title: { en: "Office Communication", gu: "ઓફિસ વાતચીત", hi: "ऑफिस कम्युनिकेशन" },
    items: [
      { en: "Could you please help me with this?", gu: "શું તમે આમાં મદદ કરી શકશો?", hi: "क्या आप इसमें मदद कर सकते हैं?", sayGu: "કૂડ યુ પ્લીઝ હેલ્પ મી વિથ ધિસ", sayHi: "कुड यू प्लीज़ हेल्प मी विद दिस", example: "Could you please help me with this report?" },
      { en: "Let me get back to you", gu: "હું તમને પછી જણાવીશ", hi: "मैं आपको बाद में बताता हूँ", sayGu: "લેટ મી ગેટ બેક ટુ યુ", sayHi: "लेट मी गेट बैक टू यू", example: "Let me get back to you by end of day." },
      { en: "I'm on it", gu: "હું કરી રહ્યો છું", hi: "मैं इस पर काम कर रहा हूँ", sayGu: "આઈ એમ ઓન ઇટ", sayHi: "आई एम ऑन इट", example: "Sure, I'm on it." },
      { en: "Just a quick heads-up", gu: "એક નાની જાણ", hi: "बस एक छोटी सूचना", sayGu: "જસ્ટ અ ક્વિક હેડ્સ-અપ", sayHi: "जस्ट अ क्विक हेड्स-अप", example: "Just a quick heads-up: the client call moved to 3 PM." },
      { en: "Let's sync up", gu: "ચાલો સાથે વાત કરીએ", hi: "चलिए मिलकर बात करते हैं", sayGu: "લેટ્સ સિંક અપ", sayHi: "लेट्स सिंक अप", example: "Let's sync up after lunch." },
      { en: "Sounds good to me", gu: "મને બરાબર લાગે છે", hi: "मुझे ठीक लगता है", sayGu: "સાઉન્ડ્સ ગુડ ટુ મી", sayHi: "साउंड्स गुड टू मी", example: "Friday works? Sounds good to me." },
    ],
  },
  {
    slug: "meetings",
    icon: "people",
    title: { en: "Meetings & Standups", gu: "મીટિંગ અને સ્ટેન્ડઅપ", hi: "मीटिंग व स्टैंडअप" },
    items: [
      { en: "Let's get started", gu: "ચાલો શરૂ કરીએ", hi: "चलिए शुरू करते हैं", sayGu: "લેટ્સ ગેટ સ્ટાર્ટેડ", sayHi: "लेट्स गेट स्टार्टेड", example: "Everyone's here — let's get started." },
      { en: "Can everyone see my screen?", gu: "શું બધાને મારી સ્ક્રીન દેખાય છે?", hi: "क्या सबको मेरी स्क्रीन दिख रही है?", sayGu: "કેન એવરીવન સી માય સ્ક્રીન", sayHi: "कैन एवरीवन सी माय स्क्रीन", example: "Can everyone see my screen okay?" },
      { en: "Any blockers?", gu: "કોઈ અડચણ છે?", hi: "कोई रुकावट है?", sayGu: "એની બ્લોકર્સ", sayHi: "एनी ब्लॉकर्स", example: "Yesterday I finished the API. Today the UI. Any blockers? No." },
      { en: "Let's take this offline", gu: "આ પછી અલગથી ચર્ચીએ", hi: "इसे बाद में अलग से बात करें", sayGu: "લેટ્સ ટેક ધિસ ઓફલાઈન", sayHi: "लेट्स टेक दिस ऑफलाइन", example: "Good point — let's take this offline." },
      { en: "To summarize", gu: "ટૂંકમાં", hi: "संक्षेप में", sayGu: "ટુ સમરાઇઝ", sayHi: "टू समराइज़", example: "To summarize, we ship on Monday." },
      { en: "Let's circle back on this", gu: "આ પર ફરી પાછા આવીએ", hi: "इस पर फिर से लौटते हैं", sayGu: "લેટ્સ સર્કલ બેક ઓન ધિસ", sayHi: "लेट्स सर्कल बैक ऑन दिस", example: "Let's circle back on this next week." },
    ],
  },
  {
    slug: "interviews",
    icon: "briefcase",
    title: { en: "Interviews", gu: "ઇન્ટરવ્યૂ", hi: "इंटरव्यू" },
    items: [
      { en: "Tell me about yourself", gu: "તમારા વિશે જણાવો", hi: "अपने बारे में बताइए", sayGu: "ટેલ મી અબાઉટ યોરસેલ્ફ", sayHi: "टेल मी अबाउट योरसेल्फ", example: "\"Tell me about yourself\" — start with your current role." },
      { en: "I have four years of experience", gu: "મારી પાસે ચાર વર્ષનો અનુભવ છે", hi: "मेरे पास चार साल का अनुभव है", sayGu: "આઈ હેવ ફોર યર્સ ઓફ એક્સપીરિયન્સ", sayHi: "आई हैव फोर इयर्स ऑफ एक्सपीरियंस", example: "I have four years of experience in frontend development." },
      { en: "My biggest strength is", gu: "મારી સૌથી મોટી ખૂબી છે", hi: "मेरी सबसे बड़ी ताक़त है", sayGu: "માય બિગેસ્ટ સ્ટ્રેન્થ ઇઝ", sayHi: "माय बिगेस्ट स्ट्रेंथ इज़", example: "My biggest strength is breaking down complex problems." },
      { en: "A challenge I faced was", gu: "મેં સામનો કરેલો પડકાર હતો", hi: "मैंने जिस चुनौती का सामना किया", sayGu: "અ ચેલેન્જ આઈ ફેસ્ડ વોઝ", sayHi: "अ चैलेंज आई फेस्ड वाज़", example: "A challenge I faced was migrating a large legacy codebase." },
      { en: "I'm looking for growth", gu: "હું વિકાસ શોધું છું", hi: "मैं तरक्की/ग्रोथ की तलाश में हूँ", sayGu: "આઈ એમ લુકિંગ ફોર ગ્રોથ", sayHi: "आई एम लुकिंग फोर ग्रोथ", example: "I'm looking for growth into a senior role." },
      { en: "Do you have any questions for me?", gu: "તમારે મને કોઈ પ્રશ્ન છે?", hi: "क्या आपके मेरे लिए कोई सवाल हैं?", sayGu: "ડુ યુ હેવ એની ક્વેશ્ચન્સ ફોર મી", sayHi: "डू यू हैव एनी क्वेश्चन्स फॉर मी", example: "Yes — what does success look like in this role?" },
    ],
  },
  {
    slug: "email",
    icon: "mail",
    title: { en: "Email & Chat", gu: "ઈમેલ અને ચેટ", hi: "ईमेल व चैट" },
    items: [
      { en: "Please find attached", gu: "સાથે જોડેલ છે", hi: "संलग्न है / अटैच किया है", sayGu: "પ્લીઝ ફાઈન્ડ અટેચ્ડ", sayHi: "प्लीज़ फाइंड अटैच्ड", example: "Please find attached the updated document." },
      { en: "As discussed", gu: "ચર્ચા મુજબ", hi: "जैसा कि चर्चा हुई", sayGu: "એઝ ડિસ્કસ્ડ", sayHi: "ऐज़ डिस्कस्ड", example: "As discussed, I've shared the estimate." },
      { en: "Following up on this", gu: "આ અંગે ફરી યાદ કરાવું છું", hi: "इस पर फ़ॉलो-अप कर रहा हूँ", sayGu: "ફોલોઈંગ અપ ઓન ધિસ", sayHi: "फ़ॉलोइंग अप ऑन दिस", example: "Just following up on this — any update?" },
      { en: "Apologies for the delay", gu: "વિલંબ બદલ માફી", hi: "देरी के लिए क्षमा", sayGu: "અપોલોજીસ ફોર ધ ડિલે", sayHi: "अपॉलजीज़ फॉर द डिले", example: "Apologies for the delay in my reply." },
      { en: "Let me know if you have any questions", gu: "કોઈ પ્રશ્ન હોય તો જણાવો", hi: "कोई सवाल हो तो बताइए", sayGu: "લેટ મી નો ઇફ યુ હેવ એની ક્વેશ્ચન્સ", sayHi: "लेट मी नो इफ यू हैव एनी क्वेश्चन्स", example: "Let me know if you have any questions." },
      { en: "Looking forward to your reply", gu: "તમારા જવાબની રાહ જોઉં છું", hi: "आपके जवाब का इंतज़ार है", sayGu: "લુકિંગ ફોરવર્ડ ટુ યોર રિપ્લાય", sayHi: "लुकिंग फॉरवर्ड टू योर रिप्लाई", example: "Looking forward to your reply. Best regards." },
    ],
  },
  {
    slug: "presentations",
    icon: "present",
    title: { en: "Presentations", gu: "પ્રેઝન્ટેશન", hi: "प्रेज़ेंटेशन" },
    items: [
      { en: "Today I'll walk you through", gu: "આજે હું તમને સમજાવીશ", hi: "आज मैं आपको समझाऊँगा", sayGu: "ટુડે આઈલ વોક યુ થ્રૂ", sayHi: "टुडे आइल वॉक यू थ्रू", example: "Today I'll walk you through our new dashboard." },
      { en: "As you can see", gu: "જેમ તમે જોઈ શકો છો", hi: "जैसा आप देख सकते हैं", sayGu: "એઝ યુ કેન સી", sayHi: "ऐज़ यू कैन सी", example: "As you can see, load time dropped by half." },
      { en: "Let's move on to", gu: "ચાલો આગળ વધીએ", hi: "चलिए आगे बढ़ते हैं", sayGu: "લેટ્સ મૂવ ઓન ટુ", sayHi: "लेट्स मूव ऑन टू", example: "Let's move on to the next feature." },
      { en: "The key takeaway is", gu: "મુખ્ય મુદ્દો છે", hi: "मुख्य बात यह है", sayGu: "ધ કી ટેકઅવે ઇઝ", sayHi: "द की टेकअवे इज़", example: "The key takeaway is that users want speed." },
      { en: "To wrap up", gu: "સમાપન કરતાં", hi: "समाप्त करते हुए", sayGu: "ટુ રેપ અપ", sayHi: "टू रैप अप", example: "To wrap up, we're on track for launch." },
      { en: "Any questions so far?", gu: "અત્યાર સુધી કોઈ પ્રશ્ન?", hi: "अब तक कोई सवाल?", sayGu: "એની ક્વેશ્ચન્સ સો ફાર", sayHi: "एनी क्वेश्चन्स सो फार", example: "Any questions so far before I continue?" },
    ],
  },
  {
    slug: "tech",
    icon: "code",
    title: { en: "Tech English", gu: "ટેક અંગ્રેજી", hi: "टेक अंग्रेज़ी" },
    items: [
      { en: "Raise a pull request", gu: "પુલ રિક્વેસ્ટ ખોલો", hi: "पुल रिक्वेस्ट खोलें", sayGu: "રેઝ અ પુલ રિક્વેસ્ટ", sayHi: "रेज़ अ पुल रिक्वेस्ट", example: "I'll raise a pull request for review." },
      { en: "Root cause", gu: "મૂળ કારણ", hi: "मूल कारण", sayGu: "રૂટ કોઝ", sayHi: "रूट कॉज़", example: "We found the root cause — a null check was missing." },
      { en: "Edge case", gu: "અસાધારણ સ્થિતિ", hi: "किनारे का/असामान्य मामला", sayGu: "એજ કેસ", sayHi: "एज केस", example: "This edge case breaks on empty input." },
      { en: "Technical debt", gu: "ટેકનિકલ દેવું", hi: "तकनीकी क़र्ज़", sayGu: "ટેકનિકલ ડેટ", sayHi: "टेक्निकल डेट", example: "We should pay down some technical debt this sprint." },
      { en: "Deploy to production", gu: "પ્રોડક્શનમાં મૂકવું", hi: "प्रोडक्शन में डिप्लॉय करना", sayGu: "ડિપ્લોય ટુ પ્રોડક્શન", sayHi: "डिप्लॉय टू प्रोडक्शन", example: "We'll deploy to production after the review." },
      { en: "Let's ship it", gu: "ચાલો રિલીઝ કરીએ", hi: "चलिए इसे रिलीज़ करें", sayGu: "લેટ્સ શિપ ઇટ", sayHi: "लेट्स शिप इट", example: "Tests pass — let's ship it." },
    ],
  },
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
