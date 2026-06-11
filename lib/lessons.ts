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
  icon: "letters" | "numbers" | "colors" | "family" | "food" | "phrases";
  title: { en: string; gu: string; hi: string };
  items: WordItem[];
};

export const categories: Category[] = [
  {
    slug: "greetings",
    icon: "phrases",
    title: { en: "Greetings", gu: "અભિવાદન", hi: "अभिवादन" },
    items: [
      { en: "Hello", gu: "નમસ્તે", hi: "नमस्ते", sayGu: "હેલો", sayHi: "हेलो", example: "Hello! How are you?" },
      { en: "Good morning", gu: "સુપ્રભાત", hi: "सुप्रभात", sayGu: "ગુડ મોર્નિંગ", sayHi: "गुड मॉर्निंग", example: "Good morning, teacher!" },
      { en: "Good night", gu: "શુભ રાત્રિ", hi: "शुभ रात्रि", sayGu: "ગુડ નાઇટ", sayHi: "गुड नाइट", example: "Good night, see you tomorrow." },
      { en: "Thank you", gu: "આભાર", hi: "धन्यवाद", sayGu: "થેંક યુ", sayHi: "थैंक यू", example: "Thank you for your help." },
      { en: "Please", gu: "કૃપા કરીને", hi: "कृपया", sayGu: "પ્લીઝ", sayHi: "प्लीज़", example: "Please sit down." },
      { en: "Sorry", gu: "માફ કરશો", hi: "माफ़ कीजिए", sayGu: "સોરી", sayHi: "सॉरी", example: "Sorry, I am late." },
      { en: "How are you?", gu: "તમે કેમ છો?", hi: "आप कैसे हैं?", sayGu: "હાઉ આર યુ?", sayHi: "हाउ आर यू?", example: "Hi Raj, how are you?" },
      { en: "I am fine", gu: "હું મજામાં છું", hi: "मैं ठीक हूँ", sayGu: "આઈ એમ ફાઈન", sayHi: "आई एम फाइन", example: "I am fine, thank you." },
      { en: "Welcome", gu: "સ્વાગત છે", hi: "स्वागत है", sayGu: "વેલકમ", sayHi: "वेलकम", example: "Welcome to my home." },
      { en: "Goodbye", gu: "આવજો", hi: "अलविदा", sayGu: "ગુડબાય", sayHi: "गुडबाय", example: "Goodbye, see you later!" },
    ],
  },
  {
    slug: "numbers",
    icon: "numbers",
    title: { en: "Numbers", gu: "સંખ્યાઓ", hi: "संख्याएँ" },
    items: [
      { en: "One", gu: "એક", hi: "एक", sayGu: "વન", sayHi: "वन", example: "I have one brother." },
      { en: "Two", gu: "બે", hi: "दो", sayGu: "ટુ", sayHi: "टू", example: "Two cups of tea, please." },
      { en: "Three", gu: "ત્રણ", hi: "तीन", sayGu: "થ્રી", sayHi: "थ्री", example: "Three books are on the table." },
      { en: "Four", gu: "ચાર", hi: "चार", sayGu: "ફોર", sayHi: "फ़ोर", example: "A car has four wheels." },
      { en: "Five", gu: "પાંચ", hi: "पाँच", sayGu: "ફાઇવ", sayHi: "फ़ाइव", example: "I wake up at five." },
      { en: "Six", gu: "છ", hi: "छह", sayGu: "સિક્સ", sayHi: "सिक्स", example: "She is six years old." },
      { en: "Seven", gu: "સાત", hi: "सात", sayGu: "સેવન", sayHi: "सेवन", example: "A week has seven days." },
      { en: "Eight", gu: "આઠ", hi: "आठ", sayGu: "એઇટ", sayHi: "एट", example: "The shop opens at eight." },
      { en: "Nine", gu: "નવ", hi: "नौ", sayGu: "નાઇન", sayHi: "नाइन", example: "Nine plus one is ten." },
      { en: "Ten", gu: "દસ", hi: "दस", sayGu: "ટેન", sayHi: "टेन", example: "I have ten fingers." },
    ],
  },
  {
    slug: "colors",
    icon: "colors",
    title: { en: "Colors", gu: "રંગો", hi: "रंग" },
    items: [
      { en: "Red", gu: "લાલ", hi: "लाल", sayGu: "રેડ", sayHi: "रेड", example: "The apple is red." },
      { en: "Blue", gu: "વાદળી", hi: "नीला", sayGu: "બ્લુ", sayHi: "ब्लू", example: "The sky is blue." },
      { en: "Green", gu: "લીલો", hi: "हरा", sayGu: "ગ્રીન", sayHi: "ग्रीन", example: "Leaves are green." },
      { en: "Yellow", gu: "પીળો", hi: "पीला", sayGu: "યલો", sayHi: "येलो", example: "The sun looks yellow." },
      { en: "Black", gu: "કાળો", hi: "काला", sayGu: "બ્લેક", sayHi: "ब्लैक", example: "My hair is black." },
      { en: "White", gu: "સફેદ", hi: "सफ़ेद", sayGu: "વ્હાઇટ", sayHi: "व्हाइट", example: "Milk is white." },
      { en: "Orange", gu: "નારંગી", hi: "नारंगी", sayGu: "ઓરેન્જ", sayHi: "ऑरेंज", example: "I like orange juice." },
      { en: "Pink", gu: "ગુલાબી", hi: "गुलाबी", sayGu: "પિંક", sayHi: "पिंक", example: "She has a pink dress." },
    ],
  },
  {
    slug: "family",
    icon: "family",
    title: { en: "Family", gu: "પરિવાર", hi: "परिवार" },
    items: [
      { en: "Mother", gu: "મા / માતા", hi: "माँ / माता", sayGu: "મધર", sayHi: "मदर", example: "My mother cooks well." },
      { en: "Father", gu: "પિતા", hi: "पिता", sayGu: "ફાધર", sayHi: "फ़ादर", example: "My father goes to work." },
      { en: "Brother", gu: "ભાઈ", hi: "भाई", sayGu: "બ્રધર", sayHi: "ब्रदर", example: "My brother plays cricket." },
      { en: "Sister", gu: "બહેન", hi: "बहन", sayGu: "સિસ્ટર", sayHi: "सिस्टर", example: "My sister sings songs." },
      { en: "Grandmother", gu: "દાદી / નાની", hi: "दादी / नानी", sayGu: "ગ્રાન્ડમધર", sayHi: "ग्रैंडमदर", example: "Grandmother tells stories." },
      { en: "Grandfather", gu: "દાદા / નાના", hi: "दादा / नाना", sayGu: "ગ્રાન્ડફાધર", sayHi: "ग्रैंडफ़ादर", example: "Grandfather reads the newspaper." },
      { en: "Son", gu: "દીકરો", hi: "बेटा", sayGu: "સન", sayHi: "सन", example: "Their son is a doctor." },
      { en: "Daughter", gu: "દીકરી", hi: "बेटी", sayGu: "ડૉટર", sayHi: "डॉटर", example: "Their daughter studies hard." },
    ],
  },
  {
    slug: "food",
    icon: "food",
    title: { en: "Food", gu: "ખોરાક", hi: "भोजन" },
    items: [
      { en: "Water", gu: "પાણી", hi: "पानी", sayGu: "વૉટર", sayHi: "वॉटर", example: "Please give me water." },
      { en: "Milk", gu: "દૂધ", hi: "दूध", sayGu: "મિલ્ક", sayHi: "मिल्क", example: "I drink milk every day." },
      { en: "Bread", gu: "રોટલી / બ્રેડ", hi: "रोटी / ब्रेड", sayGu: "બ્રેડ", sayHi: "ब्रेड", example: "We eat bread for breakfast." },
      { en: "Rice", gu: "ભાત", hi: "चावल", sayGu: "રાઇસ", sayHi: "राइस", example: "Rice and dal is my lunch." },
      { en: "Vegetable", gu: "શાકભાજી", hi: "सब्ज़ी", sayGu: "વેજિટેબલ", sayHi: "वेजिटेबल", example: "Eat green vegetables." },
      { en: "Fruit", gu: "ફળ", hi: "फल", sayGu: "ફ્રૂટ", sayHi: "फ्रूट", example: "Mango is my favorite fruit." },
      { en: "Tea", gu: "ચા", hi: "चाय", sayGu: "ટી", sayHi: "टी", example: "Do you want tea or coffee?" },
      { en: "Food", gu: "ખોરાક", hi: "खाना", sayGu: "ફૂડ", sayHi: "फ़ूड", example: "The food is tasty." },
    ],
  },
  {
    slug: "daily-phrases",
    icon: "letters",
    title: { en: "Daily Phrases", gu: "રોજિંદા વાક્યો", hi: "रोज़ के वाक्य" },
    items: [
      { en: "What is your name?", gu: "તમારું નામ શું છે?", hi: "आपका नाम क्या है?", sayGu: "વૉટ ઇઝ યોર નેમ?", sayHi: "वॉट इज़ योर नेम?" },
      { en: "My name is Raj", gu: "મારું નામ રાજ છે", hi: "मेरा नाम राज है", sayGu: "માય નેમ ઇઝ રાજ", sayHi: "माय नेम इज़ राज" },
      { en: "I am hungry", gu: "મને ભૂખ લાગી છે", hi: "मुझे भूख लगी है", sayGu: "આઈ એમ હંગ્રી", sayHi: "आई एम हंग्री" },
      { en: "Where is the bus stop?", gu: "બસ સ્ટોપ ક્યાં છે?", hi: "बस स्टॉप कहाँ है?", sayGu: "વ્હેર ઇઝ ધ બસ સ્ટોપ?", sayHi: "व्हेयर इज़ द बस स्टॉप?" },
      { en: "How much is this?", gu: "આ કેટલાનું છે?", hi: "यह कितने का है?", sayGu: "હાઉ મચ ઇઝ ધિસ?", sayHi: "हाउ मच इज़ दिस?" },
      { en: "I do not understand", gu: "મને સમજાતું નથી", hi: "मुझे समझ नहीं आया", sayGu: "આઈ ડુ નોટ અન્ડરસ્ટેન્ડ", sayHi: "आई डू नॉट अंडरस्टैंड" },
      { en: "Please speak slowly", gu: "કૃપા કરીને ધીમે બોલો", hi: "कृपया धीरे बोलिए", sayGu: "પ્લીઝ સ્પીક સ્લોલી", sayHi: "प्लीज़ स्पीक स्लोली" },
      { en: "I need help", gu: "મને મદદ જોઈએ છે", hi: "मुझे मदद चाहिए", sayGu: "આઈ નીડ હેલ્પ", sayHi: "आई नीड हेल्प" },
    ],
  },
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
