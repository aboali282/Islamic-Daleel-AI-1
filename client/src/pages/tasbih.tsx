import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/components/language-context";
import { RotateCcw, ChevronRight } from "lucide-react";

const DHIKR_OPTIONS = [
  { ar: "سُبْحَانَ اللَّهِ",       en: "Subhanallah",   color: "emerald", defaultTarget: 33 },
  { ar: "الْحَمْدُ لِلَّهِ",       en: "Alhamdulillah", color: "blue",    defaultTarget: 33 },
  { ar: "اللَّهُ أَكْبَرُ",        en: "Allahu Akbar",  color: "amber",   defaultTarget: 34 },
  { ar: "لَا إِلَٰهَ إِلَّا اللَّهُ", en: "La ilaha illallah", color: "purple", defaultTarget: 100 },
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

  const [selectedIdx, setSelectedIdx] = useState(0);
  const [count, setCount] = useState(0);
  const [targetIdx, setTargetIdx] = useState(0);
  const [stats, setStats] = useState<DayStats>(loadStats);
  const [flash, setFlash] = useState(false);
  const [complete, setComplete] = useState(false);

  const dhikr = DHIKR_OPTIONS[selectedIdx];
  const target = TARGETS[targetIdx] === dhikr.defaultTarget || true ? TARGETS[targetIdx] : dhikr.defaultTarget;
  const actualTarget = TARGETS[targetIdx];
  const progress = Math.min((count / actualTarget) * 100, 100);
  const todayTotal = Object.values(stats.counts).reduce((a, b) => a + b, 0);

  const handleTap = useCallback(() => {
    if (count >= actualTarget) return;
    const newCount = count + 1;
    setCount(newCount);
    if ("vibrate" in navigator) navigator.vibrate(10);

    const newStats = { ...stats, counts: { ...stats.counts, [dhikr.en]: (stats.counts[dhikr.en] ?? 0) + 1 } };
    setStats(newStats);
    saveStats(newStats);

    if (newCount >= actualTarget) {
      setComplete(true);
      setFlash(true);
      if ("vibrate" in navigator) navigator.vibrate([100, 50, 100]);
      setTimeout(() => setFlash(false), 800);
    }
  }, [count, actualTarget, dhikr, stats]);

  const handleReset = () => { setCount(0); setComplete(false); };

  const cycleTarget = () => setTargetIdx((i) => (i + 1) % TARGETS.length);

  useEffect(() => { setCount(0); setComplete(false); }, [selectedIdx]);

  const colorMap: Record<string, string> = {
    emerald: "from-emerald-500 to-emerald-600",
    blue: "from-blue-500 to-blue-600",
    amber: "from-amber-500 to-amber-600",
    purple: "from-purple-500 to-purple-600",
  };
  const bgColorMap: Record<string, string> = {
    emerald: "bg-emerald-50 dark:bg-emerald-950/30",
    blue: "bg-blue-50 dark:bg-blue-950/30",
    amber: "bg-amber-50 dark:bg-amber-950/30",
    purple: "bg-purple-50 dark:bg-purple-950/30",
  };
  const ringMap: Record<string, string> = {
    emerald: "stroke-emerald-500",
    blue: "stroke-blue-500",
    amber: "stroke-amber-500",
    purple: "stroke-purple-500",
  };

  const radius = 110;
  const circ = 2 * Math.PI * radius;
  const dashOffset = circ - (progress / 100) * circ;

  return (
    <div className={`flex flex-col h-[calc(100vh-3.5rem)] transition-colors duration-300 ${bgColorMap[dhikr.color]}`}>
      <div className="border-b bg-background/80 backdrop-blur px-4 py-3">
        <div className="max-w-xl mx-auto flex items-center justify-between">
          <h1 className="text-lg font-semibold">
            {isRTL ? "عداد التسبيح" : "Tasbih Counter"}
          </h1>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-xs">
              {isRTL ? `اليوم: ${todayTotal}` : `Today: ${todayTotal}`}
            </Badge>
            <Button variant="ghost" size="icon" onClick={cycleTarget} className="h-8 w-8" data-testid="button-cycle-target">
              <span className="text-xs font-bold">{actualTarget}</span>
            </Button>
            <Button variant="ghost" size="icon" onClick={handleReset} className="h-8 w-8" data-testid="button-reset">
              <RotateCcw className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-between py-6 max-w-xl mx-auto w-full px-4">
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

        <div className="relative flex items-center justify-center">
          <svg width="280" height="280" className="rotate-[-90deg]">
            <circle cx="140" cy="140" r={radius} fill="none" strokeWidth="12" className="stroke-muted/30" />
            <circle
              cx="140" cy="140" r={radius} fill="none" strokeWidth="12"
              strokeDasharray={circ}
              strokeDashoffset={dashOffset}
              strokeLinecap="round"
              className={`transition-all duration-300 ${ringMap[dhikr.color]}`}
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
              className="text-center leading-tight px-4"
              style={{ fontFamily: "'Scheherazade New', 'Amiri', serif", fontSize: "1.5rem" }}
              dir="rtl"
            >
              {dhikr.ar}
            </span>
            <span className={`text-6xl font-bold mt-2 bg-gradient-to-r ${colorMap[dhikr.color]} bg-clip-text text-transparent`}>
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
            <p className="text-xs text-muted-foreground">
              {isRTL ? "اضغط على الرقم لتغيير الهدف" : "Tap the number to change target"}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
