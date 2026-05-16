import { useState, useEffect, useCallback, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link, useParams, useLocation as useWouterLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useLanguage } from "@/components/language-context";
import { useFavorites } from "@/components/favorites-context";
import { useToast } from "@/hooks/use-toast";
import {
  ChevronLeft, ChevronRight, BookOpen, Star, StarOff,
  Share2, Copy, Maximize2, X, Loader2, Moon, Sun,
  Settings2, Bookmark, BookmarkCheck, Mic, MicOff,
  MessageCircle, Eye, EyeOff, Trash2,
} from "lucide-react";
import type { Surah, Verse } from "@shared/schema";
import { QuranAudioPlayer } from "@/components/quran-audio-player";

/* ─── Constants ─────────────────────────────────────────────── */
const FONT_SIZES = [16, 20, 24, 28, 34];
const FONT_SIZE_KEY = "daleel-surah-fontsize";
const NIGHT_MODE_KEY = "daleel-surah-night";
const TRANSLATION_KEY = "daleel-surah-translation";
const BOOKMARKS_KEY = "daleel-verse-bookmarks";
const READING_HISTORY_KEY = "daleel-reading-history";
const STREAK_KEY = "daleel-streak";

const TRANSLATIONS = [
  { key: "default",          label: "Saheeh International" },
  { key: "en.yusufali",      label: "Yusuf Ali" },
  { key: "en.pickthall",     label: "Pickthall" },
  { key: "en.asad",          label: "Muhammad Asad" },
  { key: "fr.hamidullah",    label: "Hamidullah (FR)" },
];

/* ─── Bookmark helpers ──────────────────────────────────────── */
interface VerseBookmark {
  id: string;
  surahNumber: number;
  verseNumber: number;
  surahName: string;
  surahNameEn: string;
  arabicText: string;
  createdAt: string;
}

function loadBookmarks(): VerseBookmark[] {
  try { return JSON.parse(localStorage.getItem(BOOKMARKS_KEY) || "[]"); } catch { return []; }
}
function saveBookmarks(bm: VerseBookmark[]) {
  localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bm));
}

/* ─── Streak / reading-history helpers ─────────────────────── */
function updateStreakAndHistory(surahNumber: number, verseCount: number) {
  try {
    const today = new Date().toISOString().slice(0, 10);
    const raw = localStorage.getItem(READING_HISTORY_KEY) || "{}";
    const history: Record<string, { surahs: number[]; versesRead: number }> = JSON.parse(raw);
    if (!history[today]) history[today] = { surahs: [], versesRead: 0 };
    if (!history[today].surahs.includes(surahNumber)) {
      history[today].surahs.push(surahNumber);
      history[today].versesRead += verseCount;
    }
    localStorage.setItem(READING_HISTORY_KEY, JSON.stringify(history));

    const streakRaw = localStorage.getItem(STREAK_KEY);
    const streak: { lastDate: string; count: number; longest: number } = streakRaw
      ? JSON.parse(streakRaw)
      : { lastDate: "", count: 0, longest: 0 };
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    if (streak.lastDate === today) { /* already counted */ }
    else if (streak.lastDate === yesterday) {
      streak.count += 1;
      streak.longest = Math.max(streak.longest, streak.count);
      streak.lastDate = today;
    } else {
      streak.count = 1;
      streak.lastDate = today;
      if (!streak.longest) streak.longest = 1;
    }
    localStorage.setItem(STREAK_KEY, JSON.stringify(streak));
  } catch { /* silent */ }
}

/* ─── Tafsir fetch ──────────────────────────────────────────── */
async function fetchVerseExtra(surah: number, ayah: number) {
  const r = await fetch(`https://api.alquran.cloud/v1/ayah/${surah}:${ayah}/editions/en.sahih,en.asad`);
  if (!r.ok) throw new Error("fetch failed");
  const json = await r.json();
  return json.data as { text: string; edition: { englishName: string } }[];
}

/* ─── MemoWord ───────────────────────────────────────────────── */
function MemoWord({ word, revealed, onReveal }: { word: string; revealed: boolean; onReveal: () => void }) {
  return (
    <span
      onClick={onReveal}
      className={`inline-block cursor-pointer select-none transition-all duration-300 mx-0.5 ${
        revealed ? "" : "blur-[4px] opacity-30 bg-muted/50 rounded px-0.5"
      }`}
    >
      {word}
    </span>
  );
}

/* ─── AyahSpan ───────────────────────────────────────────────── */
function AyahSpan({
  verse, surahNumber, isLast, onSelect, favorited, memoMode, revealedWords, onRevealWord, fontSize,
}: {
  verse: Verse;
  surahNumber: number;
  isLast: boolean;
  onSelect: (v: Verse) => void;
  favorited: boolean;
  memoMode: boolean;
  revealedWords: Set<string>;
  onRevealWord: (key: string) => void;
  fontSize: number;
}) {
  const arabicText = verse.textUthmani || verse.text;
  const words = arabicText.split(" ");

  const numberBadge = (
    <span
      onClick={() => onSelect(verse)}
      className={`inline-flex items-center justify-center w-6 h-6 mx-1 text-xs rounded-full align-middle cursor-pointer transition-colors ${
        favorited ? "bg-yellow-500/20 text-yellow-600" : "bg-primary/10 text-primary hover:bg-primary/20"
      }`}
    >
      {verse.numberInSurah.toLocaleString("ar-EG")}
    </span>
  );

  if (memoMode) {
    return (
      <span style={{ fontSize }}>
        {words.map((w, i) => {
          const key = `${surahNumber}:${verse.numberInSurah}:${i}`;
          return (
            <MemoWord
              key={key}
              word={w}
              revealed={revealedWords.has(key)}
              onReveal={() => onRevealWord(key)}
            />
          );
        })}
        {numberBadge}
        {!isLast && " "}
      </span>
    );
  }

  return (
    <span
      className="group inline cursor-pointer hover:text-primary/80 transition-colors"
      onClick={() => onSelect(verse)}
      data-testid={`verse-${verse.numberInSurah}`}
      style={{ fontSize }}
    >
      {arabicText}
      {numberBadge}
      {!isLast && " "}
    </span>
  );
}

/* ─── BookmarksSheet ─────────────────────────────────────────── */
function BookmarksSheet({
  open, onClose, isRTL,
}: { open: boolean; onClose: () => void; isRTL: boolean }) {
  const [bookmarks, setBookmarks] = useState<VerseBookmark[]>(loadBookmarks);
  const { toast } = useToast();
  const [, navigate] = useWouterLocation();

  useEffect(() => { if (open) setBookmarks(loadBookmarks()); }, [open]);

  const removeBookmark = (id: string) => {
    const updated = bookmarks.filter((b) => b.id !== id);
    setBookmarks(updated);
    saveBookmarks(updated);
    toast({ description: isRTL ? "تم حذف الإشارة" : "Bookmark removed" });
  };

  return (
    <Sheet open={open} onOpenChange={(o) => !o && onClose()}>
      <SheetContent side="bottom" className="max-h-[70vh] p-0">
        <SheetHeader className="px-4 pt-4 pb-2 border-b">
          <SheetTitle className="flex items-center gap-2">
            <BookmarkCheck className="w-4 h-4 text-primary" />
            {isRTL ? "الإشارات المرجعية" : "Bookmarks"}
          </SheetTitle>
        </SheetHeader>
        <ScrollArea className="h-[calc(70vh-60px)]">
          {bookmarks.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-muted-foreground gap-2">
              <Bookmark className="w-8 h-8 opacity-30" />
              <p className="text-sm">{isRTL ? "لا توجد إشارات مرجعية بعد" : "No bookmarks yet"}</p>
              <p className="text-xs">{isRTL ? "اضغط على آية لإضافة إشارة" : "Tap a verse to add a bookmark"}</p>
            </div>
          ) : (
            <div className="p-3 space-y-2">
              {bookmarks.map((bm) => (
                <div key={bm.id} className="flex items-start gap-2 p-3 rounded-lg border bg-muted/20 hover:bg-muted/40 transition-colors">
                  <div
                    className="flex-1 cursor-pointer"
                    onClick={() => { onClose(); navigate(`/quran/${bm.surahNumber}`); }}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant="outline" className="text-xs">{bm.surahName} {bm.verseNumber}</Badge>
                      <span className="text-xs text-muted-foreground">{bm.surahNameEn}</span>
                    </div>
                    <p
                      className="text-sm text-right leading-relaxed line-clamp-2"
                      style={{ fontFamily: "'Scheherazade New','Amiri',serif" }}
                      dir="rtl"
                    >
                      {bm.arabicText}
                    </p>
                  </div>
                  <Button variant="ghost" size="icon" className="h-7 w-7 shrink-0 text-destructive hover:text-destructive" onClick={() => removeBookmark(bm.id)}>
                    <Trash2 className="w-3.5 h-3.5" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}

/* ─── RecitationChecker ─────────────────────────────────────── */
type RecState = "idle" | "recording" | "analyzing" | "done" | "error";

function RecitationChecker({ verse, surah, isRTL }: { verse: Verse; surah: Surah | undefined; isRTL: boolean }) {
  const [recState, setRecState] = useState<RecState>("idle");
  const [result, setResult] = useState<{ transcription: string; score: number; feedback: string } | null>(null);
  const mediaRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const { toast } = useToast();

  const startRec = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      chunksRef.current = [];
      const mr = new MediaRecorder(stream, { mimeType: MediaRecorder.isTypeSupported("audio/webm") ? "audio/webm" : "audio/ogg" });
      mr.ondataavailable = (e) => { if (e.data.size > 0) chunksRef.current.push(e.data); };
      mr.onstop = () => { stream.getTracks().forEach((t) => t.stop()); };
      mr.start();
      mediaRef.current = mr;
      setRecState("recording");
    } catch {
      toast({ description: isRTL ? "تعذر الوصول للمايكروفون" : "Microphone access denied", variant: "destructive" });
    }
  };

  const stopRec = async () => {
    if (!mediaRef.current) return;
    setRecState("analyzing");
    mediaRef.current.stop();
    await new Promise((r) => setTimeout(r, 300));

    try {
      const blob = new Blob(chunksRef.current, { type: chunksRef.current[0]?.type || "audio/webm" });
      const base64 = await new Promise<string>((res) => {
        const reader = new FileReader();
        reader.onload = () => res((reader.result as string).split(",")[1]);
        reader.readAsDataURL(blob);
      });

      const response = await fetch("/api/quran/check-recitation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          audio: base64,
          mimeType: blob.type,
          verseText: verse.textUthmani || verse.text,
          surahAyah: `${surah?.number ?? 0}:${verse.numberInSurah}`,
        }),
      });
      if (!response.ok) throw new Error("server error");
      const data = await response.json();
      setResult(data);
      setRecState("done");
    } catch {
      setRecState("error");
    }
  };

  const reset = () => { setRecState("idle"); setResult(null); };

  if (recState === "idle") {
    return (
      <Button variant="outline" size="sm" className="gap-2 w-full" onClick={startRec} data-testid="button-start-recitation">
        <Mic className="w-4 h-4 text-red-500" />
        {isRTL ? "تحقق من تلاوتك" : "Check My Recitation"}
      </Button>
    );
  }
  if (recState === "recording") {
    return (
      <Button variant="destructive" size="sm" className="gap-2 w-full animate-pulse" onClick={stopRec} data-testid="button-stop-recitation">
        <MicOff className="w-4 h-4" />
        {isRTL ? "إيقاف التسجيل" : "Stop Recording"}
      </Button>
    );
  }
  if (recState === "analyzing") {
    return (
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Loader2 className="w-4 h-4 animate-spin" />
        {isRTL ? "جاري التحليل..." : "Analyzing recitation..."}
      </div>
    );
  }
  if (recState === "done" && result) {
    const pct = result.score;
    const color = pct >= 80 ? "text-emerald-600" : pct >= 50 ? "text-amber-600" : "text-red-500";
    return (
      <div className="space-y-2 border rounded-lg p-3 bg-muted/20">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium">{isRTL ? "نتيجة التلاوة" : "Recitation Score"}</span>
          <span className={`text-lg font-bold ${color}`}>{pct}%</span>
        </div>
        <p className="text-xs text-muted-foreground">{result.feedback}</p>
        {result.transcription && (
          <p className="text-xs border-t pt-2 font-arabic" dir="rtl">{result.transcription}</p>
        )}
        <Button variant="ghost" size="sm" className="w-full text-xs" onClick={reset}>
          {isRTL ? "تجربة مرة أخرى" : "Try Again"}
        </Button>
      </div>
    );
  }
  return (
    <div className="text-sm text-red-500 flex items-center gap-2">
      <span>{isRTL ? "حدث خطأ" : "Error occurred"}</span>
      <Button variant="ghost" size="sm" onClick={reset}>{isRTL ? "إعادة" : "Retry"}</Button>
    </div>
  );
}

/* ─── VerseActionSheet ───────────────────────────────────────── */
function VerseActionSheet({
  verse, surah, open, onClose, onBookmarkAdded,
}: {
  verse: Verse | null;
  surah: Surah | undefined;
  open: boolean;
  onClose: () => void;
  onBookmarkAdded: () => void;
}) {
  const { language } = useLanguage();
  const isRTL = language === "ar";
  const { addFavorite, removeFavorite, isFavorite, getFavoriteId } = useFavorites();
  const { toast } = useToast();
  const [, navigate] = useWouterLocation();

  const reference = verse ? `${surah?.number ?? 0}:${verse.numberInSurah}` : "";
  const favorited = verse ? isFavorite("quran", reference) : false;
  const [bookmarked, setBookmarked] = useState(false);

  useEffect(() => {
    if (verse && surah) {
      const bms = loadBookmarks();
      setBookmarked(bms.some((b) => b.surahNumber === surah.number && b.verseNumber === verse.numberInSurah));
    }
  }, [verse, surah, open]);

  const { data: extra, isLoading: extraLoading } = useQuery({
    queryKey: ["verse-extra", surah?.number, verse?.numberInSurah],
    queryFn: () => fetchVerseExtra(surah!.number, verse!.numberInSurah),
    enabled: open && !!verse && !!surah,
    staleTime: Infinity,
  });

  const handleFavorite = () => {
    if (!verse || !surah) return;
    if (favorited) {
      const id = getFavoriteId("quran", reference);
      if (id) removeFavorite(id);
    } else {
      addFavorite({
        type: "quran",
        reference,
        textArabic: verse.textUthmani || verse.text,
        textEnglish: verse.translation || `${surah.englishName} ${reference}`,
      });
    }
  };

  const handleBookmark = () => {
    if (!verse || !surah) return;
    const bms = loadBookmarks();
    const existing = bms.findIndex((b) => b.surahNumber === surah.number && b.verseNumber === verse.numberInSurah);
    if (existing >= 0) {
      bms.splice(existing, 1);
      saveBookmarks(bms);
      setBookmarked(false);
      toast({ description: isRTL ? "تم حذف الإشارة" : "Bookmark removed" });
    } else {
      bms.unshift({
        id: `${surah.number}-${verse.numberInSurah}-${Date.now()}`,
        surahNumber: surah.number,
        verseNumber: verse.numberInSurah,
        surahName: surah.name,
        surahNameEn: surah.englishName,
        arabicText: verse.textUthmani || verse.text,
        createdAt: new Date().toISOString(),
      });
      saveBookmarks(bms);
      setBookmarked(true);
      toast({ description: isRTL ? "تمت إضافة الإشارة" : "Bookmark added" });
      onBookmarkAdded();
    }
  };

  const handleShare = async () => {
    if (!verse || !surah) return;
    const text = `${verse.textUthmani || verse.text}\n\n${verse.translation || ""}\n\n— ${surah.name} ${reference}`;
    if (navigator.share) {
      await navigator.share({ title: `${surah.name} ${reference}`, text });
    } else {
      await navigator.clipboard.writeText(text);
      toast({ description: isRTL ? "تم نسخ الآية" : "Verse copied to clipboard" });
    }
  };

  const handleCopy = async () => {
    if (!verse) return;
    await navigator.clipboard.writeText(verse.textUthmani || verse.text);
    toast({ description: isRTL ? "تم نسخ النص العربي" : "Arabic text copied" });
  };

  const handleAskDaleel = () => {
    if (!verse || !surah) return;
    sessionStorage.setItem("daleel-ask-verse", JSON.stringify({
      ref: reference,
      surahName: surah.englishName,
      arabic: verse.textUthmani || verse.text,
      translation: verse.translation || "",
    }));
    onClose();
    navigate("/");
  };

  if (!verse) return null;

  const asad = extra?.find((e) => e.edition.englishName === "Muhammad Asad");
  const sahih = extra?.find((e) => e.edition.englishName === "Saheeh International");

  return (
    <Sheet open={open} onOpenChange={(o) => !o && onClose()}>
      <SheetContent side="bottom" className="max-h-[88vh] p-0">
        <SheetHeader className="px-4 pt-4 pb-2 border-b">
          <SheetTitle className="flex items-center justify-between gap-2">
            <span className="text-sm text-muted-foreground">
              {surah?.name} — {isRTL ? "آية" : "Verse"} {verse.numberInSurah}
            </span>
            <div className="flex gap-1">
              <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleBookmark} data-testid="button-verse-bookmark" title={bookmarked ? "Remove bookmark" : "Add bookmark"}>
                {bookmarked
                  ? <BookmarkCheck className="w-4 h-4 text-primary fill-primary" />
                  : <Bookmark className="w-4 h-4" />}
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleFavorite} data-testid="button-verse-fav">
                {favorited
                  ? <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                  : <StarOff className="w-4 h-4" />}
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleShare} data-testid="button-verse-share">
                <Share2 className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleCopy} data-testid="button-verse-copy">
                <Copy className="w-4 h-4" />
              </Button>
            </div>
          </SheetTitle>
        </SheetHeader>

        <ScrollArea className="h-[calc(88vh-70px)]">
          <div className="px-4 py-4 space-y-4">
            <p
              className="text-2xl leading-loose text-right text-foreground"
              style={{ fontFamily: "'Scheherazade New','Amiri',serif", lineHeight: "2.2" }}
              dir="rtl"
            >
              {verse.textUthmani || verse.text}
            </p>

            {verse.translation && (
              <p className="text-sm text-muted-foreground leading-relaxed border-t pt-3" dir="ltr">
                {verse.translation}
              </p>
            )}

            <div className="border-t pt-3 space-y-3">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium">{isRTL ? "ترجمات" : "Translations"}</span>
              </div>
              {extraLoading && (
                <div className="flex items-center gap-2 text-muted-foreground text-sm">
                  <Loader2 className="w-3 h-3 animate-spin" />
                  {isRTL ? "جاري التحميل..." : "Loading..."}
                </div>
              )}
              {sahih && (
                <div className="space-y-1">
                  <Badge variant="outline" className="text-xs">Saheeh International</Badge>
                  <p className="text-sm leading-relaxed" dir="ltr">{sahih.text}</p>
                </div>
              )}
              {asad && (
                <div className="space-y-1">
                  <Badge variant="outline" className="text-xs">Muhammad Asad</Badge>
                  <p className="text-sm leading-relaxed" dir="ltr">{asad.text}</p>
                </div>
              )}
            </div>

            <div className="border-t pt-3">
              <RecitationChecker verse={verse} surah={surah} isRTL={isRTL} />
            </div>

            <div className="border-t pt-3">
              <Button
                variant="outline"
                size="sm"
                className="gap-2 w-full"
                onClick={handleAskDaleel}
                data-testid="button-ask-daleel"
              >
                <MessageCircle className="w-4 h-4 text-primary" />
                {isRTL ? "اسأل دليل عن هذه الآية" : "Ask Daleel about this verse"}
              </Button>
            </div>
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}

/* ─── ReadingSettings popover ────────────────────────────────── */
function ReadingSettingsPopover({
  fontSizeIdx, setFontSizeIdx,
  nightMode, setNightMode,
  memoMode, setMemoMode,
  selectedTranslation, setSelectedTranslation,
  isRTL,
}: {
  fontSizeIdx: number; setFontSizeIdx: (n: number) => void;
  nightMode: boolean; setNightMode: (v: boolean) => void;
  memoMode: boolean; setMemoMode: (v: boolean) => void;
  selectedTranslation: string; setSelectedTranslation: (v: string) => void;
  isRTL: boolean;
}) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="w-8 h-8" data-testid="button-reading-settings">
          <Settings2 className="w-4 h-4" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-64 p-3 space-y-3" align="end">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
          {isRTL ? "إعدادات القراءة" : "Reading Settings"}
        </p>

        <div className="flex items-center justify-between">
          <span className="text-sm">{isRTL ? "حجم الخط" : "Font Size"}</span>
          <div className="flex items-center gap-1.5">
            <Button
              size="icon" variant="outline" className="h-7 w-7"
              onClick={() => setFontSizeIdx(Math.max(0, fontSizeIdx - 1))}
              disabled={fontSizeIdx === 0}
              data-testid="button-font-decrease"
            >
              <span className="text-xs font-bold">A-</span>
            </Button>
            <span className="text-xs w-8 text-center text-muted-foreground">{FONT_SIZES[fontSizeIdx]}px</span>
            <Button
              size="icon" variant="outline" className="h-7 w-7"
              onClick={() => setFontSizeIdx(Math.min(FONT_SIZES.length - 1, fontSizeIdx + 1))}
              disabled={fontSizeIdx === FONT_SIZES.length - 1}
              data-testid="button-font-increase"
            >
              <span className="text-xs font-bold">A+</span>
            </Button>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm">{isRTL ? "وضع القراءة الليلية" : "Night Reading"}</span>
          <Button
            size="sm" variant={nightMode ? "default" : "outline"} className="h-7 gap-1.5 text-xs"
            onClick={() => setNightMode(!nightMode)}
            data-testid="button-night-mode"
          >
            {nightMode ? <Moon className="w-3 h-3" /> : <Sun className="w-3 h-3" />}
            {nightMode ? (isRTL ? "تشغيل" : "On") : (isRTL ? "إيقاف" : "Off")}
          </Button>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm">{isRTL ? "وضع الحفظ" : "Memorization"}</span>
          <Button
            size="sm" variant={memoMode ? "default" : "outline"} className="h-7 gap-1.5 text-xs"
            onClick={() => setMemoMode(!memoMode)}
            data-testid="button-memo-mode"
          >
            {memoMode ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
            {memoMode ? (isRTL ? "تشغيل" : "On") : (isRTL ? "إيقاف" : "Off")}
          </Button>
        </div>

        <div className="space-y-1.5">
          <span className="text-sm">{isRTL ? "الترجمة" : "Translation"}</span>
          <Select value={selectedTranslation} onValueChange={setSelectedTranslation}>
            <SelectTrigger className="h-8 text-xs" data-testid="select-translation">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {TRANSLATIONS.map((tr) => (
                <SelectItem key={tr.key} value={tr.key}>{tr.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </PopoverContent>
    </Popover>
  );
}

/* ─── SurahPage ──────────────────────────────────────────────── */
export default function SurahPage() {
  const { t, isRTL, language } = useLanguage();
  const params = useParams<{ surahNumber: string }>();
  const surahNumber = parseInt(params.surahNumber || "1");
  const { isFavorite } = useFavorites();

  const [showTranslation, setShowTranslation] = useState(true);
  const [selectedVerse, setSelectedVerse] = useState<Verse | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [mosqueMode, setMosqueMode] = useState(false);
  const [showBookmarksSheet, setShowBookmarksSheet] = useState(false);

  const [fontSizeIdx, setFontSizeIdxRaw] = useState<number>(() => {
    const v = parseInt(localStorage.getItem(FONT_SIZE_KEY) || "1");
    return isNaN(v) ? 1 : Math.max(0, Math.min(FONT_SIZES.length - 1, v));
  });
  const setFontSizeIdx = (n: number) => {
    setFontSizeIdxRaw(n);
    localStorage.setItem(FONT_SIZE_KEY, String(n));
  };

  const [nightMode, setNightModeRaw] = useState<boolean>(() => localStorage.getItem(NIGHT_MODE_KEY) === "true");
  const setNightMode = (v: boolean) => {
    setNightModeRaw(v);
    localStorage.setItem(NIGHT_MODE_KEY, String(v));
  };

  const [memoMode, setMemoMode] = useState(false);
  const [revealedWords, setRevealedWords] = useState<Set<string>>(new Set());

  const [selectedTranslation, setSelectedTranslationRaw] = useState<string>(
    () => localStorage.getItem(TRANSLATION_KEY) || "default"
  );
  const setSelectedTranslation = (v: string) => {
    setSelectedTranslationRaw(v);
    localStorage.setItem(TRANSLATION_KEY, v);
  };

  const { data, isLoading } = useQuery<{ verses: Verse[]; surah: Surah }>({
    queryKey: ["/api/quran/surah", surahNumber],
    enabled: surahNumber >= 1 && surahNumber <= 114,
  });

  const { data: altTranslationData } = useQuery<{ numberInSurah: number; text: string }[]>({
    queryKey: ["alt-translation", surahNumber, selectedTranslation],
    queryFn: async () => {
      const r = await fetch(`https://api.alquran.cloud/v1/surah/${surahNumber}/${selectedTranslation}`);
      const j = await r.json();
      return j.data.ayahs;
    },
    enabled: selectedTranslation !== "default",
    staleTime: Infinity,
  });

  const verses = data?.verses || [];
  const surah = data?.surah;

  const getTranslation = (verse: Verse) => {
    if (selectedTranslation !== "default" && altTranslationData) {
      return altTranslationData.find((a) => a.numberInSurah === verse.numberInSurah)?.text ?? verse.translation;
    }
    return verse.translation;
  };

  useEffect(() => {
    if (verses.length > 0) {
      updateStreakAndHistory(surahNumber, verses.length);
    }
  }, [surahNumber, verses.length]);

  useEffect(() => { setRevealedWords(new Set()); }, [surahNumber]);

  const handleVerseSelect = useCallback((verse: Verse) => {
    setSelectedVerse(verse);
    setSheetOpen(true);
  }, []);

  const handleRevealWord = useCallback((key: string) => {
    setRevealedWords((prev) => new Set([...prev, key]));
  }, []);

  const handleRevealAll = () => {
    const allKeys = new Set<string>();
    verses.forEach((verse) => {
      (verse.textUthmani || verse.text).split(" ").forEach((_, i) => {
        allKeys.add(`${surahNumber}:${verse.numberInSurah}:${i}`);
      });
    });
    setRevealedWords(allKeys);
  };

  const toggleMosqueMode = async () => {
    if (!mosqueMode) {
      try { await document.documentElement.requestFullscreen(); } catch { /* fine */ }
    } else {
      if (document.fullscreenElement) await document.exitFullscreen().catch(() => {});
    }
    setMosqueMode((m) => !m);
  };

  useEffect(() => {
    const onFsChange = () => { if (!document.fullscreenElement) setMosqueMode(false); };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  const fontSize = FONT_SIZES[fontSizeIdx];

  /* Mosque mode */
  if (mosqueMode) {
    return (
      <div className="fixed inset-0 z-[200] bg-background flex flex-col">
        <div className="flex items-center justify-between px-4 py-2 border-b">
          <span className="font-arabic text-2xl text-primary">{surah?.name}</span>
          <Button variant="ghost" size="icon" onClick={toggleMosqueMode} data-testid="button-exit-mosque">
            <X className="w-5 h-5" />
          </Button>
        </div>
        <ScrollArea className="flex-1">
          <div className="px-6 py-8 max-w-4xl mx-auto">
            {surahNumber !== 1 && surahNumber !== 9 && (
              <p className="font-arabic text-3xl text-primary text-center mb-8">
                بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ
              </p>
            )}
            <p
              className="text-right leading-loose text-foreground"
              style={{ fontFamily: "'Scheherazade New','Amiri',serif", fontSize: `${fontSize + 8}px`, lineHeight: "2.5" }}
              dir="rtl"
            >
              {verses.map((verse, idx) => (
                <span key={verse.numberInSurah}>
                  {verse.textUthmani || verse.text}
                  <span className="inline-flex items-center justify-center w-8 h-8 mx-1 text-base rounded-full align-middle bg-primary/10 text-primary">
                    {verse.numberInSurah.toLocaleString("ar-EG")}
                  </span>
                  {idx < verses.length - 1 && " "}
                </span>
              ))}
            </p>
          </div>
        </ScrollArea>
      </div>
    );
  }

  const nightBg = nightMode ? "bg-amber-50/80 dark:bg-amber-950/20" : "";

  return (
    <div className="flex flex-col h-[calc(100vh-3.5rem)]">
      <QuranAudioPlayer
        surahNumber={surahNumber}
        surahNameAr={surah?.name ?? ""}
        surahNameEn={surah?.englishName ?? `Surah ${surahNumber}`}
      />

      <div className="sticky top-0 z-10 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 p-3">
        <div className="max-w-3xl mx-auto flex items-center gap-2">
          <Link href="/quran">
            <Button variant="ghost" size="icon" data-testid="button-back-to-surahs">
              {isRTL ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
            </Button>
          </Link>
          {surah && (
            <div className="flex-1 flex items-center justify-between gap-2 min-w-0">
              <div className="min-w-0">
                <h1 className="text-sm font-semibold truncate">{surah.englishName}</h1>
                <p className="text-xs text-muted-foreground">
                  {surah.numberOfAyahs} {t("verses")} •{" "}
                  {surah.revelationType === "Meccan" || surah.revelationType === "makkah" ? t("meccan") : t("medinan")}
                </p>
              </div>
              <span className="font-arabic text-xl text-primary shrink-0">{surah.name}</span>
            </div>
          )}
          <div className="flex items-center gap-1 shrink-0">
            <Button
              variant="ghost" size="icon" className="w-8 h-8"
              onClick={() => setShowBookmarksSheet(true)}
              data-testid="button-bookmarks"
              title={language === "ar" ? "الإشارات المرجعية" : "Bookmarks"}
            >
              <Bookmark className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost" size="icon" className="w-8 h-8"
              onClick={() => setShowTranslation(!showTranslation)}
              data-testid="button-toggle-translation"
            >
              <BookOpen className="w-4 h-4" />
            </Button>
            <ReadingSettingsPopover
              fontSizeIdx={fontSizeIdx}
              setFontSizeIdx={setFontSizeIdx}
              nightMode={nightMode}
              setNightMode={setNightMode}
              memoMode={memoMode}
              setMemoMode={setMemoMode}
              selectedTranslation={selectedTranslation}
              setSelectedTranslation={setSelectedTranslation}
              isRTL={isRTL}
            />
            <Button
              variant="ghost" size="icon" className="w-8 h-8"
              onClick={toggleMosqueMode}
              data-testid="button-mosque-mode"
              title={language === "ar" ? "وضع المسجد" : "Mosque Mode"}
            >
              <Maximize2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      <ScrollArea className="flex-1">
        <div className={`max-w-3xl mx-auto px-4 py-6 pb-32 transition-colors duration-300 rounded-lg ${nightBg}`}>
          {isLoading ? (
            <div className="space-y-4">
              {Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} className="h-24 rounded-lg" />
              ))}
            </div>
          ) : (
            <article className="mushaf-text" dir="rtl">
              {surahNumber !== 1 && surahNumber !== 9 && (
                <p className="font-arabic text-xl text-primary text-center mb-4 pb-2 border-b border-border/30">
                  بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ
                </p>
              )}
              <p
                className="leading-[2.2] text-right text-foreground"
                style={{ fontFamily: "'Scheherazade New','Amiri',serif" }}
              >
                {verses.map((verse, idx) => (
                  <AyahSpan
                    key={verse.numberInSurah}
                    verse={verse}
                    surahNumber={surahNumber}
                    isLast={idx === verses.length - 1}
                    onSelect={handleVerseSelect}
                    favorited={isFavorite("quran", `${surahNumber}:${verse.numberInSurah}`)}
                    memoMode={memoMode}
                    revealedWords={revealedWords}
                    onRevealWord={handleRevealWord}
                    fontSize={fontSize}
                  />
                ))}
              </p>

              {memoMode && verses.length > 0 && (
                <div className="mt-4 flex justify-center gap-3">
                  <Button size="sm" variant="outline" className="text-xs gap-1.5" onClick={handleRevealAll} data-testid="button-reveal-all">
                    <Eye className="w-3.5 h-3.5" />
                    {isRTL ? "كشف الكل" : "Reveal All"}
                  </Button>
                  <Button size="sm" variant="ghost" className="text-xs gap-1.5" onClick={() => setRevealedWords(new Set())} data-testid="button-hide-all">
                    <EyeOff className="w-3.5 h-3.5" />
                    {isRTL ? "إخفاء الكل" : "Hide All"}
                  </Button>
                </div>
              )}

              {showTranslation && verses.length > 0 && (
                <div className="mt-6 pt-4 border-t border-border/50 space-y-3" dir="ltr">
                  <h3 className="text-sm font-medium text-muted-foreground mb-3 flex items-center gap-2">
                    {t("translations")}
                    {selectedTranslation !== "default" && (
                      <Badge variant="outline" className="text-xs">
                        {TRANSLATIONS.find((tr) => tr.key === selectedTranslation)?.label}
                      </Badge>
                    )}
                  </h3>
                  {verses.map((verse) => {
                    const tr = getTranslation(verse);
                    if (!tr) return null;
                    return (
                      <div key={verse.numberInSurah} className="text-sm text-muted-foreground leading-relaxed">
                        <span className="inline-flex items-center justify-center w-5 h-5 mr-2 text-xs rounded-full bg-muted text-muted-foreground">
                          {verse.numberInSurah}
                        </span>
                        {tr}
                      </div>
                    );
                  })}
                </div>
              )}
            </article>
          )}

          <div className="flex items-center justify-between mt-8 pt-4 border-t gap-4">
            {surahNumber > 1 ? (
              <Link href={`/quran/${surahNumber - 1}`}>
                <Button variant="outline" size="sm" data-testid="button-prev-surah">
                  {isRTL ? <ChevronRight className="w-4 h-4 mr-1" /> : <ChevronLeft className="w-4 h-4 mr-1" />}
                  {t("previousSurah")}
                </Button>
              </Link>
            ) : <div />}
            {surahNumber < 114 ? (
              <Link href={`/quran/${surahNumber + 1}`}>
                <Button variant="outline" size="sm" data-testid="button-next-surah">
                  {t("nextSurah")}
                  {isRTL ? <ChevronLeft className="w-4 h-4 ml-1" /> : <ChevronRight className="w-4 h-4 ml-1" />}
                </Button>
              </Link>
            ) : <div />}
          </div>
        </div>
      </ScrollArea>

      <VerseActionSheet
        verse={selectedVerse}
        surah={surah}
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        onBookmarkAdded={() => {}}
      />

      <BookmarksSheet
        open={showBookmarksSheet}
        onClose={() => setShowBookmarksSheet(false)}
        isRTL={isRTL}
      />
    </div>
  );
}
