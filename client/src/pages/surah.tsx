import { useState, useEffect, useCallback } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "wouter";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/components/language-context";
import { useFavorites } from "@/components/favorites-context";
import { useToast } from "@/hooks/use-toast";
import {
  ChevronLeft, ChevronRight, BookOpen, Star, StarOff,
  Share2, Copy, Maximize2, Minimize2, X, Loader2,
} from "lucide-react";
import type { Surah, Verse } from "@shared/schema";
import { QuranAudioPlayer } from "@/components/quran-audio-player";

/* ─── Tafsir fetch (alquran.cloud) ─────────────────────────── */
async function fetchVerseExtra(surah: number, ayah: number) {
  const r = await fetch(
    `https://api.alquran.cloud/v1/ayah/${surah}:${ayah}/editions/en.sahih,en.asad`
  );
  if (!r.ok) throw new Error("fetch failed");
  const json = await r.json();
  return json.data as { text: string; edition: { englishName: string } }[];
}

/* ─── AyahSpan ─────────────────────────────────────────────── */
function AyahSpan({
  verse, surahNumber, surahName, isLast, onSelect, favorited,
}: {
  verse: Verse;
  surahNumber: number;
  surahName: string;
  isLast: boolean;
  onSelect: (v: Verse) => void;
  favorited: boolean;
}) {
  return (
    <span
      className="group inline cursor-pointer hover:text-primary/80 transition-colors"
      onClick={() => onSelect(verse)}
      data-testid={`verse-${verse.numberInSurah}`}
    >
      {verse.textUthmani || verse.text}
      <span
        className={`inline-flex items-center justify-center w-6 h-6 mx-1 text-xs rounded-full align-middle transition-colors ${
          favorited
            ? "bg-yellow-500/20 text-yellow-600"
            : "bg-primary/10 text-primary group-hover:bg-primary/20"
        }`}
      >
        {verse.numberInSurah.toLocaleString("ar-EG")}
      </span>
      {!isLast && " "}
    </span>
  );
}

/* ─── TranslationBlock ─────────────────────────────────────── */
function TranslationBlock({ verse, surahNumber }: { verse: Verse; surahNumber: number }) {
  if (!verse.translation) return null;
  return (
    <div className="text-sm text-muted-foreground leading-relaxed" dir="ltr">
      <span className="inline-flex items-center justify-center w-5 h-5 mr-2 text-xs rounded-full bg-muted text-muted-foreground">
        {verse.numberInSurah}
      </span>
      {verse.translation}
    </div>
  );
}

/* ─── VerseActionSheet ─────────────────────────────────────── */
function VerseActionSheet({
  verse, surah, open, onClose,
}: {
  verse: Verse | null;
  surah: Surah | undefined;
  open: boolean;
  onClose: () => void;
}) {
  const { language } = useLanguage();
  const isRTL = language === "ar";
  const { addFavorite, removeFavorite, isFavorite, getFavoriteId } = useFavorites();
  const { toast } = useToast();

  const reference = verse ? `${surah?.number ?? 0}:${verse.numberInSurah}` : "";
  const favorited = verse ? isFavorite("quran", reference) : false;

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

  if (!verse) return null;

  const asad = extra?.find((e) => e.edition.englishName === "Muhammad Asad");
  const sahih = extra?.find((e) => e.edition.englishName === "Saheeh International");

  return (
    <Sheet open={open} onOpenChange={(o) => !o && onClose()}>
      <SheetContent side="bottom" className="max-h-[85vh] p-0">
        <SheetHeader className="px-4 pt-4 pb-2 border-b">
          <SheetTitle className="flex items-center justify-between gap-2">
            <span className="text-sm text-muted-foreground">
              {surah?.name} — {isRTL ? "آية" : "Verse"} {verse.numberInSurah}
            </span>
            <div className="flex gap-1">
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

        <ScrollArea className="h-[calc(85vh-70px)]">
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

              <p className="text-xs text-muted-foreground border-t pt-2">
                {isRTL
                  ? "للتفسير المفصّل، اسأل دليل في الدردشة عن هذه الآية"
                  : "For detailed tafsir, ask Daleel in the Chat about this verse"}
              </p>
            </div>
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}

/* ─── SurahPage ─────────────────────────────────────────────── */
export default function SurahPage() {
  const { t, isRTL, language } = useLanguage();
  const params = useParams<{ surahNumber: string }>();
  const surahNumber = parseInt(params.surahNumber || "1");
  const [showTranslation, setShowTranslation] = useState(true);
  const [selectedVerse, setSelectedVerse] = useState<Verse | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [mosqueMode, setMosqueMode] = useState(false);

  const { addFavorite, removeFavorite, isFavorite, getFavoriteId } = useFavorites();

  const { data, isLoading } = useQuery<{ verses: Verse[]; surah: Surah }>({
    queryKey: ["/api/quran/surah", surahNumber],
    enabled: surahNumber >= 1 && surahNumber <= 114,
  });

  const verses = data?.verses || [];
  const surah = data?.surah;

  const handleVerseSelect = useCallback((verse: Verse) => {
    setSelectedVerse(verse);
    setSheetOpen(true);
  }, []);

  /* Mosque mode — request fullscreen */
  const toggleMosqueMode = async () => {
    if (!mosqueMode) {
      try { await document.documentElement.requestFullscreen(); } catch { /* fine */ }
    } else {
      if (document.fullscreenElement) await document.exitFullscreen().catch(() => {});
    }
    setMosqueMode((m) => !m);
  };

  useEffect(() => {
    const onFsChange = () => {
      if (!document.fullscreenElement) setMosqueMode(false);
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  /* Mosque mode: fullscreen big-text view */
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
              style={{ fontFamily: "'Scheherazade New','Amiri',serif", fontSize: "2rem", lineHeight: "2.5" }}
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
                  {surah.revelationType === "Meccan" || surah.revelationType === "makkah"
                    ? t("meccan") : t("medinan")}
                </p>
              </div>
              <span className="font-arabic text-xl text-primary shrink-0">{surah.name}</span>
            </div>
          )}
          <div className="flex items-center gap-1 shrink-0">
            <Button
              variant="ghost" size="icon" className="w-8 h-8"
              onClick={() => setShowTranslation(!showTranslation)}
              data-testid="button-toggle-translation"
            >
              <BookOpen className="w-4 h-4" />
            </Button>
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
        <div className="max-w-3xl mx-auto px-4 py-6 pb-32">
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
              <p className="font-arabic text-xl md:text-2xl leading-[2] text-right text-foreground">
                {verses.map((verse, idx) => (
                  <AyahSpan
                    key={verse.numberInSurah}
                    verse={verse}
                    surahNumber={surahNumber}
                    surahName={surah?.englishName || ""}
                    isLast={idx === verses.length - 1}
                    onSelect={handleVerseSelect}
                    favorited={isFavorite("quran", `${surahNumber}:${verse.numberInSurah}`)}
                  />
                ))}
              </p>

              {showTranslation && verses.length > 0 && (
                <div className="mt-6 pt-4 border-t border-border/50 space-y-3">
                  <h3 className="text-sm font-medium text-muted-foreground mb-3">{t("translations")}</h3>
                  {verses.map((verse) => (
                    <TranslationBlock key={verse.numberInSurah} verse={verse} surahNumber={surahNumber} />
                  ))}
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
      />
    </div>
  );
}
