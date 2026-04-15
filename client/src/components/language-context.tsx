import { createContext, useContext, useState, useEffect } from "react";

type Language = "en" | "ar";

type LanguageContextType = {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  isRTL: boolean;
};

const translations: Record<string, Record<Language, string>> = {
  appName: { en: "Daleel", ar: "دليل" },
  chat: { en: "Chat", ar: "المحادثة" },
  quran: { en: "Qur'an", ar: "القرآن" },
  askQuestion: { en: "Ask a question about Islam...", ar: "اسأل سؤالاً عن الإسلام..." },
  send: { en: "Send", ar: "إرسال" },
  selectSurah: { en: "Select a Surah", ar: "اختر سورة" },
  verses: { en: "verses", ar: "آيات" },
  meccan: { en: "Meccan", ar: "مكية" },
  medinan: { en: "Medinan", ar: "مدنية" },
  bismillah: { en: "In the name of Allah, the Most Gracious, the Most Merciful", ar: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ" },
  loading: { en: "Loading...", ar: "جاري التحميل..." },
  error: { en: "An error occurred", ar: "حدث خطأ" },
  newChat: { en: "New Chat", ar: "محادثة جديدة" },
  sources: { en: "Sources", ar: "المصادر" },
  quranSource: { en: "Qur'an", ar: "القرآن" },
  hadithSource: { en: "Hadith", ar: "الحديث" },
  disclaimer: { en: "Educational purposes only. Not for issuing religious rulings.", ar: "للأغراض التعليمية فقط. ليس للفتوى." },
  searchSurah: { en: "Search Surah...", ar: "ابحث عن سورة..." },
  welcome: { en: "Welcome to Daleel", ar: "مرحباً بك في دليل" },
  welcomeDesc: { en: "Your Islamic AI assistant. Ask questions about the Qur'an and authentic Hadith.", ar: "مساعدك الإسلامي الذكي. اسأل عن القرآن والحديث الصحيح." },
  exampleQuestions: { en: "Example questions:", ar: "أمثلة على الأسئلة:" },
  example1: { en: "What does the Qur'an say about patience?", ar: "ماذا يقول القرآن عن الصبر؟" },
  example2: { en: "What are the pillars of Islam?", ar: "ما هي أركان الإسلام؟" },
  example3: { en: "Explain the importance of prayer in Islam", ar: "اشرح أهمية الصلاة في الإسلام" },
  thinking: { en: "Thinking...", ar: "جاري التفكير..." },
  verse: { en: "Verse", ar: "آية" },
  previousSurah: { en: "Previous Surah", ar: "السورة السابقة" },
  nextSurah: { en: "Next Surah", ar: "السورة التالية" },
  textMode: { en: "Text", ar: "النص" },
  mushafMode: { en: "Mushaf", ar: "المصحف" },
  page: { en: "Page", ar: "صفحة" },
  of: { en: "of", ar: "من" },
  previousPage: { en: "Previous Page", ar: "الصفحة السابقة" },
  nextPage: { en: "Next Page", ar: "الصفحة التالية" },
  goToPage: { en: "Go to page", ar: "اذهب إلى صفحة" },
  mushafMadinah: { en: "Mushaf Madinah", ar: "مصحف المدينة" },
  searchQuran: { en: "Search Qur'an or enter reference (e.g., 2:255)", ar: "ابحث في القرآن أو أدخل مرجع (مثل 2:255)" },
  noResults: { en: "No results found", ar: "لم يتم العثور على نتائج" },
  openInQuran: { en: "Open in Qur'an", ar: "فتح في القرآن" },
  favorites: { en: "Favorites", ar: "المفضلة" },
  addToFavorites: { en: "Add to favorites", ar: "أضف للمفضلة" },
  removeFromFavorites: { en: "Remove from favorites", ar: "إزالة من المفضلة" },
  addNote: { en: "Add note", ar: "أضف ملاحظة" },
  saveNote: { en: "Save note", ar: "حفظ الملاحظة" },
  note: { en: "Note", ar: "ملاحظة" },
  noteHint: { en: "Add a personal note...", ar: "أضف ملاحظة شخصية..." },
  noFavorites: { en: "No favorites yet", ar: "لا توجد مفضلات بعد" },
  noFavoritesHint: { en: "Star items from the Qur'an reader or chat to save them here", ar: "أضف نجمة للعناصر من قارئ القرآن أو المحادثة لحفظها هنا" },
  chatAnswer: { en: "Chat Answer", ar: "إجابة المحادثة" },
  favorite: { en: "Save", ar: "حفظ" },
  favorited: { en: "Saved", ar: "محفوظ" },
  all: { en: "All", ar: "الكل" },
  settings: { en: "Settings", ar: "الإعدادات" },
  newMuslimMode: { en: "New Muslim Mode", ar: "وضع المسلم الجديد" },
  newMuslimModeDesc: { en: "Simplified language with less jargon", ar: "لغة مبسطة بمصطلحات أقل" },
  textBased: { en: "Text-based", ar: "مبني على النص" },
  ijtihadi: { en: "Ijtihadi", ar: "اجتهادي" },
  consultScholar: { en: "Consult Scholar", ar: "استشر عالماً" },
  hadithCollection: { en: "Collection", ar: "المجموعة" },
  hadithNumber: { en: "Hadith", ar: "الحديث" },
  grade: { en: "Grade", ar: "الدرجة" },
  sahih: { en: "Sahih (Authentic)", ar: "صحيح" },
  hasan: { en: "Hasan (Good)", ar: "حسن" },
  muttafaqunAlayh: { en: "Muttafaqun Alayh", ar: "متفق عليه" },
  searchResults: { en: "Search Results", ar: "نتائج البحث" },
  offlineReady: { en: "Available offline", ar: "متاح بدون إنترنت" },
  fontSize: { en: "Font Size", ar: "حجم الخط" },
  fontSmall: { en: "Small", ar: "صغير" },
  fontMedium: { en: "Medium", ar: "متوسط" },
  fontLarge: { en: "Large", ar: "كبير" },
  fontXL: { en: "Extra Large", ar: "كبير جداً" },
  sourcesTitle: { en: "Sources & Methodology", ar: "المصادر والمنهجية" },
  sourcesDesc: { en: "Learn about the authentic sources we use and our scholarly methodology.", ar: "تعرف على المصادر الموثوقة التي نستخدمها ومنهجيتنا العلمية." },
  quranSourceTitle: { en: "Qur'an Source", ar: "مصدر القرآن" },
  quranSourceDesc: { en: "Official Uthmani text from Tanzil.net", ar: "النص العثماني الرسمي من Tanzil.net" },
  tanzilDesc: { en: "The authentic Uthmani text verified against the Madinah Mushaf.", ar: "النص العثماني الموثق والمقارن بمصحف المدينة." },
  mushafMadinahDesc: { en: "Page images from the official King Fahd Complex publication.", ar: "صور الصفحات من إصدار مجمع الملك فهد الرسمي." },
  translations: { en: "Translations", ar: "الترجمات" },
  translationsDesc: { en: "Verified English translations from reputable scholars.", ar: "ترجمات إنجليزية موثقة من علماء معتمدين." },
  hadithSourceTitle: { en: "Hadith Collections", ar: "مجموعات الحديث" },
  hadithSourceDesc: { en: "Authentic narrations from the six major collections", ar: "الأحاديث الصحيحة من الكتب الستة" },
  hadithCollectionsIntro: { en: "We only cite from the six authentic Hadith collections (Kutub al-Sittah):", ar: "نستشهد فقط من الكتب الستة الصحيحة:" },
  hadithGradeNote: { en: "Only Sahih (authentic) and Hasan (good) hadiths are cited. Weak narrations are never used as evidence.", ar: "يُستشهد فقط بالأحاديث الصحيحة والحسنة. لا تُستخدم الأحاديث الضعيفة كدليل." },
  fiqhPrinciplesTitle: { en: "Fiqh Principles", ar: "أصول الفقه" },
  fiqhPrinciplesDesc: { en: "Methodology for deriving rulings", ar: "منهجية استنباط الأحكام" },
  fourMadhhabsTitle: { en: "Four Schools of Thought", ar: "المذاهب الأربعة" },
  methodologyTitle: { en: "Our Methodology", ar: "منهجيتنا" },
  methodologyPoint1: { en: "We cite direct evidence from Qur'an and authentic Sunnah.", ar: "نستشهد بالأدلة المباشرة من القرآن والسنة الصحيحة." },
  methodologyPoint2: { en: "We present scholarly opinions without favoring any particular school.", ar: "نعرض آراء العلماء دون تفضيل مذهب معين." },
  methodologyPoint3: { en: "We never issue fatwas or binding religious rulings.", ar: "لا نصدر فتاوى أو أحكاماً دينية ملزمة." },
  methodologyPoint4: { en: "We recommend consulting qualified scholars for personal matters.", ar: "ننصح بمراجعة العلماء المؤهلين في المسائل الشخصية." },
  disclaimerTitle: { en: "Important Disclaimer", ar: "تنبيه مهم" },
  disclaimerText: { en: "Daleel is an educational tool only. It is not a substitute for consulting qualified Islamic scholars. Always verify information and consult scholars for personal religious matters.", ar: "دليل أداة تعليمية فقط. لا يغني عن استشارة العلماء المؤهلين. تحقق دائماً من المعلومات واستشر العلماء في مسائلك الدينية الشخصية." },
  faqTitle: { en: "Frequently Asked Questions", ar: "الأسئلة الشائعة" },
  faqDesc: { en: "Common Islamic questions answered with authentic sources.", ar: "أسئلة إسلامية شائعة مجابة بمصادر موثوقة." },
  allTopics: { en: "All Topics", ar: "جميع المواضيع" },
  clickToLoad: { en: "Click to load answer", ar: "انقر لتحميل الإجابة" },
  madhhab: { en: "Madhhab Preference", ar: "تفضيل المذهب" },
  madhhabDesc: { en: "Show fiqh opinions from a specific school", ar: "عرض آراء فقهية من مذهب معين" },
  noPreference: { en: "No Preference", ar: "بدون تفضيل" },
  hanafi: { en: "Hanafi", ar: "الحنفي" },
  shafii: { en: "Shafi'i", ar: "الشافعي" },
  maliki: { en: "Maliki", ar: "المالكي" },
  hanbali: { en: "Hanbali", ar: "الحنبلي" },
  chatHistory: { en: "Chat History", ar: "سجل المحادثات" },
  chatHistoryDesc: { en: "Control how your chats are stored", ar: "تحكم في كيفية تخزين محادثاتك" },
  saveLocally: { en: "Save locally", ar: "حفظ محلياً" },
  dontSave: { en: "Don't save", ar: "عدم الحفظ" },
  verifySource: { en: "Verify Source", ar: "تحقق من المصدر" },
  sourceDetails: { en: "Source Details", ar: "تفاصيل المصدر" },
  surah: { en: "Surah", ar: "سورة" },
  ayah: { en: "Ayah", ar: "آية" },
  collection: { en: "Collection", ar: "المجموعة" },
  noEvidenceFound: { en: "I could not find strong textual evidence for this question. Please consult a qualified Islamic scholar.", ar: "لم أجد دليلاً نصياً قوياً لهذا السؤال. يرجى استشارة عالم إسلامي مؤهل." },
  questionType: { en: "Question Type", ar: "نوع السؤال" },
  questionTypeQuran: { en: "Qur'an", ar: "القرآن" },
  questionTypeHadith: { en: "Hadith", ar: "الحديث" },
  questionTypeFiqh: { en: "Fiqh", ar: "الفقه" },
  questionTypeAqidah: { en: "Aqidah", ar: "العقيدة" },
  questionTypeSeerah: { en: "Seerah", ar: "السيرة" },
  questionTypeDua: { en: "Du'a", ar: "الدعاء" },
  questionTypeContemporary: { en: "Contemporary", ar: "معاصر" },
  sourcesAndMethodology: { en: "Sources & Methodology", ar: "المصادر والمنهجية" },
  faq: { en: "FAQ", ar: "الأسئلة الشائعة" },
  type: { en: "Type", ar: "النوع" },
  unknown: { en: "Unknown", ar: "غير معروف" },
  userMode: { en: "Learning Mode", ar: "وضع التعلم" },
  userModeDesc: { en: "Adjust detail level of answers", ar: "ضبط مستوى تفاصيل الإجابات" },
  generalMode: { en: "General User", ar: "مستخدم عام" },
  studentMode: { en: "Student Mode", ar: "وضع الطالب" },
  learningTrack: { en: "Learning Track", ar: "مسار التعلم" },
  yourTopics: { en: "Your Topics", ar: "مواضيعك" },
  recommendedReading: { en: "Recommended Reading", ar: "قراءة موصى بها" },
  clearHistory: { en: "Clear History", ar: "مسح السجل" },
  noTopicsYet: { en: "No topics tracked yet. Ask questions to build your learning profile.", ar: "لم يتم تتبع أي مواضيع بعد. اسأل أسئلة لبناء ملفك التعليمي." },
  furtherReading: { en: "Further Reading", ar: "قراءة إضافية" },
  terminology: { en: "Key Terms", ar: "مصطلحات رئيسية" },
  historicalEvolution: { en: "Historical Evolution", ar: "التطور التاريخي" },
  evidenceMap: { en: "Evidence Map", ar: "خريطة الأدلة" },
  fatwaComparison: { en: "Scholarly Opinions", ar: "آراء العلماء" },
  earlyOpinions: { en: "Early Views", ar: "الآراء المبكرة" },
  modernOpinions: { en: "Modern Views", ar: "الآراء الحديثة" },
  quranEvidence: { en: "Qur'anic Evidence", ar: "الدليل القرآني" },
  hadithEvidence: { en: "Hadith Evidence", ar: "الدليل الحديثي" },
  fiqhPrinciples: { en: "Fiqh Principles", ar: "القواعد الفقهية" },
  scholarlyConclusion: { en: "Scholarly Conclusion", ar: "الخلاصة العلمية" },
  privateNote: { en: "All data stored locally on your device only.", ar: "جميع البيانات مخزنة محلياً على جهازك فقط." },
  adhkar: { en: "Adhkar", ar: "الأذكار" },
  adhkarAndTasbih: { en: "Adhkar & Tasbih", ar: "الأذكار والتسبيح" },
  tasbih: { en: "Tasbih", ar: "التسبيحة" },
  prayerTimes: { en: "Prayer Times", ar: "مواقيت الصلاة" },
  qibla: { en: "Qibla", ar: "القبلة" },
  more: { en: "More", ar: "المزيد" },
  backgroundTheme: { en: "Background Theme", ar: "خلفية التطبيق" },
  backgroundThemeDesc: { en: "Animated background for dark mode", ar: "خلفية متحركة للوضع الداكن" },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem("daleel-language");
    return (saved as Language) || "en";
  });

  const setLanguage = (lang: Language) => {
    localStorage.setItem("daleel-language", lang);
    setLanguageState(lang);
  };

  const t = (key: string): string => {
    return translations[key]?.[language] || key;
  };

  const isRTL = language === "ar";

  useEffect(() => {
    document.documentElement.dir = isRTL ? "rtl" : "ltr";
    document.documentElement.lang = language;
  }, [language, isRTL]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isRTL }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
