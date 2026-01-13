import { useState, useRef, useEffect, useMemo } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/components/language-context";
import { useSettings } from "@/components/settings-context";
import { Send, User, Sparkles, BookOpen, Quote, Loader2, ExternalLink, CheckCircle, AlertTriangle, HelpCircle } from "lucide-react";
import type { ChatMessage, Source, AnswerQuality } from "@shared/schema";

function parseContent(content: string): { quality: AnswerQuality | null; cleanContent: string } {
  let cleanContent = content;
  let quality: AnswerQuality | null = null;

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

  return { quality, cleanContent: cleanContent.trim() };
}

export default function ChatPage() {
  const { t, isRTL } = useLanguage();
  const { newMuslimMode } = useSettings();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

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
        body: JSON.stringify({ message: input.trim(), newMuslimMode }),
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
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                <Sparkles className="w-10 h-10 text-primary" />
              </div>
              <h1 className="text-2xl font-semibold mb-2">{t("welcome")}</h1>
              <p className="text-muted-foreground mb-8 max-w-md">
                {t("welcomeDesc")}
              </p>
              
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

function SourceCard({ source }: { source: Source }) {
  const { t } = useLanguage();
  
  const isQuran = source.type === "quran";
  const surahNumber = isQuran && source.reference ? parseInt(source.reference.split(":")[0]) : null;
  const ayahNumber = isQuran && source.reference ? parseInt(source.reference.split(":")[1]) : null;
  
  return (
    <Card className={`p-3 border-l-4 ${isQuran ? "border-l-primary" : "border-l-amber-500"}`}>
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <Badge variant="secondary" className="text-xs">
              {isQuran ? t("quranSource") : t("hadithSource")}
            </Badge>
            <span className="text-sm font-medium">{source.reference}</span>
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
        {isQuran && surahNumber && (
          <Link href={`/quran/${surahNumber}?ayah=${ayahNumber}`}>
            <Button variant="ghost" size="sm" className="gap-1 shrink-0">
              <ExternalLink className="w-3 h-3" />
              <span className="hidden sm:inline">{t("openInQuran")}</span>
            </Button>
          </Link>
        )}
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
  const isUser = message.role === "user";

  const parsed = useMemo(() => parseContent(message.content), [message.content]);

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
              <div className="prose prose-sm dark:prose-invert max-w-none">
                <p className="whitespace-pre-wrap m-0">{isUser ? message.content : parsed.cleanContent}</p>
              </div>
            </>
          )}
        </Card>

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
