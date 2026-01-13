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
