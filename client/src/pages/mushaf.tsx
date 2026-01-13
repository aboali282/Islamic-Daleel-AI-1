import { useState, useCallback, useEffect, useRef } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useLanguage } from "@/components/language-context";
import { useSettings } from "@/components/settings-context";
import { ChevronLeft, ChevronRight, FileText, ZoomIn, ZoomOut, RotateCcw } from "lucide-react";
import { TOTAL_MUSHAF_PAGES, SURAH_PAGES, getPageForSurah, getSurahForPage, getMushafPageUrl } from "@shared/mushaf-map";

const ZOOM_LEVELS = [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];
const MIN_ZOOM = 0.5;
const MAX_ZOOM = 2;

export default function MushafPage() {
  const { t, isRTL } = useLanguage();
  const { lastMushafPage, setLastMushafPage, mushafZoom, setMushafZoom } = useSettings();
  
  const [currentPage, setCurrentPage] = useState(lastMushafPage);
  const [inputPage, setInputPage] = useState("");
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [preloadedPages, setPreloadedPages] = useState<Set<number>>(new Set());
  
  const containerRef = useRef<HTMLDivElement>(null);
  const currentSurah = getSurahForPage(currentPage);

  useEffect(() => {
    setLastMushafPage(currentPage);
  }, [currentPage, setLastMushafPage]);

  useEffect(() => {
    const pagesToPreload = [currentPage - 1, currentPage + 1, currentPage + 2].filter(
      (p) => p >= 1 && p <= TOTAL_MUSHAF_PAGES && !preloadedPages.has(p)
    );
    
    pagesToPreload.forEach((page) => {
      const img = new Image();
      img.src = getMushafPageUrl(page);
      img.onload = () => {
        setPreloadedPages((prev) => new Set([...prev, page]));
      };
    });
  }, [currentPage, preloadedPages]);

  const goToPage = useCallback((page: number) => {
    const validPage = Math.max(1, Math.min(TOTAL_MUSHAF_PAGES, page));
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
      if (!isNaN(page) && page >= 1 && page <= TOTAL_MUSHAF_PAGES) {
        goToPage(page);
        setInputPage("");
      }
    }
  }, [inputPage, goToPage]);

  const handleSurahSelect = useCallback((surahStr: string) => {
    const surahNum = parseInt(surahStr);
    if (!isNaN(surahNum)) {
      const page = getPageForSurah(surahNum);
      goToPage(page);
    }
  }, [goToPage]);

  const handleZoomIn = useCallback(() => {
    const currentIdx = ZOOM_LEVELS.findIndex((z) => z >= mushafZoom);
    if (currentIdx < ZOOM_LEVELS.length - 1) {
      setMushafZoom(ZOOM_LEVELS[currentIdx + 1]);
    }
  }, [mushafZoom, setMushafZoom]);

  const handleZoomOut = useCallback(() => {
    const currentIdx = ZOOM_LEVELS.findIndex((z) => z >= mushafZoom);
    if (currentIdx > 0) {
      setMushafZoom(ZOOM_LEVELS[currentIdx - 1]);
    }
  }, [mushafZoom, setMushafZoom]);

  const handleResetZoom = useCallback(() => {
    setMushafZoom(1);
  }, [setMushafZoom]);

  const canGoPrev = currentPage > 1;
  const canGoNext = currentPage < TOTAL_MUSHAF_PAGES;
  const zoomPercent = Math.round(mushafZoom * 100);

  return (
    <div className="flex flex-col h-[calc(100vh-3.5rem)] bg-[#1a1814] dark:bg-background">
      <div className="sticky top-0 z-10 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 p-2">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2">
            <Link href="/quran">
              <Button variant="ghost" size="sm" data-testid="button-text-mode">
                <FileText className="w-4 h-4 mr-1" />
                {t("textMode")}
              </Button>
            </Link>
            
            <Select onValueChange={handleSurahSelect} value="">
              <SelectTrigger className="w-40 h-8 text-xs" data-testid="select-surah">
                <SelectValue placeholder={currentSurah ? `${currentSurah.surah}. ${currentSurah.arabicName}` : t("goToSurah")} />
              </SelectTrigger>
              <SelectContent className="max-h-64">
                {SURAH_PAGES.map((s) => (
                  <SelectItem key={s.surah} value={s.surah.toString()}>
                    {s.surah}. {s.arabicName} - {s.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              onClick={handleZoomOut}
              disabled={mushafZoom <= MIN_ZOOM}
              data-testid="button-zoom-out"
            >
              <ZoomOut className="w-4 h-4" />
            </Button>
            <span className="text-xs text-muted-foreground w-12 text-center">{zoomPercent}%</span>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleZoomIn}
              disabled={mushafZoom >= MAX_ZOOM}
              data-testid="button-zoom-in"
            >
              <ZoomIn className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleResetZoom}
              data-testid="button-reset-zoom"
            >
              <RotateCcw className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      <div 
        ref={containerRef}
        className="flex-1 overflow-auto flex items-start justify-center p-4"
        style={{ backgroundColor: "#1a1814" }}
      >
        <div 
          className="relative transition-transform duration-200 origin-top"
          style={{ transform: `scale(${mushafZoom})` }}
        >
          {!imageLoaded && !imageError && (
            <Skeleton className="w-[400px] h-[600px] md:w-[500px] md:h-[750px] rounded-lg" />
          )}
          {imageError ? (
            <div className="w-[400px] h-[600px] md:w-[500px] md:h-[750px] flex items-center justify-center bg-muted rounded-lg">
              <p className="text-muted-foreground">{t("error")}</p>
            </div>
          ) : (
            <img
              key={currentPage}
              src={getMushafPageUrl(currentPage)}
              alt={`${t("page")} ${currentPage}`}
              className={`max-w-[400px] md:max-w-[500px] rounded shadow-xl transition-opacity duration-300 ${
                imageLoaded ? "opacity-100" : "opacity-0 absolute"
              }`}
              onLoad={() => setImageLoaded(true)}
              onError={() => setImageError(true)}
              loading="eager"
              data-testid={`mushaf-page-${currentPage}`}
            />
          )}
        </div>
      </div>

      <div className="sticky bottom-0 border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 p-2">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-2 flex-wrap">
          <Button
            variant="outline"
            size="sm"
            onClick={handlePrevPage}
            disabled={!canGoPrev}
            data-testid="button-prev-page"
          >
            {isRTL ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            <span className="hidden sm:inline ml-1">{t("previousPage")}</span>
          </Button>

          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">
              {t("page")} <span className="font-medium text-foreground">{currentPage}</span> / {TOTAL_MUSHAF_PAGES}
            </span>
            <Input
              type="number"
              min={1}
              max={TOTAL_MUSHAF_PAGES}
              value={inputPage}
              onChange={(e) => setInputPage(e.target.value)}
              onKeyDown={handlePageInput}
              placeholder="#"
              className="w-16 h-8 text-center text-sm"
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
            <span className="hidden sm:inline mr-1">{t("nextPage")}</span>
            {isRTL ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          </Button>
        </div>
      </div>
    </div>
  );
}
