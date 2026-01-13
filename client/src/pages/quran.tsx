import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useLanguage } from "@/components/language-context";
import { Search, ChevronLeft, ChevronRight, BookOpen } from "lucide-react";
import type { Surah, Verse } from "@shared/schema";

export default function QuranPage() {
  const { t, isRTL, language } = useLanguage();
  const [selectedSurah, setSelectedSurah] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const { data: surahs, isLoading: surahsLoading } = useQuery<Surah[]>({
    queryKey: ["/api/quran/surahs"],
  });

  const { data: verses, isLoading: versesLoading } = useQuery<{ verses: Verse[]; surah: Surah }>({
    queryKey: ["/api/quran/surah", selectedSurah],
    enabled: selectedSurah !== null,
  });

  const filteredSurahs = surahs?.filter((surah) => {
    const query = searchQuery.toLowerCase();
    return (
      surah.englishName.toLowerCase().includes(query) ||
      surah.name.includes(searchQuery) ||
      surah.number.toString().includes(query)
    );
  });

  const handleBack = () => {
    setSelectedSurah(null);
  };

  if (selectedSurah !== null) {
    return (
      <SurahReader
        surahNumber={selectedSurah}
        verses={verses?.verses || []}
        surah={verses?.surah}
        isLoading={versesLoading}
        onBack={handleBack}
        isRTL={isRTL}
        language={language}
      />
    );
  }

  return (
    <div className="flex flex-col h-[calc(100vh-3.5rem)]">
      <div className="border-b bg-background p-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <BookOpen className="w-6 h-6 text-primary" />
            <h1 className="text-xl font-semibold">{t("quran")}</h1>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t("searchSurah")}
              className="pl-9"
              data-testid="input-search-surah"
            />
          </div>
        </div>
      </div>

      <ScrollArea className="flex-1">
        <div className="max-w-4xl mx-auto p-4">
          {surahsLoading ? (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 12 }).map((_, i) => (
                <Skeleton key={i} className="h-24 rounded-lg" />
              ))}
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {filteredSurahs?.map((surah) => (
                <SurahCard
                  key={surah.number}
                  surah={surah}
                  onClick={() => setSelectedSurah(surah.number)}
                  isRTL={isRTL}
                />
              ))}
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}

function SurahCard({
  surah,
  onClick,
  isRTL,
}: {
  surah: Surah;
  onClick: () => void;
  isRTL: boolean;
}) {
  const { t } = useLanguage();

  return (
    <Card
      className="p-4 cursor-pointer hover-elevate active-elevate-2 transition-colors"
      onClick={onClick}
      data-testid={`card-surah-${surah.number}`}
    >
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
          <span className="text-sm font-semibold text-primary">{surah.number}</span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-medium truncate">{surah.englishName}</h3>
            <span className="font-arabic text-lg text-primary shrink-0">{surah.name}</span>
          </div>
          <p className="text-sm text-muted-foreground truncate">{surah.englishNameTranslation}</p>
          <div className="flex items-center gap-2 mt-2">
            <Badge variant="secondary" className="text-xs">
              {surah.numberOfAyahs} {t("verses")}
            </Badge>
            <Badge variant="outline" className="text-xs">
              {surah.revelationType === "Meccan" ? t("meccan") : t("medinan")}
            </Badge>
          </div>
        </div>
      </div>
    </Card>
  );
}

function SurahReader({
  surahNumber,
  verses,
  surah,
  isLoading,
  onBack,
  isRTL,
  language,
}: {
  surahNumber: number;
  verses: Verse[];
  surah?: Surah;
  isLoading: boolean;
  onBack: () => void;
  isRTL: boolean;
  language: string;
}) {
  const { t } = useLanguage();

  return (
    <div className="flex flex-col h-[calc(100vh-3.5rem)]">
      <div className="sticky top-0 z-10 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 p-4">
        <div className="max-w-4xl mx-auto flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={onBack} data-testid="button-back">
            {isRTL ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
          </Button>
          {surah && (
            <div className="flex-1 flex items-center justify-between">
              <div>
                <h1 className="text-lg font-semibold">{surah.englishName}</h1>
                <p className="text-sm text-muted-foreground">
                  {surah.numberOfAyahs} {t("verses")} • {surah.revelationType === "Meccan" ? t("meccan") : t("medinan")}
                </p>
              </div>
              <span className="font-arabic text-2xl text-primary">{surah.name}</span>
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
            <div className="space-y-1">
              {surahNumber !== 1 && surahNumber !== 9 && (
                <div className="text-center py-8 mb-6">
                  <p className="font-arabic text-2xl leading-loose text-primary" dir="rtl">
                    بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">
                    {t("bismillah")}
                  </p>
                </div>
              )}

              {verses.map((verse) => (
                <VerseBlock key={verse.numberInSurah} verse={verse} language={language} />
              ))}
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}

function VerseBlock({ verse, language }: { verse: Verse; language: string }) {
  const { t } = useLanguage();

  return (
    <div
      className="py-6 border-b border-border/50 last:border-0"
      data-testid={`verse-${verse.numberInSurah}`}
    >
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 sticky top-4">
          <span className="text-sm font-semibold text-primary font-arabic">
            {verse.numberInSurah.toLocaleString("ar-EG")}
          </span>
        </div>
        <div className="flex-1 space-y-4">
          <p
            className="font-arabic text-2xl md:text-3xl leading-[2.2] text-right"
            dir="rtl"
          >
            {verse.textUthmani || verse.text}
            <span className="inline-block mx-2 text-primary opacity-60">۝</span>
          </p>
          {verse.translation && (
            <p className="text-base text-muted-foreground leading-relaxed">
              {verse.translation}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
