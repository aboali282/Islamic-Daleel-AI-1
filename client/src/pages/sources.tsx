import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useLanguage } from "@/components/language-context";
import { BookOpen, BookMarked, Scale, CheckCircle, AlertCircle } from "lucide-react";

export default function SourcesPage() {
  const { t, isRTL } = useLanguage();

  return (
    <ScrollArea className="h-[calc(100vh-3.5rem)]">
      <div className="max-w-4xl mx-auto p-6 space-y-8" dir={isRTL ? "rtl" : "ltr"}>
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold">{t("sourcesTitle")}</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t("sourcesDesc")}
          </p>
        </div>

        <Card data-testid="card-quran-source">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-primary" />
              </div>
              <div>
                <CardTitle>{t("quranSourceTitle")}</CardTitle>
                <CardDescription>{t("quranSourceDesc")}</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-3">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-4 h-4 text-primary mt-1 shrink-0" />
                <div>
                  <p className="font-medium">Tanzil.net - Uthmani Script</p>
                  <p className="text-sm text-muted-foreground">
                    {t("tanzilDesc")}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-4 h-4 text-primary mt-1 shrink-0" />
                <div>
                  <p className="font-medium">{t("mushafMadinah")}</p>
                  <p className="text-sm text-muted-foreground">
                    {t("mushafMadinahDesc")}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-4 h-4 text-primary mt-1 shrink-0" />
                <div>
                  <p className="font-medium">{t("translations")}</p>
                  <p className="text-sm text-muted-foreground">
                    {t("translationsDesc")}
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card data-testid="card-hadith-source">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center">
                <BookMarked className="w-5 h-5 text-amber-600" />
              </div>
              <div>
                <CardTitle>{t("hadithSourceTitle")}</CardTitle>
                <CardDescription>{t("hadithSourceDesc")}</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground mb-4">
              {t("hadithCollectionsIntro")}
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                { name: "Sahih al-Bukhari", ar: "صحيح البخاري", grade: "Sahih" },
                { name: "Sahih Muslim", ar: "صحيح مسلم", grade: "Sahih" },
                { name: "Sunan Abu Dawud", ar: "سنن أبي داود", grade: "Sahih/Hasan" },
                { name: "Jami' at-Tirmidhi", ar: "جامع الترمذي", grade: "Sahih/Hasan" },
                { name: "Sunan an-Nasa'i", ar: "سنن النسائي", grade: "Sahih/Hasan" },
                { name: "Sunan Ibn Majah", ar: "سنن ابن ماجه", grade: "Sahih/Hasan" },
              ].map((collection) => (
                <div key={collection.name} className="flex items-center justify-between p-3 rounded-lg border">
                  <div>
                    <p className="font-medium">{collection.name}</p>
                    <p className="text-sm font-arabic text-muted-foreground">{collection.ar}</p>
                  </div>
                  <Badge variant="secondary">{collection.grade}</Badge>
                </div>
              ))}
            </div>
            <div className="mt-4 p-3 bg-muted/50 rounded-lg">
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-muted-foreground mt-0.5 shrink-0" />
                <p className="text-sm text-muted-foreground">
                  {t("hadithGradeNote")}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card data-testid="card-fiqh-principles">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center">
                <Scale className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <CardTitle>{t("fiqhPrinciplesTitle")}</CardTitle>
                <CardDescription>{t("fiqhPrinciplesDesc")}</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-4">
              <div>
                <h4 className="font-medium mb-2">{t("fourMadhhabsTitle")}</h4>
                <div className="grid gap-2 sm:grid-cols-2">
                  {[
                    { name: "Hanafi", ar: "الحنفي", founder: "Imam Abu Hanifa" },
                    { name: "Maliki", ar: "المالكي", founder: "Imam Malik" },
                    { name: "Shafi'i", ar: "الشافعي", founder: "Imam ash-Shafi'i" },
                    { name: "Hanbali", ar: "الحنبلي", founder: "Imam Ahmad" },
                  ].map((madhhab) => (
                    <div key={madhhab.name} className="p-3 rounded-lg border">
                      <p className="font-medium">{madhhab.name} <span className="font-arabic text-muted-foreground">({madhhab.ar})</span></p>
                      <p className="text-sm text-muted-foreground">{madhhab.founder}</p>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              <div>
                <h4 className="font-medium mb-2">{t("methodologyTitle")}</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                    {t("methodologyPoint1")}
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                    {t("methodologyPoint2")}
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                    {t("methodologyPoint3")}
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                    {t("methodologyPoint4")}
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card data-testid="card-disclaimer">
          <CardContent className="pt-6">
            <div className="flex items-start gap-3 p-4 bg-amber-50 dark:bg-amber-900/20 rounded-lg border border-amber-200 dark:border-amber-800">
              <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-medium text-amber-800 dark:text-amber-200 mb-1">{t("disclaimerTitle")}</h4>
                <p className="text-sm text-amber-700 dark:text-amber-300">
                  {t("disclaimerText")}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </ScrollArea>
  );
}
