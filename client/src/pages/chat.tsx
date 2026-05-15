import { useState, useRef, useEffect, useMemo } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useLanguage } from "@/components/language-context";
import { useSettings } from "@/components/settings-context";
import { Send, User, Sparkles, BookOpen, Quote, Loader2, ExternalLink, CheckCircle, AlertTriangle, HelpCircle, Shield, History, Scale, GraduationCap, BookMarked, Map, Star } from "lucide-react";
import { useFavorites } from "@/components/favorites-context";
import type { ChatMessage, Source, AnswerQuality } from "@shared/schema";
import { toHijri } from "@/lib/hijri";
import { getTodaysHadith } from "@/data/hadith-of-day";

interface EvidenceMap {
  quran: string[];
  hadith: string[];
  fiqhPrinciples: string[];
  conclusion: string;
}

interface ParsedContent {
  quality: AnswerQuality | null;
  cleanContent: string;
  isHallucinationGuard: boolean;
  furtherReading: string[];
  terminology: { term: string; definition: string }[];
  historicalEvolution: { early: string; modern: string } | null;
  fatwaComparison: { body: string; opinion: string }[];
  evidenceMap: EvidenceMap | null;
}

function parseContent(content: string): ParsedContent {
  let cleanContent = content;
  let quality: AnswerQuality | null = null;
  let isHallucinationGuard = false;
  let furtherReading: string[] = [];
  let terminology: { term: string; definition: string }[] = [];
  let historicalEvolution: { early: string; modern: string } | null = null;
  let fatwaComparison: { body: string; opinion: string }[] = [];
  let evidenceMap: EvidenceMap | null = null;

  const labels: { pattern: RegExp; quality: AnswerQuality }[] = [
    { pattern: /^\s*\[TEXT-BASED\]\s*/i, quality: "text-based" },
    { pattern: /^\s*\[IJTIHADI\]\s*/i, quality: "ijtihadi" },
    { pattern: /^\s*\[CONSULT SCHOLAR\]\s*/i, quality: "consult-scholar" },
  ];

  for (const { pattern, quality: q } of labels) {
    if (pattern.test(cleanContent)) {
      quality = q;
      cleanContent = cleanContent.replace(pattern, "");
      break;
    }
  }

  const hallucinationPatterns = [
    /could not find strong textual evidence/i,
    /no explicit (qur'?anic|quran) verse or hadith/i,
    /there is no (explicit|direct) (evidence|text)/i,
    /لم أجد دليلاً نصياً/,
  ];

  for (const pattern of hallucinationPatterns) {
    if (pattern.test(cleanContent)) {
      isHallucinationGuard = true;
      break;
    }
  }

  const furtherReadingMatch = cleanContent.match(/📚\s*FURTHER[_\s]?READING:?\s*([^\n]+(?:\n[-•*]\s*[^\n]+)*)/i);
  if (furtherReadingMatch) {
    const rawText = furtherReadingMatch[1].replace(/\n[-•*]\s*/g, ', ');
    furtherReading = rawText.split(/[,;]/).map(s => s.trim().replace(/^[-•*]\s*/, '')).filter(Boolean);
    cleanContent = cleanContent.replace(/📚\s*FURTHER[_\s]?READING:?[^\n]+(?:\n[-•*]\s*[^\n]+)*/gi, '');
  }

  const terminologyMatch = cleanContent.match(/📖\s*TERMINOLOGY:?\s*([^\n]+(?:\n[-•*]\s*[^\n]+)*)/i);
  if (terminologyMatch) {
    const rawText = terminologyMatch[1].replace(/\n[-•*]\s*/g, ', ');
    const terms = rawText.split(/[,;]/).map(s => s.trim());
    terminology = terms.map(t => {
      const parts = t.split(/[:\-–—]/).map(s => s.trim());
      return { term: parts[0] || '', definition: parts.slice(1).join(' ') || '' };
    }).filter(t => t.term && t.term.length > 1);
    cleanContent = cleanContent.replace(/📖\s*TERMINOLOGY:?[^\n]+(?:\n[-•*]\s*[^\n]+)*/gi, '');
  }

  const historyMatch = cleanContent.match(/📜\s*HISTORICAL_EVOLUTION:[\s\S]*?EARLY:?\s*([^\n]+)[\s\S]*?MODERN:?\s*([^\n]+)/i);
  if (historyMatch) {
    historicalEvolution = { early: historyMatch[1].trim().replace(/^[-•*]\s*/, ''), modern: historyMatch[2].trim().replace(/^[-•*]\s*/, '') };
    cleanContent = cleanContent.replace(/📜\s*HISTORICAL_EVOLUTION:[\s\S]*?MODERN:?[^\n]+\n?/gi, '');
  }

  const fatwaMatch = cleanContent.match(/⚖️\s*FATWA_COMPARISON:\s*([\s\S]*?)(?=📖|📚|📜|⚖️|$)/i);
  if (fatwaMatch) {
    const lines = fatwaMatch[1].trim().split('\n').filter(l => l.trim());
    fatwaComparison = lines.map(line => {
      const colonIdx = line.indexOf(':');
      if (colonIdx > 0) {
        return { body: line.slice(0, colonIdx).trim(), opinion: line.slice(colonIdx + 1).trim() };
      }
      return null;
    }).filter((f): f is { body: string; opinion: string } => f !== null);
    cleanContent = cleanContent.replace(/⚖️\s*FATWA_COMPARISON:[\s\S]*?(?=📖|📚|📜|$)/gi, '');
  }

  const evidenceMapMatch = cleanContent.match(/🗺️\s*EVIDENCE[_\s]?MAP:?\s*([\s\S]*?)(?=📖|📚|📜|⚖️|🗺️|\n\n[A-Z]|$)/i);
  if (evidenceMapMatch) {
    const block = evidenceMapMatch[1];
    const quranMatch = block.match(/QURAN:?\s*([^\n]+(?:\n[-•*]\s*[^\n]+)*)/i);
    const hadithMatch = block.match(/HADITH:?\s*([^\n]+(?:\n[-•*]\s*[^\n]+)*)/i);
    const fiqhMatch = block.match(/FIQH[_\s]?PRINCIPLES:?\s*([^\n]+(?:\n[-•*]\s*[^\n]+)*)/i);
    const conclusionMatch = block.match(/CONCLUSION:?\s*([^\n]+)/i);
    
    const parseList = (raw: string | undefined) => {
      if (!raw) return [];
      return raw.replace(/\n[-•*]\s*/g, ', ').split(/[,;]/).map(s => s.trim().replace(/^[-•*]\s*/, '')).filter(s => s.length > 1);
    };
    
    evidenceMap = {
      quran: parseList(quranMatch?.[1]),
      hadith: parseList(hadithMatch?.[1]),
      fiqhPrinciples: parseList(fiqhMatch?.[1]),
      conclusion: conclusionMatch ? conclusionMatch[1].trim() : '',
    };
    cleanContent = cleanContent.replace(/🗺️\s*EVIDENCE[_\s]?MAP:?[\s\S]*?(?=📖|📚|📜|⚖️|\n\n[A-Z]|$)/gi, '');
  }

  return { quality, cleanContent: cleanContent.trim(), isHallucinationGuard, furtherReading, terminology, historicalEvolution, fatwaComparison, evidenceMap };
}

const CHAT_TRANSCRIPT_KEY = "daleel-chat-transcript";

export default function ChatPage() {
  const { t, isRTL } = useLanguage();
  const { newMuslimMode, madhhab, chatHistoryMode, userMode, trackTopic } = useSettings();
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    if (chatHistoryMode === "save") {
      try {
        const saved = localStorage.getItem(CHAT_TRANSCRIPT_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) return parsed;
        }
      } catch {}
    }
    return [];
  });
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (chatHistoryMode === "save" && messages.length > 0) {
      try {
        localStorage.setItem(CHAT_TRANSCRIPT_KEY, JSON.stringify(messages));
      } catch {}
    } else if (chatHistoryMode === "dont-save") {
      localStorage.removeItem(CHAT_TRANSCRIPT_KEY);
    }
  }, [messages, chatHistoryMode]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content: input.trim(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    const topicKeywords = userMessage.content.toLowerCase().match(/(prayer|salah|zakat|fasting|sawm|hajj|quran|hadith|wudu|ablution|marriage|divorce|inheritance|dua|tawhid|shirk|sunnah|fiqh|aqidah|seerah|ramadan|eid|jannah|jahannam|angels|prophet|messenger|imam|madhhab|halal|haram|zakah|pilgrimage|mosque|masjid|صلاة|زكاة|صوم|حج|قرآن|حديث|وضوء|زواج|طلاق|ميراث|دعاء|توحيد|شرك|سنة|فقه|عقيدة|سيرة|رمضان|عيد|جنة|جهنم|ملائكة|نبي|رسول|إمام|مذهب|حلال|حرام)/g);
    if (topicKeywords) {
      topicKeywords.forEach(topic => trackTopic(topic));
    }

    const assistantMessage: ChatMessage = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: "",
    };
    setMessages((prev) => [...prev, assistantMessage]);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input.trim(), newMuslimMode, madhhab, userMode }),
      });

      if (!response.ok) throw new Error("Failed to send message");

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();

      if (reader) {
        let fullContent = "";
        let sources: Source[] = [];
        let buffer = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() || "";

          for (const line of lines) {
            if (line.startsWith("data: ")) {
              try {
                const data = JSON.parse(line.slice(6));
                if (data.content) {
                  fullContent += data.content;
                  setMessages((prev) => {
                    const updated = [...prev];
                    const lastIndex = updated.length - 1;
                    updated[lastIndex] = {
                      ...updated[lastIndex],
                      content: fullContent,
                    };
                    return updated;
                  });
                }
                if (data.sources) {
                  sources = data.sources;
                }
                if (data.done) {
                  setMessages((prev) => {
                    const updated = [...prev];
                    const lastIndex = updated.length - 1;
                    updated[lastIndex] = {
                      ...updated[lastIndex],
                      sources,
                    };
                    return updated;
                  });
                }
              } catch {
              }
            }
          }
        }

        if (buffer.startsWith("data: ")) {
          try {
            const data = JSON.parse(buffer.slice(6));
            if (data.content) {
              fullContent += data.content;
              setMessages((prev) => {
                const updated = [...prev];
                const lastIndex = updated.length - 1;
                updated[lastIndex] = {
                  ...updated[lastIndex],
                  content: fullContent,
                };
                return updated;
              });
            }
          } catch {
          }
        }
      }
    } catch (error) {
      console.error("Chat error:", error);
      setMessages((prev) => {
        const updated = [...prev];
        const lastIndex = updated.length - 1;
        updated[lastIndex] = {
          ...updated[lastIndex],
          content: t("error"),
        };
        return updated;
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const hijri = useMemo(() => toHijri(), []);
  const todayHadith = useMemo(() => getTodaysHadith(), []);

  const handleExampleClick = (question: string) => {
    setInput(question);
    textareaRef.current?.focus();
  };

  return (
    <div className="flex flex-col h-[calc(100vh-3.5rem)]">
      <ScrollArea className="flex-1 p-4" ref={scrollRef}>
        <div className="max-w-3xl mx-auto space-y-6">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <Sparkles className="w-10 h-10 text-primary" />
              </div>
              <p className="text-xs text-muted-foreground/70 mb-2">
                {isRTL ? hijri.formatted.ar : hijri.formatted.en}
              </p>
              <h1 className="text-2xl font-semibold mb-2">{t("welcome")}</h1>
              <p className="text-muted-foreground mb-5 max-w-md">
                {t("welcomeDesc")}
              </p>

              {/* Hadith of the Day */}
              <div className="w-full max-w-md mb-6">
                <div className="rounded-xl border bg-card/60 backdrop-blur-sm p-4 text-right space-y-2 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground truncate max-w-[55%]">
                      {isRTL ? todayHadith.narrator_ar : todayHadith.narrator_en}
                    </span>
                    <span className="text-xs font-semibold text-primary/80 shrink-0">
                      {isRTL ? "حديث اليوم ✦" : "Hadith of the Day ✦"}
                    </span>
                  </div>
                  <p
                    className="text-base leading-loose"
                    style={{ fontFamily: "'Scheherazade New', serif", lineHeight: 2 }}
                    dir="rtl"
                  >
                    {todayHadith.arabic}
                  </p>
                  {!isRTL && (
                    <p className="text-xs text-muted-foreground text-left italic">
                      {todayHadith.translation_en}
                    </p>
                  )}
                  <p className="text-xs text-muted-foreground/60 text-left">
                    {isRTL ? todayHadith.source_ar : todayHadith.source_en}
                  </p>
                </div>
              </div>
              
              <div className="w-full max-w-md">
                <p className="text-sm text-muted-foreground mb-3">{t("exampleQuestions")}</p>
                <div className="space-y-2">
                  {[t("example1"), t("example2"), t("example3")].map((question, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleExampleClick(question)}
                      className="w-full text-left p-3 rounded-lg border bg-card hover-elevate transition-colors text-sm"
                      data-testid={`button-example-${idx + 1}`}
                    >
                      {question}
                    </button>
                  ))}
                </div>
              </div>

              <p className="text-xs text-muted-foreground mt-8 max-w-sm">
                {t("disclaimer")}
              </p>
            </div>
          ) : (
            messages.map((message) => (
              <MessageBubble key={message.id} message={message} isRTL={isRTL} isLoading={isLoading && message.role === "assistant" && !message.content} />
            ))
          )}
        </div>
      </ScrollArea>

      <div className="border-t bg-background p-4">
        <form onSubmit={handleSubmit} className="max-w-3xl mx-auto">
          <div className="flex gap-2">
            <Textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={t("askQuestion")}
              className="min-h-[52px] max-h-[200px] resize-none"
              disabled={isLoading}
              data-testid="input-chat"
            />
            <Button
              type="submit"
              size="icon"
              disabled={!input.trim() || isLoading}
              className="h-[52px] w-[52px] shrink-0"
              data-testid="button-send"
            >
              {isLoading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <Send className="h-5 w-5" />
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

function AnswerQualityBadge({ quality }: { quality: AnswerQuality }) {
  const { t } = useLanguage();
  
  const config = {
    "text-based": {
      label: t("textBased"),
      icon: CheckCircle,
      variant: "default" as const,
    },
    "ijtihadi": {
      label: t("ijtihadi"),
      icon: AlertTriangle,
      variant: "secondary" as const,
    },
    "consult-scholar": {
      label: t("consultScholar"),
      icon: HelpCircle,
      variant: "outline" as const,
    },
  };

  const { label, icon: Icon, variant } = config[quality];

  return (
    <Badge variant={variant} className="gap-1 mb-2">
      <Icon className="w-3 h-3" />
      {label}
    </Badge>
  );
}

interface ExtendedSource extends Source {
  collection?: string;
  grade?: string;
}

function SourceCard({ source }: { source: ExtendedSource }) {
  const { t } = useLanguage();
  
  const isQuran = source.type === "quran";
  const referenceMatch = source.reference?.match(/(\d+):(\d+)/);
  const surahNumber = isQuran && referenceMatch ? parseInt(referenceMatch[1]) : null;
  const ayahNumber = isQuran && referenceMatch ? parseInt(referenceMatch[2]) : null;
  
  return (
    <Card className={`p-3 border-l-4 ${isQuran ? "border-l-primary" : "border-l-amber-500"}`}>
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <Badge variant="secondary" className="text-xs">
              {isQuran ? t("quranSource") : t("hadithSource")}
            </Badge>
            <span className="text-sm font-medium">{source.reference}</span>
            {source.grade && (
              <Badge variant="outline" className="text-xs">
                {source.grade}
              </Badge>
            )}
          </div>
          {source.textAr && (
            <p className="font-arabic text-lg leading-loose mb-2 text-right" dir="rtl">
              {source.textAr}
            </p>
          )}
          {source.text && (
            <p className="text-sm text-muted-foreground">{source.text}</p>
          )}
        </div>
        <div className="flex flex-col gap-1 shrink-0">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm" className="gap-1" data-testid="button-verify-source">
                <Shield className="w-3 h-3" />
                <span className="hidden sm:inline">{t("verifySource")}</span>
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{t("sourceDetails")}</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid gap-3">
                  <div className="flex justify-between py-2 border-b">
                    <span className="text-muted-foreground">{t("type")}</span>
                    <Badge variant="secondary">{isQuran ? t("quranSource") : t("hadithSource")}</Badge>
                  </div>
                  {isQuran ? (
                    <>
                      <div className="flex justify-between py-2 border-b">
                        <span className="text-muted-foreground">{t("surah")}</span>
                        <span className="font-medium">{surahNumber}</span>
                      </div>
                      <div className="flex justify-between py-2 border-b">
                        <span className="text-muted-foreground">{t("ayah")}</span>
                        <span className="font-medium">{ayahNumber}</span>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex justify-between py-2 border-b">
                        <span className="text-muted-foreground">{t("collection")}</span>
                        <span className="font-medium">{source.collection || source.reference?.split('#')[0]?.trim()}</span>
                      </div>
                      <div className="flex justify-between py-2 border-b">
                        <span className="text-muted-foreground">{t("hadithNumber")}</span>
                        <span className="font-medium">{source.reference?.match(/#(\d+)/)?.[1] || "-"}</span>
                      </div>
                      <div className="flex justify-between py-2 border-b">
                        <span className="text-muted-foreground">{t("grade")}</span>
                        <Badge variant={source.grade?.toLowerCase().includes("sahih") ? "default" : "secondary"}>
                          {source.grade || t("unknown")}
                        </Badge>
                      </div>
                    </>
                  )}
                </div>
                {source.textAr && (
                  <div className="p-3 bg-muted rounded-lg">
                    <p className="font-arabic text-lg leading-loose text-right" dir="rtl">
                      {source.textAr}
                    </p>
                  </div>
                )}
                {source.text && (
                  <p className="text-sm text-muted-foreground">{source.text}</p>
                )}
              </div>
            </DialogContent>
          </Dialog>
          {isQuran && surahNumber && (
            <Link href={`/quran/${surahNumber}?ayah=${ayahNumber}`}>
              <Button variant="ghost" size="sm" className="gap-1 w-full">
                <ExternalLink className="w-3 h-3" />
                <span className="hidden sm:inline">{t("openInQuran")}</span>
              </Button>
            </Link>
          )}
        </div>
      </div>
    </Card>
  );
}

function MessageBubble({ 
  message, 
  isRTL, 
  isLoading 
}: { 
  message: ChatMessage; 
  isRTL: boolean;
  isLoading: boolean;
}) {
  const { t } = useLanguage();
  const { addFavorite, removeFavorite, isFavorite, getFavoriteId } = useFavorites();
  const isUser = message.role === "user";

  const parsed = useMemo(() => parseContent(message.content), [message.content]);
  
  const chatReference = `chat-${message.id}`;
  const favorited = !isUser && isFavorite("chat", chatReference);

  const handleToggleFavorite = () => {
    if (favorited) {
      const id = getFavoriteId("chat", chatReference);
      if (id) removeFavorite(id);
    } else {
      addFavorite({
        type: "chat",
        reference: chatReference,
        textEnglish: parsed.cleanContent.slice(0, 300) + (parsed.cleanContent.length > 300 ? "..." : ""),
      });
    }
  };

  return (
    <div
      className={`flex gap-3 ${isUser ? (isRTL ? "flex-row" : "flex-row-reverse") : (isRTL ? "flex-row-reverse" : "flex-row")}`}
      data-testid={`message-${message.role}-${message.id}`}
    >
      <div
        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
          isUser ? "bg-primary text-primary-foreground" : "bg-accent text-accent-foreground"
        }`}
      >
        {isUser ? <User className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
      </div>

      <div className={`flex-1 max-w-[85%] ${isUser ? (isRTL ? "text-left" : "text-right") : ""}`}>
        <Card className={`p-4 ${isUser ? "bg-primary text-primary-foreground" : "bg-card"}`}>
          {isLoading && !message.content ? (
            <div className="flex items-center gap-2 text-muted-foreground">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span className="text-sm">{t("thinking")}</span>
            </div>
          ) : (
            <>
              {!isUser && parsed.quality && <AnswerQualityBadge quality={parsed.quality} />}
              {!isUser && parsed.isHallucinationGuard && (
                <div className="mb-3 p-3 rounded-lg bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <p className="text-sm text-amber-800 dark:text-amber-200">
                      {t("noEvidenceFound")}
                    </p>
                  </div>
                </div>
              )}
              <div className="prose prose-sm dark:prose-invert max-w-none">
                <p className="whitespace-pre-wrap m-0">{isUser ? message.content : parsed.cleanContent}</p>
              </div>
              {!isUser && !isLoading && (
                <div className="flex justify-end mt-2 pt-2 border-t border-border/50">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleToggleFavorite}
                    className="gap-1"
                    data-testid={`button-favorite-answer-${message.id}`}
                  >
                    <Star className={`w-4 h-4 ${favorited ? "fill-yellow-500 text-yellow-500" : ""}`} />
                    <span className="text-xs">{favorited ? t("favorited") : t("favorite")}</span>
                  </Button>
                </div>
              )}
            </>
          )}
        </Card>

        {!isUser && parsed.historicalEvolution && (
          <Card className="mt-3 p-3 bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
            <div className="flex items-center gap-2 mb-2">
              <History className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-medium text-blue-800 dark:text-blue-200">{t("historicalEvolution")}</span>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex gap-2">
                <Badge variant="outline" className="shrink-0">{t("earlyOpinions")}</Badge>
                <span className="text-muted-foreground">{parsed.historicalEvolution.early}</span>
              </div>
              <div className="flex gap-2">
                <Badge variant="default" className="shrink-0">{t("modernOpinions")}</Badge>
                <span className="text-muted-foreground">{parsed.historicalEvolution.modern}</span>
              </div>
            </div>
          </Card>
        )}

        {!isUser && parsed.fatwaComparison.length > 0 && (
          <Card className="mt-3 p-3 bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800">
            <div className="flex items-center gap-2 mb-2">
              <Scale className="w-4 h-4 text-purple-600" />
              <span className="text-sm font-medium text-purple-800 dark:text-purple-200">{t("fatwaComparison")}</span>
            </div>
            <div className="space-y-2">
              {parsed.fatwaComparison.map((f, idx) => (
                <div key={idx} className="flex gap-2 text-sm">
                  <Badge variant="secondary" className="shrink-0">{f.body}</Badge>
                  <span className="text-muted-foreground">{f.opinion}</span>
                </div>
              ))}
            </div>
          </Card>
        )}

        {!isUser && parsed.evidenceMap && (parsed.evidenceMap.quran.length > 0 || parsed.evidenceMap.hadith.length > 0 || parsed.evidenceMap.fiqhPrinciples.length > 0) && (
          <Card className="mt-3 p-3 bg-indigo-50 dark:bg-indigo-900/20 border-indigo-200 dark:border-indigo-800">
            <div className="flex items-center gap-2 mb-3">
              <Map className="w-4 h-4 text-indigo-600" />
              <span className="text-sm font-medium text-indigo-800 dark:text-indigo-200">{t("evidenceMap")}</span>
            </div>
            <div className="space-y-3">
              {parsed.evidenceMap.quran.length > 0 && (
                <div>
                  <div className="flex items-center gap-1 mb-1">
                    <BookOpen className="w-3 h-3 text-primary" />
                    <span className="text-xs font-medium">{t("quranEvidence")}</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {parsed.evidenceMap.quran.map((v, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs">{v}</Badge>
                    ))}
                  </div>
                </div>
              )}
              {parsed.evidenceMap.hadith.length > 0 && (
                <div>
                  <div className="flex items-center gap-1 mb-1">
                    <Quote className="w-3 h-3 text-primary" />
                    <span className="text-xs font-medium">{t("hadithEvidence")}</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {parsed.evidenceMap.hadith.map((h, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs">{h}</Badge>
                    ))}
                  </div>
                </div>
              )}
              {parsed.evidenceMap.fiqhPrinciples.length > 0 && (
                <div>
                  <div className="flex items-center gap-1 mb-1">
                    <Scale className="w-3 h-3 text-primary" />
                    <span className="text-xs font-medium">{t("fiqhPrinciples")}</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {parsed.evidenceMap.fiqhPrinciples.map((p, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs">{p}</Badge>
                    ))}
                  </div>
                </div>
              )}
              {parsed.evidenceMap.conclusion && (
                <div className="pt-2 border-t border-indigo-200 dark:border-indigo-700">
                  <div className="flex items-center gap-1 mb-1">
                    <CheckCircle className="w-3 h-3 text-primary" />
                    <span className="text-xs font-medium">{t("scholarlyConclusion")}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{parsed.evidenceMap.conclusion}</p>
                </div>
              )}
            </div>
          </Card>
        )}

        {!isUser && parsed.terminology.length > 0 && (
          <Card className="mt-3 p-3 bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800">
            <div className="flex items-center gap-2 mb-2">
              <GraduationCap className="w-4 h-4 text-green-600" />
              <span className="text-sm font-medium text-green-800 dark:text-green-200">{t("terminology")}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {parsed.terminology.map((t, idx) => (
                <div key={idx} className="text-sm">
                  <span className="font-medium">{t.term}</span>
                  {t.definition && <span className="text-muted-foreground">: {t.definition}</span>}
                </div>
              ))}
            </div>
          </Card>
        )}

        {!isUser && parsed.furtherReading.length > 0 && (
          <Card className="mt-3 p-3 bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-800">
            <div className="flex items-center gap-2 mb-2">
              <BookMarked className="w-4 h-4 text-orange-600" />
              <span className="text-sm font-medium text-orange-800 dark:text-orange-200">{t("furtherReading")}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {parsed.furtherReading.map((topic, idx) => (
                <Badge key={idx} variant="outline" className="text-xs">{topic}</Badge>
              ))}
            </div>
          </Card>
        )}

        {message.sources && message.sources.length > 0 && (
          <div className="mt-3 space-y-2">
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <Quote className="w-3 h-3" />
              {t("sources")}
            </p>
            {message.sources.map((source, idx) => (
              <SourceCard key={idx} source={source} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
