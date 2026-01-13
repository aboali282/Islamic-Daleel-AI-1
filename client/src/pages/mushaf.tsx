import { useState, useCallback } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useLanguage } from "@/components/language-context";
import { ChevronLeft, ChevronRight, BookOpen, FileText } from "lucide-react";

const TOTAL_PAGES = 604;

function getMushafPageUrl(page: number): string {
  const paddedPage = page.toString().padStart(3, "0");
  return `https://www.mp3quran.net/api/quran_pages_arabic/${paddedPage}.png`;
}

export default function MushafPage() {
  const { t, isRTL } = useLanguage();
  const [currentPage, setCurrentPage] = useState(1);
  const [inputPage, setInputPage] = useState("");
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const goToPage = useCallback((page: number) => {
    const validPage = Math.max(1, Math.min(TOTAL_PAGES, page));
    setCurrentPage(validPage);
    setImageLoaded(false);
    setImageError(false);
  }, []);

  const handlePrevPage = useCallback(() => {
    goToPage(currentPage - 1);
  }, [currentPage, goToPage]);

  const handleNextPage = useCallback(() => {
    goToPage(currentPage + 1);
  }, [currentPage, goToPage]);

  const handlePageInput = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      const page = parseInt(inputPage);
      if (!isNaN(page) && page >= 1 && page <= TOTAL_PAGES) {
        goToPage(page);
        setInputPage("");
      }
    }
  }, [inputPage, goToPage]);

  const canGoPrev = currentPage > 1;
  const canGoNext = currentPage < TOTAL_PAGES;

  return (
    <div className="flex flex-col h-[calc(100vh-3.5rem)] bg-[#f5f0e8] dark:bg-background">
      <div className="sticky top-0 z-10 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 p-3">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <BookOpen className="w-5 h-5 text-primary" />
            <h1 className="text-lg font-semibold">{t("mushafMadinah")}</h1>
          </div>
          
          <div className="flex items-center gap-2">
            <Link href="/quran">
              <Button variant="outline" size="sm" data-testid="button-text-mode">
                <FileText className="w-4 h-4 mr-2" />
                {t("textMode")}
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center p-4 overflow-hidden">
        <div className="relative w-full max-w-2xl aspect-[3/4] flex items-center justify-center">
          {!imageLoaded && !imageError && (
            <Skeleton className="absolute inset-0 rounded-lg" />
          )}
          {imageError ? (
            <div className="absolute inset-0 flex items-center justify-center bg-muted rounded-lg">
              <p className="text-muted-foreground">{t("error")}</p>
            </div>
          ) : (
            <img
              key={currentPage}
              src={getMushafPageUrl(currentPage)}
              alt={`${t("page")} ${currentPage}`}
              className={`max-w-full max-h-full object-contain rounded-lg shadow-lg transition-opacity duration-300 ${
                imageLoaded ? "opacity-100" : "opacity-0"
              }`}
              onLoad={() => setImageLoaded(true)}
              onError={() => setImageError(true)}
              data-testid={`mushaf-page-${currentPage}`}
            />
          )}
        </div>
      </div>

      <div className="sticky bottom-0 border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 p-3">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-4 flex-wrap">
          <Button
            variant="outline"
            size="sm"
            onClick={handlePrevPage}
            disabled={!canGoPrev}
            data-testid="button-prev-page"
          >
            {isRTL ? (
              <ChevronRight className="w-4 h-4" />
            ) : (
              <ChevronLeft className="w-4 h-4" />
            )}
            <span className="ml-1">{t("previousPage")}</span>
          </Button>

          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">
              {t("page")} {currentPage} {t("of")} {TOTAL_PAGES}
            </span>
            <Input
              type="number"
              min={1}
              max={TOTAL_PAGES}
              value={inputPage}
              onChange={(e) => setInputPage(e.target.value)}
              onKeyDown={handlePageInput}
              placeholder={t("goToPage")}
              className="w-24 h-8 text-center"
              data-testid="input-page-number"
            />
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={handleNextPage}
            disabled={!canGoNext}
            data-testid="button-next-page"
          >
            <span className="mr-1">{t("nextPage")}</span>
            {isRTL ? (
              <ChevronLeft className="w-4 h-4" />
            ) : (
              <ChevronRight className="w-4 h-4" />
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
