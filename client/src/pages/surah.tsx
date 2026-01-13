import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "wouter";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { useLanguage } from "@/components/language-context";
import { useFavorites } from "@/components/favorites-context";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import type { Surah, Verse } from "@shared/schema";

export default function SurahPage() {
  const { t, isRTL, language } = useLanguage();
  const params = useParams<{ surahNumber: string }>();
  const surahNumber = parseInt(params.surahNumber || "1");

  const { data, isLoading } = useQuery<{ verses: Verse[]; surah: Surah }>({
    queryKey: ["/api/quran/surah", surahNumber],
    enabled: surahNumber >= 1 && surahNumber <= 114,
  });

  const verses = data?.verses || [];
  const surah = data?.surah;

  return (
    <div className="flex flex-col h-[calc(100vh-3.5rem)]">
      <div className="sticky top-0 z-10 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 p-4">
        <div className="max-w-4xl mx-auto flex items-center gap-4">
          <Link href="/quran">
            <Button variant="ghost" size="icon" data-testid="button-back-to-surahs">
              {isRTL ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
            </Button>
          </Link>
          {surah && (
            <div className="flex-1 flex items-center justify-between gap-2">
              <div>
                <h1 className="text-lg font-semibold">{surah.englishName}</h1>
                <p className="text-sm text-muted-foreground">
                  {surah.numberOfAyahs} {t("verses")} • {surah.revelationType === "Meccan" || surah.revelationType === "makkah" ? t("meccan") : t("medinan")}
                </p>
              </div>
              <span className="font-arabic text-2xl text-primary shrink-0">{surah.name}</span>
            </div>
          )}
        </div>
      </div>

      <ScrollArea className="flex-1">
        <div className="max-w-4xl mx-auto p-4 pb-16">
          {isLoading ? (
            <div className="space-y-6">
              {Array.from({ length: 5 }).map((_, i) => (
                <Skeleton key={i} className="h-32 rounded-lg" />
              ))}
            </div>
          ) : (
            <div>
              {surahNumber !== 1 && surahNumber !== 9 && (
                <div className="text-center py-4 mb-4 border-b border-border/30">
                  <p className="font-arabic text-xl text-primary" dir="rtl">
                    بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {t("bismillah")}
                  </p>
                </div>
              )}

              <div className="divide-y divide-border/30">
                {verses.map((verse) => (
                  <VerseBlock key={verse.numberInSurah} verse={verse} surahNumber={surahNumber} surahName={surah?.englishName || ""} />
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center justify-between mt-8 pt-4 border-t">
            {surahNumber > 1 ? (
              <Link href={`/quran/${surahNumber - 1}`}>
                <Button variant="outline" data-testid="button-prev-surah">
                  {isRTL ? <ChevronRight className="w-4 h-4 mr-2" /> : <ChevronLeft className="w-4 h-4 mr-2" />}
                  {t("previousSurah")}
                </Button>
              </Link>
            ) : (
              <div />
            )}
            {surahNumber < 114 ? (
              <Link href={`/quran/${surahNumber + 1}`}>
                <Button variant="outline" data-testid="button-next-surah">
                  {t("nextSurah")}
                  {isRTL ? <ChevronLeft className="w-4 h-4 ml-2" /> : <ChevronRight className="w-4 h-4 ml-2" />}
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

function VerseBlock({ verse, surahNumber, surahName }: { verse: Verse; surahNumber: number; surahName: string }) {
  const { t } = useLanguage();
  const { addFavorite, removeFavorite, isFavorite, getFavoriteId } = useFavorites();
  const reference = `${surahNumber}:${verse.numberInSurah}`;
  const favorited = isFavorite("quran", reference);

  const handleToggleFavorite = () => {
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
    <div
      className="py-3 group"
      data-testid={`verse-${verse.numberInSurah}`}
    >
      <div className="flex items-start gap-2">
        <div className="flex flex-col items-start gap-1 shrink-0 pt-1">
          <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center">
            <span className="text-xs font-semibold text-primary font-arabic">
              {verse.numberInSurah.toLocaleString("ar-EG")}
            </span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleToggleFavorite}
            className={`h-6 w-6 self-start opacity-0 group-hover:opacity-100 transition-opacity ${favorited ? "opacity-100" : ""}`}
            data-testid={`button-favorite-${verse.numberInSurah}`}
          >
            <Star className={`w-3 h-3 ${favorited ? "fill-yellow-500 text-yellow-500" : ""}`} />
          </Button>
        </div>
        <div className="flex-1">
          <p
            className="font-arabic text-lg md:text-xl leading-normal text-right m-0"
            dir="rtl"
          >
            {verse.textUthmani || verse.text}
            <span className="inline-block mx-1 text-primary opacity-60 text-sm">۝</span>
          </p>
          {verse.translation && (
            <p className="text-sm text-muted-foreground leading-snug mt-1">
              {verse.translation}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
