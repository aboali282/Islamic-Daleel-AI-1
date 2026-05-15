import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { categories } from "@/pages/adhkar";
import { prophetGroups } from "@/data/quran-duas";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Link } from "wouter";
import { Search, BookOpen, Wind, Loader2 } from "lucide-react";
import { useLanguage } from "@/components/language-context";

interface AdhkarResult {
  id: number | string;
  category: string;
  arabic: string;
  translation: string;
  source: string;
}

interface QuranResult {
  surahNumber: number;
  verseNumber: number;
  surahName: string;
  surahNameAr: string;
  arabic: string;
  translation: string;
}

async function searchQuran(q: string): Promise<QuranResult[]> {
  const r = await fetch(`https://api.alquran.cloud/v1/search/${encodeURIComponent(q)}/all/en.sahih`);
  if (!r.ok) return [];
  const json = await r.json();
  const matches = json?.data?.matches ?? [];
  return (matches as any[]).slice(0, 20).map((m: any) => ({
    surahNumber: m.surah.number,
    verseNumber: m.numberInSurah,
    surahName: m.surah.englishName,
    surahNameAr: m.surah.name,
    arabic: m.text,
    translation: m.edition?.text ?? "",
  }));
}

type Tab = "adhkar" | "quran";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<Tab>("adhkar");
  const { language } = useLanguage();
  const isRTL = language === "ar";

  /* ── Adhkar search ────────────── */
  const adhkarResults = useMemo<AdhkarResult[]>(() => {
    const q = query.trim();
    if (q.length < 2 || tab !== "adhkar") return [];
    const qLower = q.toLowerCase();
    const matches: AdhkarResult[] = [];
    for (const cat of categories) {
      for (const dhikr of cat.adhkar) {
        if (
          dhikr.arabic.includes(q) ||
          dhikr.translation_en.toLowerCase().includes(qLower) ||
          dhikr.translation_ar.includes(q) ||
          dhikr.source_en.toLowerCase().includes(qLower)
        ) {
          matches.push({
            id: dhikr.id,
            category: isRTL ? cat.label_ar : cat.label_en,
            arabic: dhikr.arabic,
            translation: isRTL ? dhikr.translation_ar : dhikr.translation_en,
            source: isRTL ? dhikr.source_ar : dhikr.source_en,
          });
        }
      }
    }
    for (const group of prophetGroups) {
      for (const dua of group.duas) {
        if (
          dua.arabic.includes(q) ||
          dua.meaning_en.toLowerCase().includes(qLower) ||
          dua.meaning_ar.includes(q) ||
          dua.title_en.toLowerCase().includes(qLower)
        ) {
          matches.push({
            id: `qd-${dua.id}`,
            category: isRTL ? `أدعية القرآن — ${group.prophet_ar}` : `Qur'anic Duas — ${group.prophet_en}`,
            arabic: dua.arabic,
            translation: isRTL ? dua.meaning_ar : dua.meaning_en,
            source: isRTL ? dua.source_ar : dua.source_en,
          });
        }
      }
    }
    return matches.slice(0, 30);
  }, [query, isRTL, tab]);

  /* ── Quran search ─────────────── */
  const {
    data: quranResults = [],
    isLoading: quranLoading,
    isFetching: quranFetching,
  } = useQuery<QuranResult[]>({
    queryKey: ["quran-search", query],
    queryFn: () => searchQuran(query.trim()),
    enabled: tab === "quran" && query.trim().length >= 2,
    staleTime: 60_000,
  });

  const activeResults = tab === "adhkar" ? adhkarResults.length : quranResults.length;
  const isSearching = tab === "quran" && (quranLoading || quranFetching);

  return (
    <div className="flex flex-col h-[calc(100vh-3.5rem)]">
      <div className="border-b bg-background px-4 py-4">
        <div className="max-w-3xl mx-auto space-y-3">
          <div className="flex items-center gap-3">
            <Search className="w-6 h-6 text-primary shrink-0" />
            <h1 className="text-xl font-semibold">{isRTL ? "البحث" : "Search"}</h1>
          </div>

          {/* Tab selector */}
          <div className="flex gap-1 p-1 bg-muted rounded-lg">
            <button
              onClick={() => setTab("adhkar")}
              className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-md text-sm font-medium transition-all ${
                tab === "adhkar" ? "bg-background shadow text-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
              data-testid="tab-adhkar"
            >
              <Wind className="w-3.5 h-3.5" />
              {isRTL ? "الأذكار والأدعية" : "Adhkar & Duas"}
            </button>
            <button
              onClick={() => setTab("quran")}
              className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-md text-sm font-medium transition-all ${
                tab === "quran" ? "bg-background shadow text-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
              data-testid="tab-quran"
            >
              <BookOpen className="w-3.5 h-3.5" />
              {isRTL ? "البحث في القرآن" : "Search Quran"}
            </button>
          </div>

          <Input
            placeholder={
              tab === "adhkar"
                ? (isRTL ? "ابحث في الأذكار والأدعية..." : "Search adhkar and supplications...")
                : (isRTL ? "ابحث في آيات القرآن بالإنجليزية..." : "Search Quran verses in English...")
            }
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="text-base"
            dir="auto"
            autoFocus
            data-testid="input-search"
          />
          <div className="flex items-center gap-2 min-h-[1.25rem]">
            {isSearching && <Loader2 className="w-3 h-3 animate-spin text-muted-foreground" />}
            {!isSearching && activeResults > 0 && (
              <p className="text-xs text-muted-foreground">
                {isRTL ? `${activeResults} نتيجة` : `${activeResults} results`}
              </p>
            )}
            {tab === "quran" && (
              <p className="text-xs text-muted-foreground">
                {isRTL ? "البحث يعمل بالإنجليزية" : "Search works in English"}
              </p>
            )}
          </div>
        </div>
      </div>

      <ScrollArea className="flex-1">
        <div className="max-w-3xl mx-auto px-4 py-4 space-y-3">
          {/* Empty state */}
          {query.length === 0 && (
            <div className="text-center py-16 text-muted-foreground">
              <Search className="w-14 h-14 mx-auto mb-4 opacity-10" />
              <p className="text-base mb-1 font-medium">
                {tab === "adhkar"
                  ? (isRTL ? "ابحث في الأذكار والأدعية" : "Search all adhkar & duas")
                  : (isRTL ? "ابحث في آيات القرآن" : "Search Quran verses")}
              </p>
              <p className="text-xs opacity-60">
                {tab === "adhkar"
                  ? (isRTL ? "أذكار الصباح والمساء، الأدعية القرآنية" : "Morning & evening adhkar, Qur'anic duas")
                  : (isRTL ? "اكتب كلمة أو جملة بالإنجليزية" : "Type a keyword or phrase in English")}
              </p>
            </div>
          )}

          {query.length > 0 && query.length < 2 && (
            <p className="text-center text-sm text-muted-foreground py-12">
              {isRTL ? "اكتب أكثر..." : "Keep typing..."}
            </p>
          )}

          {query.length >= 2 && !isSearching && activeResults === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              <p>{isRTL ? `لا توجد نتائج لـ "${query}"` : `No results for "${query}"`}</p>
            </div>
          )}

          {/* Adhkar results */}
          {tab === "adhkar" && adhkarResults.map((r, i) => (
            <Card key={`${r.id}-${i}`} className="hover:shadow-sm transition-shadow">
              <CardContent className="pt-3 pb-3 px-4 space-y-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge variant="secondary" className="text-xs">{r.category}</Badge>
                  <span className="text-xs text-muted-foreground">{r.source}</span>
                </div>
                <p
                  className="text-xl leading-loose text-right"
                  style={{ fontFamily: "'Scheherazade New','Amiri',serif", lineHeight: "2.2" }}
                  dir="rtl"
                >
                  {r.arabic}
                </p>
                <p className="text-sm text-muted-foreground">{r.translation}</p>
              </CardContent>
            </Card>
          ))}

          {/* Quran results */}
          {tab === "quran" && quranResults.map((r, i) => (
            <Link key={`${r.surahNumber}-${r.verseNumber}`} href={`/quran/${r.surahNumber}`}>
              <Card className="hover:shadow-sm transition-shadow cursor-pointer hover:border-primary/30">
                <CardContent className="pt-3 pb-3 px-4 space-y-2">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="text-xs">{r.surahNameAr}</Badge>
                      <Badge variant="outline" className="text-xs">{r.surahName} {r.surahNumber}:{r.verseNumber}</Badge>
                    </div>
                    <span className="text-xs text-primary">{isRTL ? "اقرأ ←" : "Read →"}</span>
                  </div>
                  <p
                    className="text-xl leading-loose text-right"
                    style={{ fontFamily: "'Scheherazade New','Amiri',serif", lineHeight: "2.2" }}
                    dir="rtl"
                  >
                    {r.arabic}
                  </p>
                  {r.translation && (
                    <p className="text-sm text-muted-foreground" dir="ltr">{r.translation}</p>
                  )}
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
