import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useLanguage } from "@/components/language-context";
import { BookOpen, Heart, Moon, Users, Calendar, HelpCircle, ChevronRight, Loader2 } from "lucide-react";
import type { Source } from "@shared/schema";

interface FAQItem {
  id: string;
  question: string;
  questionAr: string;
  category: string;
}

interface FAQAnswer {
  content: string;
  sources: Source[];
}

const faqCategories = [
  { id: "prayer", icon: Moon, label: "Prayer", labelAr: "الصلاة" },
  { id: "fasting", icon: Calendar, label: "Fasting", labelAr: "الصيام" },
  { id: "belief", icon: Heart, label: "Belief", labelAr: "العقيدة" },
  { id: "family", icon: Users, label: "Family", labelAr: "الأسرة" },
  { id: "quran", icon: BookOpen, label: "Qur'an", labelAr: "القرآن" },
];

const faqItems: FAQItem[] = [
  { id: "1", question: "How do I perform wudu (ablution)?", questionAr: "كيف أتوضأ؟", category: "prayer" },
  { id: "2", question: "What are the five daily prayers?", questionAr: "ما هي الصلوات الخمس؟", category: "prayer" },
  { id: "3", question: "What breaks the fast during Ramadan?", questionAr: "ما هي مفسدات الصيام؟", category: "fasting" },
  { id: "4", question: "Who is exempt from fasting?", questionAr: "من يُعفى من الصيام؟", category: "fasting" },
  { id: "5", question: "What are the six pillars of faith (Iman)?", questionAr: "ما هي أركان الإيمان الستة؟", category: "belief" },
  { id: "6", question: "What are the five pillars of Islam?", questionAr: "ما هي أركان الإسلام الخمسة؟", category: "belief" },
  { id: "7", question: "What are the rights of parents in Islam?", questionAr: "ما هي حقوق الوالدين في الإسلام؟", category: "family" },
  { id: "8", question: "What is the etiquette of reciting Qur'an?", questionAr: "ما هي آداب تلاوة القرآن؟", category: "quran" },
];

export default function FAQPage() {
  const { t, language, isRTL } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<string, FAQAnswer>>({});

  const filteredFAQs = selectedCategory
    ? faqItems.filter((item) => item.category === selectedCategory)
    : faqItems;

  const loadAnswer = async (faq: FAQItem) => {
    if (answers[faq.id] || loadingId === faq.id) return;

    setLoadingId(faq.id);
    try {
      const question = language === "ar" ? faq.questionAr : faq.question;
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: question, newMuslimMode: false }),
      });

      if (!response.ok) throw new Error("Failed to fetch answer");

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      let fullContent = "";
      let sources: Source[] = [];

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const text = decoder.decode(value, { stream: true });
          const lines = text.split("\n");

          for (const line of lines) {
            if (line.startsWith("data: ")) {
              try {
                const data = JSON.parse(line.slice(6));
                if (data.content) fullContent += data.content;
                if (data.sources) sources = data.sources;
              } catch {}
            }
          }
        }
      }

      setAnswers((prev) => ({
        ...prev,
        [faq.id]: { content: fullContent, sources },
      }));
    } catch (error) {
      console.error("Error loading FAQ answer:", error);
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <ScrollArea className="h-[calc(100vh-3.5rem)]">
      <div className="max-w-4xl mx-auto p-6 space-y-6" dir={isRTL ? "rtl" : "ltr"}>
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold">{t("faqTitle")}</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t("faqDesc")}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 justify-center">
          <Button
            variant={selectedCategory === null ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory(null)}
            data-testid="button-category-all"
          >
            {t("allTopics")}
          </Button>
          {faqCategories.map((cat) => (
            <Button
              key={cat.id}
              variant={selectedCategory === cat.id ? "default" : "outline"}
              size="sm"
              className="gap-2"
              onClick={() => setSelectedCategory(cat.id)}
              data-testid={`button-category-${cat.id}`}
            >
              <cat.icon className="w-4 h-4" />
              {language === "ar" ? cat.labelAr : cat.label}
            </Button>
          ))}
        </div>

        <Card>
          <CardContent className="pt-6">
            <Accordion type="single" collapsible className="w-full">
              {filteredFAQs.map((faq) => {
                const category = faqCategories.find((c) => c.id === faq.category);
                const answer = answers[faq.id];
                const isLoading = loadingId === faq.id;

                return (
                  <AccordionItem key={faq.id} value={faq.id}>
                    <AccordionTrigger
                      className="text-left hover:no-underline"
                      onClick={() => loadAnswer(faq)}
                      data-testid={`faq-trigger-${faq.id}`}
                    >
                      <div className="flex items-center gap-3 flex-1">
                        {category && (
                          <Badge variant="secondary" className="shrink-0">
                            <category.icon className="w-3 h-3 mr-1" />
                            {language === "ar" ? category.labelAr : category.label}
                          </Badge>
                        )}
                        <span className={language === "ar" ? "font-arabic" : ""}>
                          {language === "ar" ? faq.questionAr : faq.question}
                        </span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent>
                      {isLoading ? (
                        <div className="flex items-center gap-2 py-4 text-muted-foreground">
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>{t("loading")}</span>
                        </div>
                      ) : answer ? (
                        <div className="space-y-4 py-2">
                          <div className="prose prose-sm dark:prose-invert max-w-none">
                            <p className="whitespace-pre-wrap">{answer.content}</p>
                          </div>
                          {answer.sources.length > 0 && (
                            <div className="space-y-2">
                              <p className="text-xs text-muted-foreground font-medium">{t("sources")}</p>
                              {answer.sources.map((source, idx) => (
                                <div
                                  key={idx}
                                  className={`p-3 rounded-lg border ${
                                    source.type === "quran"
                                      ? "border-l-4 border-l-primary"
                                      : "border-l-4 border-l-amber-500"
                                  }`}
                                >
                                  <Badge variant="secondary" className="text-xs mb-2">
                                    {source.type === "quran" ? t("quranSource") : t("hadithSource")}
                                  </Badge>
                                  <span className="text-sm ml-2 font-medium">{source.reference}</span>
                                  {source.textAr && (
                                    <p className="font-arabic text-lg leading-loose mt-2" dir="rtl">
                                      {source.textAr}
                                    </p>
                                  )}
                                  {source.text && (
                                    <p className="text-sm text-muted-foreground mt-1">{source.text}</p>
                                  )}
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      ) : (
                        <p className="text-muted-foreground py-2">{t("clickToLoad")}</p>
                      )}
                    </AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>
          </CardContent>
        </Card>
      </div>
    </ScrollArea>
  );
}
