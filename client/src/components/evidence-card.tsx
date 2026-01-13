import { Link } from "wouter";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/components/language-context";
import { BookOpen, Heart, ExternalLink } from "lucide-react";
import type { EvidenceCard as EvidenceCardType } from "@shared/schema";

interface EvidenceCardProps {
  evidence: EvidenceCardType;
  onFavorite?: () => void;
  isFavorited?: boolean;
}

export function EvidenceCard({ evidence, onFavorite, isFavorited }: EvidenceCardProps) {
  const { t } = useLanguage();

  if (evidence.type === "quran") {
    return (
      <Card className="p-4 my-3 border-l-4 border-l-primary bg-primary/5" data-testid={`evidence-quran-${evidence.reference}`}>
        <div className="flex items-start justify-between gap-2 mb-2">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">{t("quranSource")}</span>
          </div>
          <Badge variant="secondary" className="text-xs">
            {evidence.reference}
          </Badge>
        </div>
        
        <p className="font-arabic text-lg leading-loose text-right mb-2" dir="rtl">
          {evidence.textArabic}
        </p>
        
        {evidence.textEnglish && (
          <p className="text-sm text-muted-foreground italic">
            {evidence.textEnglish}
          </p>
        )}
        
        <div className="flex items-center gap-2 mt-3">
          {evidence.surahNumber && evidence.ayahNumber && (
            <Link href={`/quran/${evidence.surahNumber}?ayah=${evidence.ayahNumber}`}>
              <Button variant="outline" size="sm" data-testid="button-open-in-quran">
                <ExternalLink className="w-3 h-3 mr-1" />
                {t("openInQuran")}
              </Button>
            </Link>
          )}
          {onFavorite && (
            <Button
              variant="ghost"
              size="icon"
              onClick={onFavorite}
              className={isFavorited ? "text-red-500" : ""}
              data-testid="button-favorite-quran"
            >
              <Heart className={`w-4 h-4 ${isFavorited ? "fill-current" : ""}`} />
            </Button>
          )}
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-4 my-3 border-l-4 border-l-amber-500 bg-amber-500/5" data-testid={`evidence-hadith-${evidence.reference}`}>
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-amber-600" />
          <span className="text-sm font-medium text-amber-600">{t("hadithSource")}</span>
        </div>
        <div className="flex items-center gap-2">
          {evidence.grade && (
            <Badge 
              variant="secondary" 
              className={`text-xs ${evidence.grade === "Sahih" ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700"}`}
            >
              {evidence.grade}
            </Badge>
          )}
        </div>
      </div>
      
      <div className="text-sm text-muted-foreground mb-2">
        {evidence.collection && (
          <span className="font-medium">{evidence.collection}</span>
        )}
        {evidence.hadithNumber && (
          <span> - {t("hadithNumber")} {evidence.hadithNumber}</span>
        )}
      </div>
      
      {evidence.textArabic && (
        <p className="font-arabic text-base leading-loose text-right mb-2" dir="rtl">
          {evidence.textArabic}
        </p>
      )}
      
      {evidence.textEnglish && (
        <p className="text-sm text-muted-foreground italic">
          "{evidence.textEnglish}"
        </p>
      )}
      
      {onFavorite && (
        <div className="flex items-center gap-2 mt-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={onFavorite}
            className={isFavorited ? "text-red-500" : ""}
            data-testid="button-favorite-hadith"
          >
            <Heart className={`w-4 h-4 ${isFavorited ? "fill-current" : ""}`} />
          </Button>
        </div>
      )}
    </Card>
  );
}
