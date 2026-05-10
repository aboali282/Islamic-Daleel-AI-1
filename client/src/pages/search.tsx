import { useState, useMemo } from "react";
import { categories } from "@/pages/adhkar";
import { prophetGroups } from "@/data/quran-duas";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Search } from "lucide-react";
import { useLanguage } from "@/components/language-context";

interface SearchResult {
  id: number | string;
  category: string;
  arabic: string;
  translation: string;
  source: string;
}

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const { language } = useLanguage();
  const isRTL = language === "ar";

  const results = useMemo<SearchResult[]>(() => {
    const q = query.trim();
    if (q.length < 2) return [];
    const qLower = q.toLowerCase();
    const matches: SearchResult[] = [];

    for (const cat of categories) {
      for (const dhikr of cat.adhkar) {
        if (
          dhikr.arabic.includes(q) ||
          dhikr.translation_en.toLowerCase().includes(qLower) ||
          dhikr.translation_ar.includes(q) ||
          dhikr.source_en.toLowerCase().includes(qLower) ||
          dhikr.source_ar.includes(q)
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
          dua.title_ar.includes(q) ||
          dua.title_en.toLowerCase().includes(qLower)
        ) {
          matches.push({
            id: `qd-${dua.id}`,
            category: isRTL
              ? `أدعية القرآن — ${group.prophet_ar}`
              : `Qur'anic Duas — ${group.prophet_en}`,
            arabic: dua.arabic,
            translation: isRTL ? dua.meaning_ar : dua.meaning_en,
            source: isRTL ? dua.source_ar : dua.source_en,
          });
        }
      }
    }

    return matches.slice(0, 30);
  }, [query, isRTL]);

  return (
    <div className="flex flex-col h-[calc(100vh-3.5rem)]">
      <div className="border-b bg-background px-4 py-4">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-3 mb-3">
            <Search className="w-6 h-6 text-primary" />
            <h1 className="text-xl font-semibold">
              {isRTL ? "البحث" : "Search"}
            </h1>
          </div>
          <Input
            placeholder={isRTL ? "ابحث في الأذكار والأدعية..." : "Search adhkar and supplications..."}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="text-base"
            dir="auto"
            autoFocus
            data-testid="input-search"
          />
          {results.length > 0 && (
            <p className="text-xs text-muted-foreground mt-1.5">
              {isRTL ? `${results.length} نتيجة` : `${results.length} results`}
            </p>
          )}
        </div>
      </div>

      <ScrollArea className="flex-1">
        <div className="max-w-3xl mx-auto px-4 py-4 space-y-3">
          {query.length === 0 && (
            <div className="text-center py-16 text-muted-foreground">
              <Search className="w-14 h-14 mx-auto mb-4 opacity-10" />
              <p className="text-base mb-1 font-medium">
                {isRTL ? "ابحث في كل الأذكار" : "Search all adhkar"}
              </p>
              <p className="text-xs opacity-60">
                {isRTL
                  ? "أذكار الصباح والمساء، الأدعية القرآنية، وأكثر"
                  : "Morning & evening adhkar, Qur'anic duas, and more"}
              </p>
            </div>
          )}

          {query.length > 0 && query.length < 2 && (
            <p className="text-center text-sm text-muted-foreground py-12">
              {isRTL ? "اكتب أكثر..." : "Keep typing..."}
            </p>
          )}

          {query.length >= 2 && results.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              <p>{isRTL ? `لا توجد نتائج لـ "${query}"` : `No results for "${query}"`}</p>
            </div>
          )}

          {results.map((r, i) => (
            <Card key={`${r.id}-${i}`} className="hover:shadow-sm transition-shadow">
              <CardContent className="pt-3 pb-3 px-4 space-y-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge variant="secondary" className="text-xs">{r.category}</Badge>
                  <span className="text-xs text-muted-foreground">{r.source}</span>
                </div>
                <p
                  className="text-xl leading-loose text-right"
                  style={{ fontFamily: "'Scheherazade New', 'Amiri', serif", lineHeight: "2.2" }}
                  dir="rtl"
                >
                  {r.arabic}
                </p>
                <p className="text-sm text-muted-foreground">{r.translation}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
