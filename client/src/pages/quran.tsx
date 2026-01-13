import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useLanguage } from "@/components/language-context";
import { Search, BookOpen, Book } from "lucide-react";
import type { Surah } from "@shared/schema";

export default function QuranPage() {
  const { t, isRTL } = useLanguage();
  const [searchQuery, setSearchQuery] = useState("");

  const { data: surahs, isLoading: surahsLoading } = useQuery<Surah[]>({
    queryKey: ["/api/quran/surahs"],
  });

  const filteredSurahs = surahs?.filter((surah) => {
    const query = searchQuery.toLowerCase();
    return (
      surah.englishName.toLowerCase().includes(query) ||
      surah.name.includes(searchQuery) ||
      surah.number.toString().includes(query)
    );
  });

  return (
    <div className="flex flex-col h-[calc(100vh-3.5rem)]">
      <div className="border-b bg-background p-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
            <div className="flex items-center gap-3">
              <BookOpen className="w-6 h-6 text-primary" />
              <h1 className="text-xl font-semibold">{t("quran")}</h1>
            </div>
            <Link href="/mushaf">
              <Button variant="outline" size="sm" data-testid="button-mushaf-mode">
                <Book className="w-4 h-4 mr-2" />
                {t("mushafMode")}
              </Button>
            </Link>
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
                />
              ))}
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}

function SurahCard({ surah }: { surah: Surah }) {
  const { t } = useLanguage();

  return (
    <Link href={`/quran/${surah.number}`}>
      <Card
        className="p-4 cursor-pointer hover-elevate active-elevate-2 transition-colors"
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
                {surah.revelationType === "Meccan" || surah.revelationType === "makkah" ? t("meccan") : t("medinan")}
              </Badge>
            </div>
          </div>
        </div>
      </Card>
    </Link>
  );
}
