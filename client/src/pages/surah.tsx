import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "wouter";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { useLanguage } from "@/components/language-context";
import { useFavorites } from "@/components/favorites-context";
import { ChevronLeft, ChevronRight, BookOpen } from "lucide-react";
import type { Surah, Verse } from "@shared/schema";
import { QuranAudioPlayer } from "@/components/quran-audio-player";

export default function SurahPage() {
  const { t, isRTL } = useLanguage();
  const params = useParams<{ surahNumber: string }>();
  const surahNumber = parseInt(params.surahNumber || "1");
  const [showTranslation, setShowTranslation] = useState(true);

  const { data, isLoading } = useQuery<{ verses: Verse[]; surah: Surah }>({
    queryKey: ["/api/quran/surah", surahNumber],
    enabled: surahNumber >= 1 && surahNumber <= 114,
  });

  const verses = data?.verses || [];
  const surah = data?.surah;

  return (
    <div className="flex flex-col h-[calc(100vh-3.5rem)]">
      <QuranAudioPlayer
        surahNumber={surahNumber}
        surahNameAr={surah?.name ?? ""}
        surahNameEn={surah?.englishName ?? `Surah ${surahNumber}`}
      />
      <div className="sticky top-0 z-10 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 p-3">
        <div className="max-w-3xl mx-auto flex items-center gap-3">
          <Link href="/quran">
            <Button variant="ghost" size="icon" data-testid="button-back-to-surahs">
              {isRTL ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
            </Button>
          </Link>
          {surah && (
            <div className="flex-1 flex items-center justify-between gap-2">
              <div>
                <h1 className="text-base font-semibold">{surah.englishName}</h1>
                <p className="text-xs text-muted-foreground">
                  {surah.numberOfAyahs} {t("verses")} • {surah.revelationType === "Meccan" || surah.revelationType === "makkah" ? t("meccan") : t("medinan")}
                </p>
              </div>
              <span className="font-arabic text-xl text-primary shrink-0">{surah.name}</span>
            </div>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowTranslation(!showTranslation)}
            className="text-xs"
            data-testid="button-toggle-translation"
          >
            <BookOpen className="w-4 h-4 mr-1" />
            {showTranslation ? "Hide" : "Show"}
          </Button>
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
            ) : (
              <div />
            )}
            {surahNumber < 114 ? (
              <Link href={`/quran/${surahNumber + 1}`}>
                <Button variant="outline" size="sm" data-testid="button-next-surah">
                  {t("nextSurah")}
                  {isRTL ? <ChevronLeft className="w-4 h-4 ml-1" /> : <ChevronRight className="w-4 h-4 ml-1" />}
                </Button>
              </Link>
            ) : (
              <div />
            )}
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}

function AyahSpan({ 
  verse, 
  surahNumber, 
  surahName,
  isLast 
}: { 
  verse: Verse; 
  surahNumber: number; 
  surahName: string;
  isLast: boolean;
}) {
  const { addFavorite, removeFavorite, isFavorite, getFavoriteId } = useFavorites();
  const reference = `${surahNumber}:${verse.numberInSurah}`;
  const favorited = isFavorite("quran", reference);

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    if (favorited) {
      const id = getFavoriteId("quran", reference);
      if (id) removeFavorite(id);
    } else {
      addFavorite({
        type: "quran",
        reference,
        textArabic: verse.textUthmani || verse.text,
        textEnglish: verse.translation || `${surahName} ${reference}`,
      });
    }
  };

  return (
    <span 
      className="group inline cursor-pointer" 
      onClick={handleToggleFavorite}
      data-testid={`verse-${verse.numberInSurah}`}
    >
      {verse.textUthmani || verse.text}
      <span 
        className={`inline-flex items-center justify-center w-6 h-6 mx-1 text-xs rounded-full align-middle ${
          favorited 
            ? "bg-yellow-500/20 text-yellow-600" 
            : "bg-primary/10 text-primary"
        }`}
      >
        {verse.numberInSurah.toLocaleString("ar-EG")}
      </span>
      {!isLast && " "}
    </span>
  );
}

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
