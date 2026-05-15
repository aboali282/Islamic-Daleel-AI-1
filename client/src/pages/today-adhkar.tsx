import { useState, useCallback } from "react";
import { categories } from "@/pages/adhkar";
import { toHijri } from "@/lib/hijri";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/components/language-context";
import { Sun, Moon, CheckCircle2, Circle } from "lucide-react";

const TODAY = new Date().toISOString().slice(0, 10);
const STORAGE_KEY = `daleel-today-done-${TODAY}`;

function loadDone(): Set<number> {
  try {
    const s = localStorage.getItem(STORAGE_KEY);
    return s ? new Set(JSON.parse(s)) : new Set();
  } catch {
    return new Set();
  }
}

function saveDone(done: Set<number>) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...done]));
}

export default function TodayAdhkarPage() {
  const { language } = useLanguage();
  const isRTL = language === "ar";
  const [done, setDone] = useState<Set<number>>(loadDone);

  const morning = categories.find((c) => c.key === "morning")!;
  const evening = categories.find((c) => c.key === "evening")!;
  const total = morning.adhkar.length + evening.adhkar.length;
  const completed = done.size;
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0;

  const toggle = useCallback((id: number) => {
    setDone((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      saveDone(next);
      const today = new Date().toISOString().slice(0, 10);
      try {
        const dates: string[] = JSON.parse(localStorage.getItem("daleel-streak-dates") || "[]");
        if (!dates.includes(today)) {
          const updated = [...dates, today].sort().slice(-365);
          localStorage.setItem("daleel-streak-dates", JSON.stringify(updated));
        }
      } catch {}
      return next;
    });
  }, []);

  const hijri = toHijri();
  const dateStr = new Date().toLocaleDateString(isRTL ? "ar-SA" : "en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const Section = ({
    label,
    icon,
    adhkarList,
  }: {
    label: string;
    icon: React.ReactNode;
    adhkarList: typeof morning.adhkar;
  }) => (
    <section>
      <div className="flex items-center gap-2 mb-3">
        {icon}
        <h2 className="font-semibold">{label}</h2>
        <Badge variant="secondary" className="text-xs">
          {adhkarList.filter((d) => done.has(d.id)).length}/{adhkarList.length}
        </Badge>
      </div>
      <div className="space-y-2">
        {adhkarList.map((dhikr) => (
          <button
            key={dhikr.id}
            onClick={() => toggle(dhikr.id)}
            className={`w-full text-left rounded-lg border p-3 transition-all duration-200 ${
              done.has(dhikr.id)
                ? "opacity-50 bg-muted/30 border-muted"
                : "bg-card border-border hover:shadow-sm hover:border-primary/30"
            }`}
            data-testid={`today-dhikr-${dhikr.id}`}
          >
            <div className="flex items-start gap-3">
              <div className="mt-0.5 shrink-0">
                {done.has(dhikr.id) ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                ) : (
                  <Circle className="w-5 h-5 text-muted-foreground/30" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p
                  className="text-base leading-relaxed text-right"
                  style={{ fontFamily: "'Scheherazade New', serif" }}
                  dir="rtl"
                >
                  {dhikr.arabic.length > 130 ? dhikr.arabic.slice(0, 130) + "…" : dhikr.arabic}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {isRTL ? dhikr.source_ar : dhikr.source_en}
                  {" · "}
                  {isRTL ? `${dhikr.count}×` : `×${dhikr.count}`}
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );

  return (
    <div className="flex flex-col h-[calc(100vh-3.5rem)]">
      <div className="border-b bg-background px-4 py-4">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center justify-between gap-3 mb-2">
            <div>
              <h1 className="text-xl font-semibold">
                {isRTL ? "ورد اليوم" : "Today's Adhkar"}
              </h1>
              <p className="text-sm text-muted-foreground">{dateStr}</p>
              <p className="text-xs text-muted-foreground/60">
                {isRTL ? hijri.formatted.ar : hijri.formatted.en}
              </p>
            </div>
            <Badge
              variant={completed === total ? "default" : "secondary"}
              className="text-sm px-3 py-1 shrink-0"
            >
              {completed}/{total}
            </Badge>
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-emerald-500 rounded-full transition-all duration-500"
              style={{ width: `${pct}%` }}
            />
          </div>
          {completed === total && total > 0 ? (
            <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-1.5 font-medium">
              {isRTL ? "ما شاء الله! أتممت ورد اليوم 🎉" : "MashaAllah! You completed today's adhkar 🎉"}
            </p>
          ) : (
            <p className="text-xs text-muted-foreground mt-1.5">
              {isRTL ? `${pct}% مكتمل` : `${pct}% complete`}
            </p>
          )}
        </div>
      </div>

      <ScrollArea className="flex-1">
        <div className="max-w-3xl mx-auto px-4 py-4 space-y-6">
          <Section
            label={isRTL ? "أذكار الصباح" : "Morning Adhkar"}
            icon={<Sun className="w-5 h-5 text-amber-500" />}
            adhkarList={morning.adhkar}
          />
          <Section
            label={isRTL ? "أذكار المساء" : "Evening Adhkar"}
            icon={<Moon className="w-5 h-5 text-blue-400" />}
            adhkarList={evening.adhkar}
          />
        </div>
      </ScrollArea>
    </div>
  );
}
