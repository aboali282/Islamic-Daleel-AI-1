import { useState } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/components/language-context";
import { useToast } from "@/hooks/use-toast";
import { Copy, Share2, ChevronLeft, BookOpen } from "lucide-react";
import { HISNUL_CATEGORIES, HISNUL_DUAS } from "@/data/hisnul-data";

export default function HisnulPage() {
  const { language } = useLanguage();
  const isRTL = language === "ar";
  const { toast } = useToast();
  const [selectedCatId, setSelectedCatId] = useState<string | null>(null);

  const selectedDuas = selectedCatId
    ? HISNUL_DUAS.filter((d) => d.categoryId === selectedCatId)
    : [];

  const selectedCat = HISNUL_CATEGORIES.find((c) => c.id === selectedCatId);

  const handleCopy = async (arabic: string, translation: string) => {
    await navigator.clipboard.writeText(`${arabic}\n\n${translation}`);
    toast({ description: isRTL ? "تم النسخ" : "Copied to clipboard" });
  };

  const handleShare = async (arabic: string, translation: string, source: string) => {
    const text = `${arabic}\n\n${translation}\n\n— ${source} | دليل`;
    if (navigator.share) {
      await navigator.share({ title: "دعاء من حصن المسلم", text });
    } else {
      await navigator.clipboard.writeText(text);
      toast({ description: isRTL ? "تم النسخ" : "Copied to clipboard" });
    }
  };

  if (selectedCatId && selectedCat) {
    return (
      <div className="flex flex-col h-[calc(100vh-3.5rem)]">
        <div className="sticky top-0 z-10 border-b bg-background/95 backdrop-blur px-4 py-3">
          <div className="max-w-2xl mx-auto flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={() => setSelectedCatId(null)}>
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <div>
              <h2 className="text-base font-bold">{selectedCat.icon} {isRTL ? selectedCat.nameAr : selectedCat.nameEn}</h2>
              <p className="text-xs text-muted-foreground">{selectedDuas.length} {isRTL ? "دعاء" : "duas"}</p>
            </div>
          </div>
        </div>
        <ScrollArea className="flex-1">
          <div className="max-w-2xl mx-auto px-4 py-4 space-y-4">
            {selectedDuas.map((dua, idx) => (
              <div key={dua.id} className="rounded-xl border bg-card p-4 space-y-3 shadow-sm">
                <div className="flex items-start justify-between gap-2">
                  <Badge variant="secondary" className="text-xs shrink-0">#{idx + 1}</Badge>
                  {dua.repeat && (
                    <Badge variant="outline" className="text-xs">
                      ×{dua.repeat}
                    </Badge>
                  )}
                </div>
                <p
                  className="text-xl leading-loose text-right text-foreground"
                  style={{ fontFamily: "'Scheherazade New','Amiri',serif", lineHeight: "2.1" }}
                  dir="rtl"
                >
                  {dua.arabic}
                </p>
                <p className="text-xs text-muted-foreground italic leading-relaxed" dir="ltr">
                  {dua.transliteration}
                </p>
                <p className="text-sm text-foreground leading-relaxed border-t pt-2" dir="ltr">
                  {dua.translation}
                </p>
                <div className="flex items-center justify-between pt-1">
                  <span className="text-xs text-muted-foreground">{dua.source}</span>
                  <div className="flex gap-1">
                    <Button
                      variant="ghost" size="icon" className="h-7 w-7"
                      onClick={() => handleCopy(dua.arabic, dua.translation)}
                      data-testid={`button-copy-dua-${dua.id}`}
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </Button>
                    <Button
                      variant="ghost" size="icon" className="h-7 w-7"
                      onClick={() => handleShare(dua.arabic, dua.translation, dua.source)}
                      data-testid={`button-share-dua-${dua.id}`}
                    >
                      <Share2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-3.5rem)] max-w-2xl mx-auto px-4 py-6">
      <div className="flex items-center gap-2 mb-6">
        <BookOpen className="w-5 h-5 text-primary" />
        <div>
          <h1 className="text-xl font-bold">{isRTL ? "حصن المسلم" : "Hisnul Muslim"}</h1>
          <p className="text-xs text-muted-foreground">
            {isRTL ? "أذكار وأدعية من السنة النبوية" : "Remembrances & supplications from the Sunnah"}
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {HISNUL_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCatId(cat.id)}
            className="flex items-center gap-4 p-4 rounded-xl border bg-card hover:bg-accent hover:border-primary/30 transition-all text-left shadow-sm active:scale-[0.98]"
            data-testid={`cat-${cat.id}`}
          >
            <span className="text-3xl">{cat.icon}</span>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm truncate">{isRTL ? cat.nameAr : cat.nameEn}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{cat.count} {isRTL ? "دعاء" : "duas"}</p>
            </div>
            <ChevronLeft className="w-4 h-4 text-muted-foreground shrink-0 rotate-180" />
          </button>
        ))}
      </div>
    </div>
  );
}
