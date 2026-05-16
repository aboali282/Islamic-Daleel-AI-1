import { useMemo } from "react";
import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/language-context";
import {
  Flame, BookOpen, Circle, BookMarked, BarChart2, Star, CalendarDays,
} from "lucide-react";

/* ─── localStorage readers ─────────────────────────────────── */
function readStreak() {
  try {
    const raw = localStorage.getItem("daleel-streak");
    if (!raw) return { count: 0, longest: 0, lastDate: "" };
    return JSON.parse(raw) as { count: number; longest: number; lastDate: string };
  } catch { return { count: 0, longest: 0, lastDate: "" }; }
}

function readTasbihStats() {
  try {
    const raw = localStorage.getItem("daleel-tasbih-stats");
    if (!raw) return null;
    return JSON.parse(raw) as { date: string; counts: Record<string, number> };
  } catch { return null; }
}

function readKhatm() {
  try {
    const raw = localStorage.getItem("daleel-khatm");
    if (!raw) return null;
    return JSON.parse(raw) as {
      plan: number;
      startDate: string;
      completed: number[];
      lastActivity?: string;
    };
  } catch { return null; }
}

function readReadingHistory() {
  try {
    const raw = localStorage.getItem("daleel-reading-history");
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, { surahs: number[]; versesRead: number }>;
  } catch { return {}; }
}

function getLast30Days() {
  const days: string[] = [];
  for (let i = 29; i >= 0; i--) {
    const d = new Date(Date.now() - i * 86400000);
    days.push(d.toISOString().slice(0, 10));
  }
  return days;
}

/* ─── Mini Calendar ────────────────────────────────────────── */
function ActivityCalendar({
  history, isRTL,
}: {
  history: Record<string, { surahs: number[]; versesRead: number }>;
  isRTL: boolean;
}) {
  const last30 = getLast30Days();
  const today = new Date().toISOString().slice(0, 10);

  return (
    <div className="space-y-2">
      <p className="text-xs text-muted-foreground">
        {isRTL ? "آخر ٣٠ يوماً" : "Last 30 days"}
      </p>
      <div className="flex flex-wrap gap-1">
        {last30.map((day) => {
          const hasActivity = !!history[day];
          const isToday = day === today;
          return (
            <div
              key={day}
              title={day}
              className={`w-6 h-6 rounded-sm transition-colors ${
                isToday
                  ? "ring-2 ring-primary ring-offset-1"
                  : ""
              } ${
                hasActivity
                  ? "bg-emerald-500 dark:bg-emerald-600"
                  : "bg-muted/40"
              }`}
            />
          );
        })}
      </div>
      <p className="text-xs text-muted-foreground">
        {isRTL
          ? `${last30.filter((d) => !!history[d]).length} يوم نشاط`
          : `${last30.filter((d) => !!history[d]).length} active days`}
      </p>
    </div>
  );
}

/* ─── StatsPage ────────────────────────────────────────────── */
export default function StatsPage() {
  const { language } = useLanguage();
  const isRTL = language === "ar";

  const streak = useMemo(readStreak, []);
  const tasbihStats = useMemo(readTasbihStats, []);
  const khatm = useMemo(readKhatm, []);
  const readingHistory = useMemo(readReadingHistory, []);

  const today = new Date().toISOString().slice(0, 10);
  const todayHistory = readingHistory[today];
  const todaySurahs = todayHistory?.surahs?.length ?? 0;
  const todayVerses = todayHistory?.versesRead ?? 0;

  const totalTasbihToday = tasbihStats?.date === today
    ? Object.values(tasbihStats.counts).reduce((a, b) => a + b, 0)
    : 0;

  const topDhikrEntries = tasbihStats?.date === today
    ? Object.entries(tasbihStats.counts).sort((a, b) => b[1] - a[1]).slice(0, 3)
    : [];

  const khatmPct = khatm ? Math.round((khatm.completed.length / 114) * 100) : 0;
  const daysLeft = khatm
    ? Math.max(0, khatm.plan - Math.floor((Date.now() - new Date(khatm.startDate).getTime()) / 86400000))
    : null;

  const totalSurahsRead = Object.values(readingHistory).reduce(
    (acc, day) => acc + new Set(day.surahs).size, 0
  );

  return (
    <div className="min-h-[calc(100vh-3.5rem)] max-w-2xl mx-auto px-4 py-6 space-y-4">
      <div className="flex items-center gap-2 mb-6">
        <BarChart2 className="w-5 h-5 text-primary" />
        <h1 className="text-xl font-bold">
          {isRTL ? "إحصائياتي" : "My Stats"}
        </h1>
      </div>

      {/* Streak */}
      <Card>
        <CardHeader className="pb-2 pt-4 px-4">
          <CardTitle className="text-base flex items-center gap-2">
            <Flame className="w-4 h-4 text-orange-500" />
            {isRTL ? "سلسلة الإنجاز" : "Activity Streak"}
          </CardTitle>
        </CardHeader>
        <CardContent className="px-4 pb-4">
          <div className="flex items-end gap-6">
            <div className="text-center">
              <p className="text-4xl font-bold text-orange-500">{streak.count}</p>
              <p className="text-xs text-muted-foreground mt-1">
                {isRTL ? "يوم متتالي" : "day streak"}
              </p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-semibold text-muted-foreground">{streak.longest}</p>
              <p className="text-xs text-muted-foreground mt-1">
                {isRTL ? "أطول سلسلة" : "longest streak"}
              </p>
            </div>
            {streak.lastDate === today && (
              <Badge variant="outline" className="text-xs border-orange-300 text-orange-600 h-6">
                {isRTL ? "نشط اليوم ✓" : "Active today ✓"}
              </Badge>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Reading today */}
      <Card>
        <CardHeader className="pb-2 pt-4 px-4">
          <CardTitle className="text-base flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-primary" />
            {isRTL ? "القراءة اليوم" : "Today's Reading"}
          </CardTitle>
        </CardHeader>
        <CardContent className="px-4 pb-4 space-y-4">
          <div className="flex gap-6">
            <div>
              <p className="text-3xl font-bold text-primary">{todaySurahs}</p>
              <p className="text-xs text-muted-foreground">{isRTL ? "سورة" : "surahs"}</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-emerald-600">{todayVerses}</p>
              <p className="text-xs text-muted-foreground">{isRTL ? "آية" : "verses"}</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-blue-600">{totalSurahsRead}</p>
              <p className="text-xs text-muted-foreground">{isRTL ? "مجموع السور" : "total surahs"}</p>
            </div>
          </div>
          <ActivityCalendar history={readingHistory} isRTL={isRTL} />
          {todaySurahs === 0 && (
            <Link href="/quran">
              <Button variant="outline" size="sm" className="gap-2 text-xs mt-2">
                <BookOpen className="w-3.5 h-3.5" />
                {isRTL ? "ابدأ القراءة الآن" : "Start Reading Now"}
              </Button>
            </Link>
          )}
        </CardContent>
      </Card>

      {/* Tasbih today */}
      <Card>
        <CardHeader className="pb-2 pt-4 px-4">
          <CardTitle className="text-base flex items-center gap-2">
            <Circle className="w-4 h-4 text-emerald-600" />
            {isRTL ? "التسبيح اليوم" : "Today's Tasbih"}
          </CardTitle>
        </CardHeader>
        <CardContent className="px-4 pb-4 space-y-3">
          {totalTasbihToday === 0 ? (
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">
                {isRTL ? "لم تُسجَّل تسبيحات اليوم بعد" : "No tasbih recorded today yet"}
              </p>
              <Link href="/tasbih">
                <Button variant="outline" size="sm" className="gap-2 text-xs">
                  <Circle className="w-3.5 h-3.5" />
                  {isRTL ? "ابدأ التسبيح" : "Start Tasbih"}
                </Button>
              </Link>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-3">
                <p className="text-3xl font-bold text-emerald-600">{totalTasbihToday.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">{isRTL ? "تسبيحة اليوم" : "tasbih today"}</p>
              </div>
              {topDhikrEntries.length > 0 && (
                <div className="space-y-1.5">
                  {topDhikrEntries.map(([key, count]) => (
                    <div key={key} className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">{key}</span>
                      <Badge variant="secondary" className="text-xs">{count}</Badge>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </CardContent>
      </Card>

      {/* Khatm progress */}
      <Card>
        <CardHeader className="pb-2 pt-4 px-4">
          <CardTitle className="text-base flex items-center gap-2">
            <BookMarked className="w-4 h-4 text-primary" />
            {isRTL ? "ختمة القرآن" : "Quran Khatm"}
          </CardTitle>
        </CardHeader>
        <CardContent className="px-4 pb-4">
          {!khatm ? (
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">
                {isRTL ? "لم تبدأ ختمة بعد" : "No active khatm plan"}
              </p>
              <Link href="/khatm">
                <Button variant="outline" size="sm" className="gap-2 text-xs">
                  <BookMarked className="w-3.5 h-3.5" />
                  {isRTL ? "ابدأ ختمة" : "Start a Khatm"}
                </Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center gap-4">
                <div className="relative w-16 h-16">
                  <svg viewBox="0 0 60 60" className="w-full h-full rotate-[-90deg]">
                    <circle cx="30" cy="30" r="24" fill="none" strokeWidth="5" className="stroke-muted/30" />
                    <circle
                      cx="30" cy="30" r="24" fill="none" strokeWidth="5"
                      strokeDasharray={`${2 * Math.PI * 24}`}
                      strokeDashoffset={`${2 * Math.PI * 24 * (1 - khatmPct / 100)}`}
                      strokeLinecap="round"
                      className="stroke-primary transition-all duration-500"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-xs font-bold">{khatmPct}%</span>
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium">
                    {khatm.completed.length} / 114 {isRTL ? "سورة" : "surahs"}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {isRTL ? `خطة ${khatm.plan} يوم` : `${khatm.plan}-day plan`}
                  </p>
                  {daysLeft !== null && (
                    <p className="text-xs text-muted-foreground">
                      {isRTL ? `${daysLeft} يوم متبقي` : `${daysLeft} days remaining`}
                    </p>
                  )}
                </div>
              </div>
              <Link href="/khatm">
                <Button variant="outline" size="sm" className="gap-2 text-xs w-full">
                  <CalendarDays className="w-3.5 h-3.5" />
                  {isRTL ? "تابع الختمة" : "Continue Khatm"}
                </Button>
              </Link>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Achievements placeholder */}
      <Card>
        <CardHeader className="pb-2 pt-4 px-4">
          <CardTitle className="text-base flex items-center gap-2">
            <Star className="w-4 h-4 text-yellow-500" />
            {isRTL ? "الإنجازات" : "Achievements"}
          </CardTitle>
        </CardHeader>
        <CardContent className="px-4 pb-4">
          <div className="flex flex-wrap gap-2">
            {streak.count >= 7 && (
              <Badge className="bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300 gap-1">
                🔥 {isRTL ? "أسبوع كامل" : "Week Streak"}
              </Badge>
            )}
            {streak.count >= 30 && (
              <Badge className="bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300 gap-1">
                🏆 {isRTL ? "شهر كامل" : "Month Streak"}
              </Badge>
            )}
            {totalTasbihToday >= 100 && (
              <Badge className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300 gap-1">
                📿 {isRTL ? "مئة تسبيحة اليوم" : "100 Tasbih Today"}
              </Badge>
            )}
            {totalSurahsRead >= 10 && (
              <Badge className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 gap-1">
                📖 {isRTL ? "قرأت ١٠ سور" : "Read 10 Surahs"}
              </Badge>
            )}
            {khatm && khatm.completed.length >= 30 && (
              <Badge className="bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300 gap-1">
                ✨ {isRTL ? "ربع الختمة" : "Quarter Khatm"}
              </Badge>
            )}
            {streak.count === 0 && totalTasbihToday === 0 && totalSurahsRead === 0 && (
              <p className="text-sm text-muted-foreground">
                {isRTL ? "ابدأ رحلتك لكسب إنجازاتك!" : "Start your journey to earn achievements!"}
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
