import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/components/language-context";
import { CheckCircle2, Circle, RefreshCw, Moon } from "lucide-react";

interface NaflPrayer {
  id: string;
  nameAr: string;
  nameEn: string;
  descAr: string;
  descEn: string;
  rakaat: string;
  time: string;
  color: string;
  icon: string;
}

const NAFL_PRAYERS: NaflPrayer[] = [
  {
    id: "tahajjud",
    nameAr: "صلاة التهجد", nameEn: "Tahajjud",
    descAr: "من أفضل صلوات التطوع، تُصلى في الثلث الأخير من الليل",
    descEn: "One of the best voluntary prayers, prayed in the last third of the night",
    rakaat: "2-8+", time: "late-night", color: "indigo", icon: "🌙"
  },
  {
    id: "duha",
    nameAr: "صلاة الضحى", nameEn: "Duha",
    descAr: "تُصلى بعد شروق الشمس بربع ساعة حتى قبيل الظهر",
    descEn: "Prayed after sunrise until just before noon",
    rakaat: "2-12", time: "morning", color: "amber", icon: "☀️"
  },
  {
    id: "ishraq",
    nameAr: "صلاة الإشراق", nameEn: "Ishraq",
    descAr: "تُصلى بعد الشروق بنحو 15-20 دقيقة",
    descEn: "Prayed about 15–20 minutes after sunrise",
    rakaat: "2", time: "morning", color: "yellow", icon: "🌅"
  },
  {
    id: "awwabin",
    nameAr: "صلاة الأوابين", nameEn: "Awwabin",
    descAr: "تُصلى بعد المغرب، وهي صلاة الأوابين الرجّاعين إلى الله",
    descEn: "Prayed after Maghrib, prayer of those who frequently return to Allah",
    rakaat: "2-6", time: "evening", color: "rose", icon: "🌆"
  },
  {
    id: "witr",
    nameAr: "صلاة الوتر", nameEn: "Witr",
    descAr: "تُصلى بعد العشاء وهي خاتمة صلاة الليل",
    descEn: "Prayed after Isha, closing the night prayers",
    rakaat: "1-11", time: "night", color: "purple", icon: "🌃"
  },
  {
    id: "tarawih",
    nameAr: "صلاة التراويح", nameEn: "Tarawih",
    descAr: "صلاة الليل في رمضان — سنة مؤكدة",
    descEn: "Night prayer in Ramadan — confirmed Sunnah",
    rakaat: "8-20", time: "ramadan", color: "emerald", icon: "🌙"
  },
  {
    id: "qiyam",
    nameAr: "قيام الليل", nameEn: "Qiyam al-Layl",
    descAr: "النوافل في الليل بشكل عام",
    descEn: "General voluntary night prayers",
    rakaat: "2+", time: "night", color: "blue", icon: "⭐"
  },
  {
    id: "hajah",
    nameAr: "صلاة الحاجة", nameEn: "Salat al-Hajah",
    descAr: "تُصلى عند الحاجة لأمر من الأمور ثم يدعو الله",
    descEn: "Prayed when one has a need, then supplicates to Allah",
    rakaat: "2", time: "anytime", color: "teal", icon: "🤲"
  },
  {
    id: "istikharah",
    nameAr: "صلاة الاستخارة", nameEn: "Salat al-Istikharah",
    descAr: "تُصلى عند التردد في أمر ثم يقرأ دعاء الاستخارة",
    descEn: "Prayed when hesitant about a matter, then recites the Istikharah dua",
    rakaat: "2", time: "anytime", color: "green", icon: "🔮"
  },
];

const STORAGE_KEY = "daleel-nafl-log";
const today = () => new Date().toISOString().slice(0, 10);

function loadLog(): Record<string, string[]> {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"); } catch { return {}; }
}
function saveLog(log: Record<string, string[]>) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(log));
}

const COLOR_MAP: Record<string, { bg: string; ring: string; text: string }> = {
  indigo:  { bg: "bg-indigo-50 dark:bg-indigo-950/30",  ring: "ring-indigo-400",  text: "text-indigo-600 dark:text-indigo-400"  },
  amber:   { bg: "bg-amber-50 dark:bg-amber-950/30",    ring: "ring-amber-400",   text: "text-amber-600 dark:text-amber-400"    },
  yellow:  { bg: "bg-yellow-50 dark:bg-yellow-950/30",  ring: "ring-yellow-400",  text: "text-yellow-600 dark:text-yellow-400"  },
  rose:    { bg: "bg-rose-50 dark:bg-rose-950/30",      ring: "ring-rose-400",    text: "text-rose-600 dark:text-rose-400"      },
  purple:  { bg: "bg-purple-50 dark:bg-purple-950/30",  ring: "ring-purple-400",  text: "text-purple-600 dark:text-purple-400"  },
  emerald: { bg: "bg-emerald-50 dark:bg-emerald-950/30",ring: "ring-emerald-400", text: "text-emerald-600 dark:text-emerald-400"},
  blue:    { bg: "bg-blue-50 dark:bg-blue-950/30",      ring: "ring-blue-400",    text: "text-blue-600 dark:text-blue-400"      },
  teal:    { bg: "bg-teal-50 dark:bg-teal-950/30",      ring: "ring-teal-400",    text: "text-teal-600 dark:text-teal-400"      },
  green:   { bg: "bg-green-50 dark:bg-green-950/30",    ring: "ring-green-400",   text: "text-green-600 dark:text-green-400"    },
};

export default function NaflPage() {
  const { language } = useLanguage();
  const isRTL = language === "ar";

  const [log, setLog] = useState<Record<string, string[]>>(loadLog);

  const todayDone = log[today()] || [];
  const doneCount = todayDone.length;

  const togglePrayer = (id: string) => {
    const t = today();
    const current = log[t] || [];
    const updated = current.includes(id)
      ? current.filter((x) => x !== id)
      : [...current, id];
    const newLog = { ...log, [t]: updated };
    setLog(newLog);
    saveLog(newLog);
    if ("vibrate" in navigator) navigator.vibrate(10);
  };

  const resetToday = () => {
    const t = today();
    const newLog = { ...log, [t]: [] };
    setLog(newLog);
    saveLog(newLog);
  };

  const weeklyStats = (() => {
    const stats: Record<string, number> = {};
    for (let i = 6; i >= 0; i--) {
      const d = new Date(Date.now() - i * 86400000).toISOString().slice(0, 10);
      stats[d] = (log[d] || []).length;
    }
    return stats;
  })();

  return (
    <div className="min-h-[calc(100vh-3.5rem)] max-w-2xl mx-auto px-4 py-6 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Moon className="w-5 h-5 text-primary" />
          <div>
            <h1 className="text-xl font-bold">{isRTL ? "تتبع النوافل" : "Nafl Tracker"}</h1>
            <p className="text-xs text-muted-foreground">
              {isRTL ? `اليوم: ${doneCount} من ${NAFL_PRAYERS.length}` : `Today: ${doneCount} of ${NAFL_PRAYERS.length}`}
            </p>
          </div>
        </div>
        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={resetToday} title="Reset today">
          <RefreshCw className="w-3.5 h-3.5" />
        </Button>
      </div>

      {/* Weekly mini calendar */}
      <Card>
        <CardHeader className="py-3 px-4">
          <CardTitle className="text-sm flex items-center justify-between">
            <span>{isRTL ? "هذا الأسبوع" : "This Week"}</span>
            <span className="text-xs font-normal text-muted-foreground">
              {isRTL ? "الصلوات المنجزة" : "prayers done"}
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent className="px-4 pb-4">
          <div className="flex gap-2 justify-between">
            {Object.entries(weeklyStats).map(([date, count]) => {
              const d = new Date(date);
              const dayName = d.toLocaleDateString(language === "ar" ? "ar-SA" : "en-US", { weekday: "short" });
              const isToday = date === today();
              return (
                <div key={date} className="flex flex-col items-center gap-1">
                  <span className="text-xs text-muted-foreground">{dayName}</span>
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center text-sm font-bold transition-colors ${
                    isToday ? "ring-2 ring-primary ring-offset-1" : ""
                  } ${count > 0 ? "bg-primary/15 text-primary" : "bg-muted/30 text-muted-foreground"}`}>
                    {count}
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Prayer list */}
      <div className="space-y-2">
        {NAFL_PRAYERS.map((prayer) => {
          const done = todayDone.includes(prayer.id);
          const colors = COLOR_MAP[prayer.color] || COLOR_MAP.blue;
          return (
            <button
              key={prayer.id}
              onClick={() => togglePrayer(prayer.id)}
              className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 text-left transition-all duration-200 active:scale-[0.98] ${
                done
                  ? `${colors.bg} border-transparent ring-2 ${colors.ring} ring-offset-1`
                  : "bg-card border-border hover:border-primary/30 hover:bg-accent/30"
              }`}
              data-testid={`nafl-${prayer.id}`}
            >
              <span className="text-2xl">{prayer.icon}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-sm">
                    {isRTL ? prayer.nameAr : prayer.nameEn}
                  </span>
                  <Badge variant="outline" className="text-xs px-1.5 py-0">
                    {prayer.rakaat} {isRTL ? "ركعة" : "rak'ah"}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                  {isRTL ? prayer.descAr : prayer.descEn}
                </p>
              </div>
              <div className={`shrink-0 transition-colors ${done ? colors.text : "text-muted-foreground/30"}`}>
                {done
                  ? <CheckCircle2 className="w-6 h-6" />
                  : <Circle className="w-6 h-6" />}
              </div>
            </button>
          );
        })}
      </div>

      {doneCount > 0 && (
        <div className="text-center py-2">
          <p className="text-sm text-muted-foreground">
            {isRTL
              ? `ما شاء الله! أديت ${doneCount} صلاة نافلة اليوم 🤍`
              : `MashaAllah! You've prayed ${doneCount} voluntary prayers today 🤍`}
          </p>
        </div>
      )}
    </div>
  );
}
