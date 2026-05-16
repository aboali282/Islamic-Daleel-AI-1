import { useState, useCallback, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useLanguage } from "@/components/language-context";
import { Trophy, RefreshCw, ChevronRight, Brain } from "lucide-react";
import { SURAH_META } from "@/data/surah-meta";
import type { Verse } from "@shared/schema";

/* ─── Challenge storage ─────────────────────────────────────── */
const HISTORY_KEY = "daleel-challenge-history";
const MAX_HISTORY = 200;

function loadHistory(): string[] {
  try { return JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]"); } catch { return []; }
}
function saveHistory(h: string[]) {
  localStorage.setItem(HISTORY_KEY, JSON.stringify(h.slice(-MAX_HISTORY)));
}

/* ─── Pick a random challenge ────────────────────────────────── */
function pickChallenge(): { surahNum: number; verseNum: number } {
  const history = new Set(loadHistory());
  let attempts = 0;
  while (attempts < 20) {
    // Pick a random surah weighted by verse count
    const totalVerses = SURAH_META.reduce((a, s) => a + s.verses, 0);
    let r = Math.floor(Math.random() * totalVerses);
    let surah = SURAH_META[0];
    for (const s of SURAH_META) {
      r -= s.verses;
      if (r <= 0) { surah = s; break; }
    }
    const verseNum = Math.floor(Math.random() * surah.verses) + 1;
    const key = `${surah.num}:${verseNum}`;
    if (!history.has(key)) {
      return { surahNum: surah.num, verseNum };
    }
    attempts++;
  }
  // If all recent ones are used, just pick any random
  const s = SURAH_META[Math.floor(Math.random() * SURAH_META.length)];
  return { surahNum: s.num, verseNum: Math.floor(Math.random() * s.verses) + 1 };
}

/* ─── Generate 4 options (1 correct + 3 wrong) ──────────────── */
function generateOptions(correctNum: number): number[] {
  const wrong: number[] = [];
  while (wrong.length < 3) {
    const r = Math.floor(Math.random() * 114) + 1;
    if (r !== correctNum && !wrong.includes(r)) wrong.push(r);
  }
  const all = [...wrong, correctNum];
  for (let i = all.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [all[i], all[j]] = [all[j], all[i]];
  }
  return all;
}

/* ─── Challenge state ────────────────────────────────────────── */
interface Challenge {
  surahNum: number;
  verseNum: number;
  options: number[];
}

/* ─── Score storage ──────────────────────────────────────────── */
function loadScore() {
  try {
    const raw = localStorage.getItem("daleel-challenge-score");
    if (!raw) return { correct: 0, total: 0, streak: 0, bestStreak: 0 };
    return JSON.parse(raw) as { correct: number; total: number; streak: number; bestStreak: number };
  } catch { return { correct: 0, total: 0, streak: 0, bestStreak: 0 }; }
}
function saveScore(s: ReturnType<typeof loadScore>) {
  localStorage.setItem("daleel-challenge-score", JSON.stringify(s));
}

/* ─── ChallengePage ─────────────────────────────────────────── */
export default function ChallengePage() {
  const { language } = useLanguage();
  const isRTL = language === "ar";

  const [challenge, setChallenge] = useState<Challenge>(() => {
    const { surahNum, verseNum } = pickChallenge();
    return { surahNum, verseNum, options: generateOptions(surahNum) };
  });
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(loadScore);
  const [showStreak, setShowStreak] = useState(false);

  const { data, isLoading } = useQuery<{ verses: Verse[] }>({
    queryKey: ["/api/quran/surah", challenge.surahNum],
    enabled: true,
  });

  const verse = data?.verses?.[challenge.verseNum - 1];
  const correctSurah = SURAH_META.find((s) => s.num === challenge.surahNum)!;

  const handleAnswer = (surahNum: number) => {
    if (selected !== null) return;
    setSelected(surahNum);

    const isCorrect = surahNum === challenge.surahNum;
    const history = loadHistory();
    history.push(`${challenge.surahNum}:${challenge.verseNum}`);
    saveHistory(history);

    const newScore = {
      correct: score.correct + (isCorrect ? 1 : 0),
      total: score.total + 1,
      streak: isCorrect ? score.streak + 1 : 0,
      bestStreak: isCorrect ? Math.max(score.bestStreak, score.streak + 1) : score.bestStreak,
    };
    setScore(newScore);
    saveScore(newScore);

    if (isCorrect && newScore.streak > 0 && newScore.streak % 5 === 0) {
      setShowStreak(true);
      setTimeout(() => setShowStreak(false), 2500);
    }
  };

  const nextChallenge = useCallback(() => {
    const { surahNum, verseNum } = pickChallenge();
    setChallenge({ surahNum, verseNum, options: generateOptions(surahNum) });
    setSelected(null);
  }, []);

  const resetScore = () => {
    const fresh = { correct: 0, total: 0, streak: 0, bestStreak: 0 };
    setScore(fresh);
    saveScore(fresh);
    nextChallenge();
  };

  const accuracy = score.total > 0 ? Math.round((score.correct / score.total) * 100) : 0;

  return (
    <div className="min-h-[calc(100vh-3.5rem)] max-w-2xl mx-auto px-4 py-6 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Brain className="w-5 h-5 text-primary" />
          <h1 className="text-xl font-bold">
            {isRTL ? "تحدي القرآن" : "Quran Challenge"}
          </h1>
        </div>
        <div className="flex items-center gap-2">
          {score.streak >= 3 && (
            <Badge className="bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300 gap-1">
              🔥 {score.streak}
            </Badge>
          )}
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={resetScore} title="Reset score">
            <RefreshCw className="w-3.5 h-3.5" />
          </Button>
        </div>
      </div>

      {/* Score bar */}
      <div className="flex items-center gap-3 text-sm">
        <div className="flex items-center gap-1.5">
          <Trophy className="w-4 h-4 text-yellow-500" />
          <span className="font-medium">{score.correct}/{score.total}</span>
        </div>
        <div className="flex-1 h-2 rounded-full bg-muted overflow-hidden">
          <div
            className="h-full rounded-full bg-emerald-500 transition-all duration-500"
            style={{ width: `${accuracy}%` }}
          />
        </div>
        <span className="text-muted-foreground text-xs">{accuracy}%</span>
        <span className="text-xs text-muted-foreground">
          {isRTL ? `أفضل: ${score.bestStreak}🔥` : `Best: ${score.bestStreak}🔥`}
        </span>
      </div>

      {/* Streak celebration */}
      {showStreak && (
        <div className="text-center py-2 text-orange-500 font-bold text-lg animate-bounce">
          🔥 {score.streak} {isRTL ? "إجابات صحيحة متتالية!" : "in a row!"}
        </div>
      )}

      {/* Challenge card */}
      <Card className="border-2 border-primary/20">
        <CardContent className="pt-6 space-y-4">
          <p className="text-xs text-muted-foreground text-center uppercase tracking-wide">
            {isRTL ? "من أي سورة هذه الآية؟" : "Which surah is this verse from?"}
          </p>
          {isLoading || !verse ? (
            <div className="space-y-2">
              <Skeleton className="h-16 w-full" />
              <Skeleton className="h-4 w-3/4 mx-auto" />
            </div>
          ) : (
            <div className="space-y-3">
              <p
                className="text-xl md:text-2xl leading-loose text-right text-foreground"
                style={{ fontFamily: "'Scheherazade New','Amiri',serif", lineHeight: "2.2" }}
                dir="rtl"
              >
                {verse.textUthmani || verse.text}
              </p>
              {selected !== null && verse.translation && (
                <p className="text-sm text-muted-foreground text-center border-t pt-3" dir="ltr">
                  {verse.translation}
                </p>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Options */}
      <div className="grid grid-cols-2 gap-3">
        {challenge.options.map((num) => {
          const surahInfo = SURAH_META.find((s) => s.num === num)!;
          const isCorrect = num === challenge.surahNum;
          const isSelected = selected === num;
          const revealed = selected !== null;

          let btnClass = "h-auto py-3 px-4 flex-col gap-1 border-2 transition-all duration-300 ";
          if (!revealed) {
            btnClass += "hover:border-primary/50 hover:bg-primary/5";
          } else if (isCorrect) {
            btnClass += "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300";
          } else if (isSelected && !isCorrect) {
            btnClass += "border-red-500 bg-red-50 dark:bg-red-950/30 text-red-700 dark:text-red-300";
          } else {
            btnClass += "opacity-40";
          }

          return (
            <Button
              key={num}
              variant="outline"
              className={btnClass}
              onClick={() => handleAnswer(num)}
              disabled={revealed}
              data-testid={`option-${num}`}
            >
              <span
                className="text-lg font-bold"
                style={{ fontFamily: "'Scheherazade New','Amiri',serif" }}
                dir="rtl"
              >
                {surahInfo.name}
              </span>
              <span className="text-xs text-muted-foreground">{surahInfo.nameEn}</span>
              {revealed && isCorrect && (
                <span className="text-xs">✓ {isRTL ? `آية ${challenge.verseNum}` : `Verse ${challenge.verseNum}`}</span>
              )}
            </Button>
          );
        })}
      </div>

      {/* Result + Next */}
      {selected !== null && (
        <div className="space-y-3 animate-in fade-in slide-in-from-bottom-2 duration-300">
          <div className={`text-center p-4 rounded-xl border ${
            selected === challenge.surahNum
              ? "bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800"
              : "bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-800"
          }`}>
            <p className="text-lg font-bold mb-1">
              {selected === challenge.surahNum
                ? (isRTL ? "🎉 أحسنت!" : "🎉 Correct!")
                : (isRTL ? "❌ خطأ" : "❌ Wrong")}
            </p>
            <p className="text-sm text-muted-foreground">
              {isRTL
                ? `الإجابة الصحيحة: سورة ${correctSurah.name} — آية ${challenge.verseNum}`
                : `Answer: ${correctSurah.nameEn} — Verse ${challenge.verseNum}`}
            </p>
          </div>
          <Button className="w-full gap-2" onClick={nextChallenge} data-testid="button-next-challenge">
            {isRTL ? "التحدي التالي" : "Next Challenge"}
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      )}

      {/* History info */}
      <p className="text-xs text-center text-muted-foreground pb-4">
        {isRTL
          ? `${MAX_HISTORY} تحدٍّ مختلف قبل التكرار — ${loadHistory().length} شوهد`
          : `${MAX_HISTORY} unique challenges before repeats — ${loadHistory().length} seen`}
      </p>
    </div>
  );
}
