import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/language-context";
import { Star, Volume2 } from "lucide-react";

/* ─── Arabic Alphabet ───────────────────────────────────────── */
const ALPHABET = [
  { letter: "أ", name: "أَلِف", trans: "Alif", sound: "a" },
  { letter: "ب", name: "بَاء", trans: "Ba",   sound: "b" },
  { letter: "ت", name: "تَاء", trans: "Ta",   sound: "t" },
  { letter: "ث", name: "ثَاء", trans: "Tha",  sound: "th" },
  { letter: "ج", name: "جِيم", trans: "Jim",  sound: "j" },
  { letter: "ح", name: "حَاء", trans: "Ha",   sound: "ḥ" },
  { letter: "خ", name: "خَاء", trans: "Kha",  sound: "kh" },
  { letter: "د", name: "دَال", trans: "Dal",  sound: "d" },
  { letter: "ذ", name: "ذَال", trans: "Thal", sound: "dh" },
  { letter: "ر", name: "رَاء", trans: "Ra",   sound: "r" },
  { letter: "ز", name: "زَاي", trans: "Zay",  sound: "z" },
  { letter: "س", name: "سِين", trans: "Sin",  sound: "s" },
  { letter: "ش", name: "شِين", trans: "Shin", sound: "sh" },
  { letter: "ص", name: "صَاد", trans: "Sad",  sound: "ṣ" },
  { letter: "ض", name: "ضَاد", trans: "Dad",  sound: "ḍ" },
  { letter: "ط", name: "طَاء", trans: "Ta",   sound: "ṭ" },
  { letter: "ظ", name: "ظَاء", trans: "Tha",  sound: "ẓ" },
  { letter: "ع", name: "عَيْن", trans: "'Ain", sound: "ʿ" },
  { letter: "غ", name: "غَيْن", trans: "Ghain",sound: "gh" },
  { letter: "ف", name: "فَاء", trans: "Fa",   sound: "f" },
  { letter: "ق", name: "قَاف", trans: "Qaf",  sound: "q" },
  { letter: "ك", name: "كَاف", trans: "Kaf",  sound: "k" },
  { letter: "ل", name: "لَام", trans: "Lam",  sound: "l" },
  { letter: "م", name: "مِيم", trans: "Mim",  sound: "m" },
  { letter: "ن", name: "نُون", trans: "Nun",  sound: "n" },
  { letter: "ه", name: "هَاء", trans: "Ha",   sound: "h" },
  { letter: "و", name: "وَاو", trans: "Waw",  sound: "w" },
  { letter: "ي", name: "يَاء", trans: "Ya",   sound: "y" },
];

const COLORS = [
  "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300",
  "bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300",
  "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
  "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300",
  "bg-lime-100 text-lime-700 dark:bg-lime-900/40 dark:text-lime-300",
  "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300",
  "bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-300",
  "bg-cyan-100 text-cyan-700 dark:bg-cyan-900/40 dark:text-cyan-300",
  "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300",
  "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300",
  "bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300",
  "bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300",
  "bg-pink-100 text-pink-700 dark:bg-pink-900/40 dark:text-pink-300",
  "bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300",
];

/* ─── Short Surahs ──────────────────────────────────────────── */
const SHORT_SURAHS = [
  {
    num: 112, name: "الإخلاص", nameEn: "Al-Ikhlas",
    meaning: "Purity of Faith",
    text: "قُلۡ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمۡ يَلِدۡ وَلَمۡ يُولَدۡ ۝ وَلَمۡ يَكُن لَّهُۥ كُفُوًا أَحَدٌ",
    translation: "Say: He is Allah, [who is] One. Allah, the Eternal Refuge. He neither begets nor is born, nor is there to Him any equivalent.",
    color: "emerald"
  },
  {
    num: 113, name: "الفلق", nameEn: "Al-Falaq",
    meaning: "The Daybreak",
    text: "قُلۡ أَعُوذُ بِرَبِّ الۡفَلَقِ ۝ مِن شَرِّ مَا خَلَقَ ۝ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِن شَرِّ النَّفَّـٰثَـٰتِ فِي الۡعُقَدِ ۝ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ",
    translation: "Say: I seek refuge in the Lord of daybreak, from the evil of what He created, and from the evil of darkness when it settles, and from the evil of blowers in knots, and from the evil of an envier when he envies.",
    color: "blue"
  },
  {
    num: 114, name: "الناس", nameEn: "An-Nas",
    meaning: "Mankind",
    text: "قُلۡ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَـٰهِ النَّاسِ ۝ مِن شَرِّ الۡوَسۡوَاسِ الۡخَنَّاسِ ۝ الَّذِي يُوَسۡوِسُ فِي صُدُورِ النَّاسِ ۝ مِنَ الۡجِنَّةِ وَالنَّاسِ",
    translation: "Say: I seek refuge in the Lord of mankind, the Sovereign of mankind, the God of mankind, from the evil of the retreating whisperer, who whispers in the breasts of mankind, among jinn and among people.",
    color: "purple"
  },
  {
    num: 103, name: "العصر", nameEn: "Al-Asr",
    meaning: "The Time",
    text: "وَالۡعَصۡرِ ۝ إِنَّ الۡإِنسَـٰنَ لَفِي خُسۡرٍ ۝ إِلَّا الَّذِينَ ءَامَنُواْ وَعَمِلُواْ الصَّـٰلِحَـٰتِ وَتَوَاصَوۡاْ بِالۡحَقِّ وَتَوَاصَوۡاْ بِالصَّبۡرِ",
    translation: "By time, Indeed, mankind is in loss, except for those who have believed, done righteous deeds, and advised each other to truth and advised each other to patience.",
    color: "amber"
  },
];

/* ─── Basic Duas for Kids ────────────────────────────────────── */
const KIDS_DUAS = [
  {
    id: "bismillah", icon: "🍽️",
    ar: "بِسْمِ اللَّهِ",
    trans: "Bismillah",
    en: "In the name of Allah",
    when_ar: "قبل الأكل والشرب", when_en: "Before eating or drinking"
  },
  {
    id: "alhamdulillah", icon: "🤲",
    ar: "الْحَمْدُ لِلَّهِ",
    trans: "Alhamdulillah",
    en: "All praise is for Allah",
    when_ar: "دائماً وفي كل وقت", when_en: "Always, at all times"
  },
  {
    id: "sleep", icon: "😴",
    ar: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",
    trans: "Bismika Allahumma amutu wa ahya",
    en: "In Your Name, O Allah, I die and I live",
    when_ar: "قبل النوم", when_en: "Before sleeping"
  },
  {
    id: "waking", icon: "🌅",
    ar: "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا",
    trans: "Alhamdu lillahil-ladhi ahyana ba'da ma amatana",
    en: "All praise to Allah Who gave us life after taking it",
    when_ar: "عند الاستيقاظ", when_en: "When waking up"
  },
  {
    id: "toilet", icon: "🚿",
    ar: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الۡخُبۡثِ وَالۡخَبَائِثِ",
    trans: "Allahumma inni a'udhu bika minal-khubthi wal-khaba'ith",
    en: "O Allah, I seek refuge in You from evil",
    when_ar: "عند دخول الحمام", when_en: "When entering the bathroom"
  },
  {
    id: "mirror", icon: "🪞",
    ar: "اللَّهُمَّ حَسَّنْتَ خَلْقِي فَحَسِّنْ خُلُقِي",
    trans: "Allahumma hassanta khalqi fahhassin khuluqi",
    en: "O Allah, You made my form beautiful, so make my character beautiful",
    when_ar: "عند النظر في المرآة", when_en: "When looking in the mirror"
  },
];

function speakArabic(text: string) {
  if (!("speechSynthesis" in window)) return;
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "ar-SA";
  utterance.rate = 0.8;
  window.speechSynthesis.speak(utterance);
}

type Tab = "alphabet" | "surahs" | "duas";

export default function KidsPage() {
  const { language } = useLanguage();
  const isRTL = language === "ar";
  const [tab, setTab] = useState<Tab>("alphabet");
  const [selectedLetter, setSelectedLetter] = useState<number | null>(null);

  const tabs: { id: Tab; label: string; icon: string }[] = [
    { id: "alphabet", label: isRTL ? "الحروف" : "Letters", icon: "🔤" },
    { id: "surahs",   label: isRTL ? "سور قصيرة" : "Short Surahs", icon: "📖" },
    { id: "duas",     label: isRTL ? "أدعية" : "Duas", icon: "🤲" },
  ];

  return (
    <div className="min-h-[calc(100vh-3.5rem)] max-w-2xl mx-auto px-4 py-4">
      {/* Header */}
      <div className="text-center mb-4">
        <div className="text-5xl mb-2">🌙</div>
        <h1 className="text-2xl font-bold text-primary">
          {isRTL ? "تعلّم الإسلام" : "Learn Islam"}
        </h1>
        <p className="text-sm text-muted-foreground">
          {isRTL ? "مرحباً بك في ركن الأطفال!" : "Welcome to Kids Corner!"}
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-4 p-1 bg-muted/50 rounded-xl">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => { setTab(t.id); setSelectedLetter(null); }}
            className={`flex-1 flex flex-col items-center gap-0.5 py-2 rounded-lg text-xs font-medium transition-all ${
              tab === t.id
                ? "bg-white dark:bg-card shadow text-primary"
                : "text-muted-foreground hover:text-foreground"
            }`}
            data-testid={`kids-tab-${t.id}`}
          >
            <span className="text-lg">{t.icon}</span>
            {t.label}
          </button>
        ))}
      </div>

      {/* Alphabet */}
      {tab === "alphabet" && (
        <div>
          {selectedLetter !== null ? (
            <div className="text-center space-y-6 py-8">
              <div
                className={`mx-auto w-40 h-40 rounded-3xl flex items-center justify-center text-7xl font-bold shadow-lg ${COLORS[selectedLetter % COLORS.length]}`}
                style={{ fontFamily: "'Scheherazade New','Amiri',serif" }}
              >
                {ALPHABET[selectedLetter].letter}
              </div>
              <div className="space-y-2">
                <p
                  className="text-3xl font-bold"
                  style={{ fontFamily: "'Scheherazade New','Amiri',serif" }}
                  dir="rtl"
                >
                  {ALPHABET[selectedLetter].name}
                </p>
                <p className="text-xl text-muted-foreground">{ALPHABET[selectedLetter].trans}</p>
                <p className="text-lg font-mono text-primary">/{ALPHABET[selectedLetter].sound}/</p>
              </div>
              <div className="flex gap-3 justify-center">
                <Button
                  size="lg" className="gap-2 rounded-xl"
                  onClick={() => speakArabic(ALPHABET[selectedLetter].name)}
                  data-testid="button-speak-letter"
                >
                  <Volume2 className="w-5 h-5" />
                  {isRTL ? "استمع" : "Listen"}
                </Button>
                <Button
                  variant="outline" size="lg" className="rounded-xl"
                  onClick={() => setSelectedLetter(null)}
                >
                  {isRTL ? "الرجوع" : "Back"}
                </Button>
              </div>
              <div className="flex gap-2 justify-center">
                {selectedLetter > 0 && (
                  <Button variant="ghost" size="sm" onClick={() => setSelectedLetter(selectedLetter - 1)}>
                    ← {ALPHABET[selectedLetter - 1].letter}
                  </Button>
                )}
                {selectedLetter < ALPHABET.length - 1 && (
                  <Button variant="ghost" size="sm" onClick={() => setSelectedLetter(selectedLetter + 1)}>
                    {ALPHABET[selectedLetter + 1].letter} →
                  </Button>
                )}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
              {ALPHABET.map((l, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedLetter(i)}
                  className={`aspect-square rounded-2xl flex flex-col items-center justify-center gap-1 shadow-sm active:scale-95 transition-transform ${COLORS[i % COLORS.length]}`}
                  data-testid={`letter-${i}`}
                >
                  <span
                    className="text-3xl font-bold"
                    style={{ fontFamily: "'Scheherazade New','Amiri',serif" }}
                  >
                    {l.letter}
                  </span>
                  <span className="text-xs opacity-70">{l.trans}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Short Surahs */}
      {tab === "surahs" && (
        <div className="space-y-4">
          {SHORT_SURAHS.map((surah) => (
            <div
              key={surah.num}
              className={`rounded-2xl border-2 p-4 space-y-3 ${
                surah.color === "emerald" ? "border-emerald-200 bg-emerald-50 dark:bg-emerald-950/20 dark:border-emerald-800" :
                surah.color === "blue"    ? "border-blue-200 bg-blue-50 dark:bg-blue-950/20 dark:border-blue-800" :
                surah.color === "purple"  ? "border-purple-200 bg-purple-50 dark:bg-purple-950/20 dark:border-purple-800" :
                                            "border-amber-200 bg-amber-50 dark:bg-amber-950/20 dark:border-amber-800"
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3
                    className="text-xl font-bold"
                    style={{ fontFamily: "'Scheherazade New','Amiri',serif" }}
                    dir="rtl"
                  >
                    {surah.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">{surah.nameEn} — {surah.meaning}</p>
                </div>
                <Button
                  variant="ghost" size="icon"
                  onClick={() => speakArabic(surah.text)}
                  className="h-10 w-10 rounded-full"
                  data-testid={`speak-surah-${surah.num}`}
                >
                  <Volume2 className="w-5 h-5" />
                </Button>
              </div>
              <p
                className="text-lg leading-loose text-right"
                style={{ fontFamily: "'Scheherazade New','Amiri',serif", lineHeight: "2.2" }}
                dir="rtl"
              >
                {surah.text}
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed border-t pt-2" dir="ltr">
                {surah.translation}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Duas */}
      {tab === "duas" && (
        <div className="space-y-3">
          {KIDS_DUAS.map((dua, i) => (
            <div
              key={dua.id}
              className={`rounded-2xl p-4 space-y-2 ${COLORS[i % COLORS.length].replace("text-", "border-2 border-").replace("dark:text-", "dark:border-")}`}
              style={{ borderColor: undefined }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{dua.icon}</span>
                  <span className="text-xs text-muted-foreground font-medium">
                    {isRTL ? dua.when_ar : dua.when_en}
                  </span>
                </div>
                <Button
                  variant="ghost" size="icon" className="h-8 w-8 rounded-full"
                  onClick={() => speakArabic(dua.ar)}
                  data-testid={`speak-dua-${dua.id}`}
                >
                  <Volume2 className="w-4 h-4" />
                </Button>
              </div>
              <p
                className="text-xl leading-loose text-right font-bold"
                style={{ fontFamily: "'Scheherazade New','Amiri',serif", lineHeight: "2" }}
                dir="rtl"
              >
                {dua.ar}
              </p>
              <p className="text-xs text-muted-foreground italic">{dua.trans}</p>
              <p className="text-sm font-medium">{dua.en}</p>
            </div>
          ))}
          <div className="flex items-center justify-center gap-2 py-4">
            <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
            <p className="text-sm font-medium text-muted-foreground">
              {isRTL ? "أحسنت! تعلّم دعاء جديداً كل يوم" : "Great job! Learn a new dua every day"}
            </p>
            <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
          </div>
        </div>
      )}
    </div>
  );
}
