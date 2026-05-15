import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useLanguage } from "@/components/language-context";
import { CheckCircle2, Circle, RotateCcw, Trophy, BookOpen } from "lucide-react";

const SURAHS = [
  [1,"Al-Fatihah","الفاتحة",7],[2,"Al-Baqarah","البقرة",286],[3,"Ali 'Imran","آل عمران",200],
  [4,"An-Nisa","النساء",176],[5,"Al-Ma'idah","المائدة",120],[6,"Al-An'am","الأنعام",165],
  [7,"Al-A'raf","الأعراف",206],[8,"Al-Anfal","الأنفال",75],[9,"At-Tawbah","التوبة",129],
  [10,"Yunus","يونس",109],[11,"Hud","هود",123],[12,"Yusuf","يوسف",111],
  [13,"Ar-Ra'd","الرعد",43],[14,"Ibrahim","إبراهيم",52],[15,"Al-Hijr","الحجر",99],
  [16,"An-Nahl","النحل",128],[17,"Al-Isra","الإسراء",111],[18,"Al-Kahf","الكهف",110],
  [19,"Maryam","مريم",98],[20,"Ta-Ha","طه",135],[21,"Al-Anbiya","الأنبياء",112],
  [22,"Al-Hajj","الحج",78],[23,"Al-Mu'minun","المؤمنون",118],[24,"An-Nur","النور",64],
  [25,"Al-Furqan","الفرقان",77],[26,"Ash-Shu'ara","الشعراء",227],[27,"An-Naml","النمل",93],
  [28,"Al-Qasas","القصص",88],[29,"Al-'Ankabut","العنكبوت",69],[30,"Ar-Rum","الروم",60],
  [31,"Luqman","لقمان",34],[32,"As-Sajdah","السجدة",30],[33,"Al-Ahzab","الأحزاب",73],
  [34,"Saba","سبأ",54],[35,"Fatir","فاطر",45],[36,"Ya-Sin","يس",83],
  [37,"As-Saffat","الصافات",182],[38,"Sad","ص",88],[39,"Az-Zumar","الزمر",75],
  [40,"Ghafir","غافر",85],[41,"Fussilat","فصلت",54],[42,"Ash-Shuraa","الشورى",53],
  [43,"Az-Zukhruf","الزخرف",89],[44,"Ad-Dukhan","الدخان",59],[45,"Al-Jathiyah","الجاثية",37],
  [46,"Al-Ahqaf","الأحقاف",35],[47,"Muhammad","محمد",38],[48,"Al-Fath","الفتح",29],
  [49,"Al-Hujurat","الحجرات",18],[50,"Qaf","ق",45],[51,"Adh-Dhariyat","الذاريات",60],
  [52,"At-Tur","الطور",49],[53,"An-Najm","النجم",62],[54,"Al-Qamar","القمر",55],
  [55,"Ar-Rahman","الرحمن",78],[56,"Al-Waqi'ah","الواقعة",96],[57,"Al-Hadid","الحديد",29],
  [58,"Al-Mujadila","المجادلة",22],[59,"Al-Hashr","الحشر",24],[60,"Al-Mumtahanah","الممتحنة",13],
  [61,"As-Saf","الصف",14],[62,"Al-Jumu'ah","الجمعة",11],[63,"Al-Munafiqun","المنافقون",11],
  [64,"At-Taghabun","التغابن",18],[65,"At-Talaq","الطلاق",12],[66,"At-Tahrim","التحريم",12],
  [67,"Al-Mulk","الملك",30],[68,"Al-Qalam","القلم",52],[69,"Al-Haqqah","الحاقة",52],
  [70,"Al-Ma'arij","المعارج",44],[71,"Nuh","نوح",28],[72,"Al-Jinn","الجن",28],
  [73,"Al-Muzzammil","المزمل",20],[74,"Al-Muddaththir","المدثر",56],[75,"Al-Qiyamah","القيامة",40],
  [76,"Al-Insan","الإنسان",31],[77,"Al-Mursalat","المرسلات",50],[78,"An-Naba","النبأ",40],
  [79,"An-Nazi'at","النازعات",46],[80,"'Abasa","عبس",42],[81,"At-Takwir","التكوير",29],
  [82,"Al-Infitar","الانفطار",19],[83,"Al-Mutaffifin","المطففين",36],[84,"Al-Inshiqaq","الانشقاق",25],
  [85,"Al-Buruj","البروج",22],[86,"At-Tariq","الطارق",17],[87,"Al-A'la","الأعلى",19],
  [88,"Al-Ghashiyah","الغاشية",26],[89,"Al-Fajr","الفجر",30],[90,"Al-Balad","البلد",20],
  [91,"Ash-Shams","الشمس",15],[92,"Al-Layl","الليل",21],[93,"Ad-Duha","الضحى",11],
  [94,"Ash-Sharh","الشرح",8],[95,"At-Tin","التين",8],[96,"Al-'Alaq","العلق",19],
  [97,"Al-Qadr","القدر",5],[98,"Al-Bayyinah","البينة",8],[99,"Az-Zalzalah","الزلزلة",8],
  [100,"Al-'Adiyat","العاديات",11],[101,"Al-Qari'ah","القارعة",11],[102,"At-Takathur","التكاثر",8],
  [103,"Al-'Asr","العصر",3],[104,"Al-Humazah","الهمزة",9],[105,"Al-Fil","الفيل",5],
  [106,"Quraysh","قريش",4],[107,"Al-Ma'un","الماعون",7],[108,"Al-Kawthar","الكوثر",3],
  [109,"Al-Kafirun","الكافرون",6],[110,"An-Nasr","النصر",3],[111,"Al-Masad","المسد",5],
  [112,"Al-Ikhlas","الإخلاص",4],[113,"Al-Falaq","الفلق",5],[114,"An-Nas","الناس",6],
] as [number, string, string, number][];

const PLANS = [
  { days: 30, labelAr: "ختمة في شهر", labelEn: "Khatm in 30 days" },
  { days: 60, labelAr: "ختمة في شهرين", labelEn: "Khatm in 60 days" },
  { days: 90, labelAr: "ختمة في 3 أشهر", labelEn: "Khatm in 90 days" },
];

const STORAGE_KEY = "daleel-khatm";

interface KhatmData {
  planDays: number;
  startDate: string;
  completed: number[];
}

function loadKhatm(): KhatmData | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}

function saveKhatm(data: KhatmData) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export default function KhatmPage() {
  const { language } = useLanguage();
  const isRTL = language === "ar";
  const [khatm, setKhatm] = useState<KhatmData | null>(loadKhatm);
  const [planChoice, setPlanChoice] = useState(30);

  const startKhatm = () => {
    const data: KhatmData = { planDays: planChoice, startDate: new Date().toISOString().slice(0, 10), completed: [] };
    setKhatm(data);
    saveKhatm(data);
  };

  const resetKhatm = () => { localStorage.removeItem(STORAGE_KEY); setKhatm(null); };

  const toggleSurah = (num: number) => {
    if (!khatm) return;
    const completed = khatm.completed.includes(num)
      ? khatm.completed.filter((n) => n !== num)
      : [...khatm.completed, num];
    const updated = { ...khatm, completed };
    setKhatm(updated);
    saveKhatm(updated);
  };

  if (!khatm) {
    return (
      <div className="flex flex-col h-[calc(100vh-3.5rem)] items-center justify-center px-4">
        <div className="max-w-sm w-full space-y-6 text-center">
          <div>
            <BookOpen className="w-16 h-16 mx-auto text-primary opacity-60 mb-3" />
            <h1 className="text-2xl font-semibold mb-1">{isRTL ? "ختمة القرآن" : "Quran Khatm"}</h1>
            <p className="text-sm text-muted-foreground">
              {isRTL ? "تابع قراءتك وأكمل ختمة القرآن الكريم" : "Track your Quran reading and complete the Khatm"}
            </p>
          </div>
          <div className="space-y-2">
            <p className="text-sm font-medium">{isRTL ? "اختر مدة الختمة:" : "Choose plan duration:"}</p>
            {PLANS.map((p) => (
              <button
                key={p.days}
                onClick={() => setPlanChoice(p.days)}
                className={`w-full p-3 rounded-xl border text-sm font-medium transition-all ${
                  planChoice === p.days
                    ? "bg-primary text-primary-foreground border-transparent"
                    : "border-border hover:bg-muted"
                }`}
                data-testid={`plan-${p.days}`}
              >
                {isRTL ? p.labelAr : p.labelEn}
              </button>
            ))}
          </div>
          <Button className="w-full" onClick={startKhatm} data-testid="button-start-khatm">
            {isRTL ? "ابدأ الختمة" : "Start Khatm"}
          </Button>
        </div>
      </div>
    );
  }

  const total = SURAHS.length;
  const done = khatm.completed.length;
  const pct = Math.round((done / total) * 100);

  const daysPassed = Math.floor((Date.now() - new Date(khatm.startDate).getTime()) / 86400000);
  const daysLeft = Math.max(0, khatm.planDays - daysPassed);
  const pace = Math.ceil((total - done) / Math.max(daysLeft, 1));

  return (
    <div className="flex flex-col h-[calc(100vh-3.5rem)]">
      <div className="border-b bg-background px-4 py-3">
        <div className="max-w-3xl mx-auto space-y-3">
          <div className="flex items-center justify-between">
            <h1 className="text-lg font-semibold">{isRTL ? "ختمة القرآن" : "Quran Khatm"}</h1>
            <Button variant="ghost" size="sm" onClick={resetKhatm} className="text-xs gap-1" data-testid="button-reset-khatm">
              <RotateCcw className="w-3 h-3" />
              {isRTL ? "إعادة" : "Reset"}
            </Button>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex-1">
              <div className="flex justify-between text-xs text-muted-foreground mb-1">
                <span>{isRTL ? `${done} من ${total} سورة` : `${done} of ${total} surahs`}</span>
                <span>{pct}%</span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-muted overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-primary transition-all duration-500"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
            {pct === 100 && <Trophy className="w-6 h-6 text-amber-500 shrink-0" />}
          </div>
          <div className="flex gap-3 text-xs text-muted-foreground">
            <Badge variant="outline">{isRTL ? `${daysLeft} يوم متبقٍّ` : `${daysLeft} days left`}</Badge>
            <Badge variant="outline">{isRTL ? `${pace} سور/يوم` : `${pace} surahs/day`}</Badge>
            <Badge variant="outline">{isRTL ? `بدأت ${khatm.startDate}` : `Started ${khatm.startDate}`}</Badge>
          </div>
        </div>
      </div>

      {pct === 100 && (
        <div className="bg-amber-50 dark:bg-amber-950/30 border-b border-amber-200 dark:border-amber-800 px-4 py-3 text-center">
          <p className="text-amber-700 dark:text-amber-300 font-medium">
            🎉 {isRTL ? "بارك الله فيك! أكملت ختمة القرآن الكريم" : "Congratulations! You completed the Quran Khatm!"}
          </p>
        </div>
      )}

      <ScrollArea className="flex-1">
        <div className="max-w-3xl mx-auto px-4 py-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
          {SURAHS.map(([num, nameEn, nameAr, ayahs]) => {
            const isDone = khatm.completed.includes(num);
            return (
              <button
                key={num}
                onClick={() => toggleSurah(num)}
                className={`flex items-center gap-3 p-3 rounded-xl border text-left transition-all ${
                  isDone
                    ? "bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800"
                    : "bg-background border-border hover:bg-muted"
                }`}
                data-testid={`surah-khatm-${num}`}
              >
                {isDone
                  ? <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                  : <Circle className="w-5 h-5 text-muted-foreground/40 shrink-0" />}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-sm font-medium truncate ${isDone ? "line-through text-muted-foreground" : ""}`}>
                      {isRTL ? nameAr : nameEn}
                    </span>
                    <span className="text-xs text-muted-foreground shrink-0">{num}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">{ayahs} {isRTL ? "آية" : "verses"}</span>
                </div>
                <Link href={`/quran/${num}`} onClick={(e) => e.stopPropagation()}>
                  <span className="text-xs text-primary hover:underline shrink-0">
                    {isRTL ? "اقرأ" : "Read"}
                  </span>
                </Link>
              </button>
            );
          })}
        </div>
      </ScrollArea>
    </div>
  );
}
