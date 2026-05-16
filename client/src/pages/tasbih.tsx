import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/components/language-context";
import { RotateCcw, Star } from "lucide-react";

const DHIKR_OPTIONS = [
  { ar: "سُبْحَانَ اللَّهِ",          en: "Subhanallah",      color: "emerald", defaultTarget: 33 },
  { ar: "الْحَمْدُ لِلَّهِ",          en: "Alhamdulillah",    color: "blue",    defaultTarget: 33 },
  { ar: "اللَّهُ أَكْبَرُ",           en: "Allahu Akbar",     color: "amber",   defaultTarget: 34 },
  { ar: "لَا إِلَٰهَ إِلَّا اللَّهُ", en: "La ilaha illallah", color: "purple",  defaultTarget: 100 },
];

const FRIDAY_DHIKR = [
  {
    ar: "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ",
    en: "Allahumma Salli ala Muhammad",
    description_ar: "الصلاة على النبي ﷺ — السنة في يوم الجمعة",
    description_en: "Salawat on the Prophet ﷺ — recommended on Fridays",
    color: "rose",
    target: 100,
  },
  {
    ar: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",
    en: "Subhan Allah wa bihamdih",
    description_ar: "من قالها مائة مرة حُطَّت خطاياه وإن كانت مثل زبد البحر",
    description_en: "Whoever says it 100 times, sins are forgiven even if like sea foam",
    color: "teal",
    target: 100,
  },
];

const TARGETS = [33, 34, 100, 1000];
const STORAGE_KEY = "daleel-tasbih-stats";

interface DayStats {
  date: string;
  counts: Record<string, number>;
}

function getTodayStr() {
  return new Date().toISOString().slice(0, 10);
}

function isFriday() {
  return new Date().getDay() === 5;
}

function loadStats(): DayStats {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { date: getTodayStr(), counts: {} };
    const parsed: DayStats = JSON.parse(raw);
    if (parsed.date !== getTodayStr()) return { date: getTodayStr(), counts: {} };
    return parsed;
  } catch { return { date: getTodayStr(), counts: {} }; }
}

function saveStats(stats: DayStats) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
}

export default function TasbihPage() {
  const { language } = useLanguage();
  const isRTL = language === "ar";
  const friday = isFriday();

  const [mode, setMode] = useState<"regular" | "friday">("regular");
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [fridayIdx, setFridayIdx] = useState(0);
  const [count, setCount] = useState(0);
  const [targetIdx, setTargetIdx] = useState(0);
  const [stats, setStats] = useState<DayStats>(loadStats);
  const [flash, setFlash] = useState(false);
  const [complete, setComplete] = useState(false);

  const dhikr = mode === "friday" ? null : DHIKR_OPTIONS[selectedIdx];
  const fridayDhikr = mode === "friday" ? FRIDAY_DHIKR[fridayIdx] : null;
  const currentLabel = dhikr?.en ?? fridayDhikr?.en ?? "";
  const actualTarget = mode === "friday" ? (fridayDhikr?.target ?? 100) : TARGETS[targetIdx];
  const progress = Math.min((count / actualTarget) * 100, 100);
  const todayTotal = Object.values(stats.counts).reduce((a, b) => a + b, 0);

  const activeColor = mode === "friday"
    ? (fridayIdx === 0 ? "rose" : "teal")
    : (dhikr?.color ?? "emerald");

  const colorMap: Record<string, string> = {
    emerald: "from-emerald-500 to-emerald-600",
    blue:    "from-blue-500 to-blue-600",
    amber:   "from-amber-500 to-amber-600",
    purple:  "from-purple-500 to-purple-600",
    rose:    "from-rose-500 to-rose-600",
    teal:    "from-teal-500 to-teal-600",
  };
  const bgColorMap: Record<string, string> = {
    emerald: "bg-emerald-50 dark:bg-emerald-950/30",
    blue:    "bg-blue-50 dark:bg-blue-950/30",
    amber:   "bg-amber-50 dark:bg-amber-950/30",
    purple:  "bg-purple-50 dark:bg-purple-950/30",
    rose:    "bg-rose-50 dark:bg-rose-950/30",
    teal:    "bg-teal-50 dark:bg-teal-950/30",
  };
  const ringMap: Record<string, string> = {
    emerald: "stroke-emerald-500",
    blue:    "stroke-blue-500",
    amber:   "stroke-amber-500",
    purple:  "stroke-purple-500",
    rose:    "stroke-rose-500",
    teal:    "stroke-teal-500",
  };

  const radius = 110;
  const circ = 2 * Math.PI * radius;
  const dashOffset = circ - (progress / 100) * circ;

  const handleTap = useCallback(() => {
    if (count >= actualTarget) return;
    const newCount = count + 1;
    setCount(newCount);
    if ("vibrate" in navigator) navigator.vibrate(10);

    const newStats = {
      ...stats,
      counts: { ...stats.counts, [currentLabel]: (stats.counts[currentLabel] ?? 0) + 1 },
    };
    setStats(newStats);
    saveStats(newStats);

    if (newCount >= actualTarget) {
      setComplete(true);
      setFlash(true);
      if ("vibrate" in navigator) navigator.vibrate([100, 50, 100]);
      setTimeout(() => setFlash(false), 800);
    }
  }, [count, actualTarget, currentLabel, stats]);

  const handleReset = () => { setCount(0); setComplete(false); };
  const cycleTarget = () => setTargetIdx((i) => (i + 1) % TARGETS.length);

  useEffect(() => { setCount(0); setComplete(false); }, [selectedIdx, fridayIdx, mode]);

  const arabicText = mode === "friday" ? fridayDhikr?.ar : dhikr?.ar;

  return (
    <div className={`flex flex-col h-[calc(100vh-3.5rem)] transition-colors duration-300 ${bgColorMap[activeColor]}`}>
      <div className="border-b bg-background/80 backdrop-blur px-4 py-3">
        <div className="max-w-xl mx-auto flex items-center justify-between">
          <h1 className="text-lg font-semibold">
            {isRTL ? "عداد التسبيح" : "Tasbih Counter"}
          </h1>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-xs">
              {isRTL ? `اليوم: ${todayTotal}` : `Today: ${todayTotal}`}
            </Badge>
            {mode === "regular" && (
              <Button variant="ghost" size="icon" onClick={cycleTarget} className="h-8 w-8" data-testid="button-cycle-target">
                <span className="text-xs font-bold">{actualTarget}</span>
              </Button>
            )}
            <Button variant="ghost" size="icon" onClick={handleReset} className="h-8 w-8" data-testid="button-reset">
              <RotateCcw className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>
      </div>

      {friday && (
        <div className="bg-rose-50 dark:bg-rose-950/30 border-b border-rose-200 dark:border-rose-800 px-4 py-2">
          <div className="max-w-xl mx-auto flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 text-rose-500 fill-rose-500 shrink-0" />
              <span className="text-sm font-medium text-rose-700 dark:text-rose-300">
                {isRTL ? "يوم الجمعة المبارك" : "Blessed Friday"}
              </span>
            </div>
            <Button
              size="sm"
              variant={mode === "friday" ? "default" : "outline"}
              className={`text-xs h-7 gap-1.5 ${mode === "friday" ? "bg-rose-500 hover:bg-rose-600 border-rose-500" : "border-rose-300 text-rose-600 hover:bg-rose-50"}`}
              onClick={() => setMode((m) => m === "friday" ? "regular" : "friday")}
              data-testid="button-friday-mode"
            >
              {mode === "friday"
                ? (isRTL ? "العودة للعادي" : "Back to Regular")
                : (isRTL ? "أذكار الجمعة" : "Friday Adhkar")}
            </Button>
          </div>
        </div>
      )}

      <div className="flex-1 flex flex-col items-center justify-between py-6 max-w-xl mx-auto w-full px-4">
        {mode === "regular" ? (
          <div className="flex gap-2 flex-wrap justify-center">
            {DHIKR_OPTIONS.map((d, i) => (
              <button
                key={i}
                onClick={() => setSelectedIdx(i)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all border ${
                  i === selectedIdx
                    ? `bg-gradient-to-r ${colorMap[d.color]} text-white border-transparent shadow`
                    : "bg-background border-border text-muted-foreground hover:text-foreground"
                }`}
                data-testid={`dhikr-${i}`}
              >
                {isRTL ? d.ar : d.en}
              </button>
            ))}
          </div>
        ) : (
          <div className="flex gap-2 flex-wrap justify-center">
            {FRIDAY_DHIKR.map((d, i) => (
              <button
                key={i}
                onClick={() => setFridayIdx(i)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all border ${
                  i === fridayIdx
                    ? `bg-gradient-to-r ${colorMap[i === 0 ? "rose" : "teal"]} text-white border-transparent shadow`
                    : "bg-background border-border text-muted-foreground hover:text-foreground"
                }`}
                data-testid={`friday-dhikr-${i}`}
              >
                {isRTL ? d.ar.slice(0, 20) + "..." : d.en}
              </button>
            ))}
          </div>
        )}

        <div className="w-full space-y-1 text-center min-h-[2.5rem]">
          {mode === "friday" && fridayDhikr && (
            <p className="text-xs text-muted-foreground px-4">
              {isRTL ? fridayDhikr.description_ar : fridayDhikr.description_en}
            </p>
          )}
        </div>

        <div className="relative flex items-center justify-center">
          <svg width="280" height="280" className="rotate-[-90deg]">
            <circle cx="140" cy="140" r={radius} fill="none" strokeWidth="12" className="stroke-muted/30" />
            <circle
              cx="140" cy="140" r={radius} fill="none" strokeWidth="12"
              strokeDasharray={circ}
              strokeDashoffset={dashOffset}
              strokeLinecap="round"
              className={`transition-all duration-300 ${ringMap[activeColor]}`}
            />
          </svg>
          <button
            onClick={handleTap}
            disabled={complete}
            className={`absolute inset-0 flex flex-col items-center justify-center rounded-full transition-all duration-150 active:scale-95 select-none ${
              flash ? "scale-105" : ""
            } ${complete ? "opacity-50 cursor-default" : "cursor-pointer"}`}
            data-testid="button-tasbih-tap"
          >
            <span
              className="text-center leading-tight px-6"
              style={{ fontFamily: "'Scheherazade New', 'Amiri', serif", fontSize: "1.3rem" }}
              dir="rtl"
            >
              {arabicText}
            </span>
            <span className={`text-6xl font-bold mt-2 bg-gradient-to-r ${colorMap[activeColor]} bg-clip-text text-transparent`}>
              {count}
            </span>
            <span className="text-xs text-muted-foreground mt-1">
              {isRTL ? `من ${actualTarget}` : `of ${actualTarget}`}
            </span>
          </button>
        </div>

        {complete ? (
          <div className="text-center space-y-3">
            <p className="text-lg font-medium text-emerald-600 dark:text-emerald-400">
              {isRTL ? "🎉 أحسنت! اكتملت الجلسة" : "🎉 Well done! Session complete"}
            </p>
            <Button onClick={handleReset} className="gap-2" data-testid="button-new-session">
              <RotateCcw className="w-4 h-4" />
              {isRTL ? "جلسة جديدة" : "New Session"}
            </Button>
          </div>
        ) : (
          <div className="text-center space-y-1">
            <p className="text-xs text-muted-foreground">
              {isRTL ? "اضغط على الدائرة للتسبيح" : "Tap the circle to count"}
            </p>
            {mode === "regular" && (
              <p className="text-xs text-muted-foreground">
                {isRTL ? "اضغط على الرقم لتغيير الهدف" : "Tap the number to change target"}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
