import { useState, useCallback, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useLanguage } from "@/components/language-context";
import { Search, BookOpen, Book, ArrowRight, CheckCircle2 } from "lucide-react";
import type { Surah } from "@shared/schema";

interface SearchResult {
  type: string;
  surahNumber: number;
  ayahNumber: number;
  reference: string;
  textUthmani: string;
  highlightedText?: string;
  surahName?: string;
}

export default function QuranPage() {
  const { t, isRTL } = useLanguage();
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  const { data: surahs, isLoading: surahsLoading } = useQuery<Surah[]>({
    queryKey: ["/api/quran/surahs"],
  });

  const readSurahs = useMemo<Set<number>>(() => {
    try {
      const raw = localStorage.getItem("daleel-reading-history");
      if (!raw) return new Set();
      const history: Record<string, { surahs?: number[] }> = JSON.parse(raw);
      const nums = new Set<number>();
      Object.values(history).forEach(entry => entry.surahs?.forEach(n => nums.add(n)));
      return nums;
    } catch {
      return new Set();
    }
  }, []);

  const handleSearch = useCallback(async () => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      setHasSearched(false);
      return;
    }
    
    setIsSearching(true);
    setHasSearched(true);
    
    try {
      const response = await fetch(`/api/quran/search?q=${encodeURIComponent(searchQuery)}`);
      const data = await response.json();
      setSearchResults(data.results || []);
    } catch (error) {
      console.error("Search error:", error);
      setSearchResults([]);
    } finally {
      setIsSearching(false);
    }
  }, [searchQuery]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  }, [handleSearch]);

  const clearSearch = useCallback(() => {
    setSearchQuery("");
    setSearchResults([]);
    setHasSearched(false);
  }, []);

  const filteredSurahs = surahs?.filter((surah) => {
    if (!searchQuery.trim() || hasSearched) return true;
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
            {readSurahs.size > 0 && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>{readSurahs.size}/114 {isRTL ? "سورة مقروءة" : "surahs read"}</span>
              </div>
            )}
            <Link href="/mushaf">
              <Button variant="outline" size="sm" data-testid="button-mushaf-mode">
                <Book className="w-4 h-4 mr-2" />
                {t("mushafMode")}
              </Button>
            </Link>
          </div>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={t("searchQuran")}
                className="pl-9"
                data-testid="input-search-quran"
              />
            </div>
            <Button 
              onClick={handleSearch} 
              disabled={isSearching}
              data-testid="button-search"
            >
              <Search className="w-4 h-4" />
            </Button>
          </div>
          {hasSearched && (
            <div className="mt-2 flex items-center justify-between">
              <span className="text-sm text-muted-foreground">
                {searchResults.length} {t("searchResults").toLowerCase()}
              </span>
              <Button variant="ghost" size="sm" onClick={clearSearch}>
                {t("quran")}
              </Button>
            </div>
          )}
        </div>
      </div>

      <ScrollArea className="flex-1">
        <div className="max-w-4xl mx-auto p-4">
          {hasSearched ? (
            isSearching ? (
              <div className="space-y-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Skeleton key={i} className="h-24 rounded-lg" />
                ))}
              </div>
            ) : searchResults.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <Search className="w-12 h-12 mx-auto mb-4 opacity-20" />
                <p>{t("noResults")}</p>
              </div>
            ) : (
              <div className="space-y-3">
                {searchResults.map((result, index) => (
                  <SearchResultCard key={`${result.reference}-${index}`} result={result} />
                ))}
              </div>
            )
          ) : surahsLoading ? (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 12 }).map((_, i) => (
                <Skeleton key={i} className="h-24 rounded-lg" />
              ))}
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {filteredSurahs?.map((surah) => (
                <SurahCard key={surah.number} surah={surah} isRead={readSurahs.has(surah.number)} />
              ))}
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}

function SearchResultCard({ result }: { result: SearchResult }) {
  const { t } = useLanguage();
  
  return (
    <Link href={`/quran/${result.surahNumber}?ayah=${result.ayahNumber}`}>
      <Card className="p-4 cursor-pointer hover-elevate active-elevate-2" data-testid={`search-result-${result.reference}`}>
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="secondary">{result.reference}</Badge>
              {result.surahName && (
                <span className="text-sm text-muted-foreground">{result.surahName}</span>
              )}
            </div>
            <p className="font-arabic text-lg leading-loose text-right" dir="rtl">
              {result.textUthmani}
            </p>
          </div>
          <ArrowRight className="w-5 h-5 text-muted-foreground shrink-0 mt-1" />
        </div>
      </Card>
    </Link>
  );
}

function SurahCard({ surah, isRead }: { surah: Surah; isRead?: boolean }) {
  const { t } = useLanguage();

  return (
    <Link href={`/quran/${surah.number}`}>
      <Card
        className={`p-4 cursor-pointer hover-elevate active-elevate-2 transition-colors relative ${isRead ? "border-emerald-500/30 dark:border-emerald-500/20" : ""}`}
        data-testid={`card-surah-${surah.number}`}
      >
        {isRead && (
          <div className="absolute top-2 right-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 opacity-70" />
          </div>
        )}
        <div className="flex items-start gap-3">
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${isRead ? "bg-emerald-500/10" : "bg-primary/10"}`}>
            <span className={`text-sm font-semibold ${isRead ? "text-emerald-600 dark:text-emerald-400" : "text-primary"}`}>{surah.number}</span>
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
