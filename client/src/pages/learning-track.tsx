import { useMemo } from "react";
import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useLanguage } from "@/components/language-context";
import { useSettings, type LearningTopic } from "@/components/settings-context";
import { GraduationCap, BookOpen, Quote, Trash2, Lock, TrendingUp, MessageCircle } from "lucide-react";

const topicRecommendations: Record<string, { quran: string[]; hadith: string[]; topics: string[] }> = {
  prayer: { 
    quran: ["Al-Baqarah 2:43", "Al-Ankabut 29:45", "Al-Ma'un 107:4-5"], 
    hadith: ["Bukhari 528", "Muslim 82"], 
    topics: ["Wudu", "Khushu", "Salah times"] 
  },
  salah: { 
    quran: ["Al-Baqarah 2:43", "Al-Ankabut 29:45"], 
    hadith: ["Bukhari 528", "Muslim 82"], 
    topics: ["Prayer times", "Congregation", "Friday prayer"] 
  },
  fasting: { 
    quran: ["Al-Baqarah 2:183-185", "Al-Baqarah 2:187"], 
    hadith: ["Bukhari 1904", "Muslim 1151"], 
    topics: ["Ramadan", "Voluntary fasting", "Breaking fast"] 
  },
  sawm: { 
    quran: ["Al-Baqarah 2:183-185"], 
    hadith: ["Bukhari 1904"], 
    topics: ["Suhoor", "Iftar", "Tarawih"] 
  },
  zakat: { 
    quran: ["Al-Baqarah 2:43", "At-Tawbah 9:60"], 
    hadith: ["Bukhari 1395", "Muslim 19"], 
    topics: ["Nisab", "Zakat recipients", "Zakat calculation"] 
  },
  hajj: { 
    quran: ["Al-Baqarah 2:196-197", "Al-Hajj 22:27"], 
    hadith: ["Bukhari 1521", "Muslim 1337"], 
    topics: ["Umrah", "Ihram", "Tawaf"] 
  },
  quran: { 
    quran: ["Al-Isra 17:9", "Al-Qamar 54:17"], 
    hadith: ["Bukhari 5027", "Muslim 798"], 
    topics: ["Tajweed", "Tafsir", "Memorization"] 
  },
  hadith: { 
    quran: ["An-Nisa 4:59", "Al-Hashr 59:7"], 
    hadith: ["Bukhari 107", "Muslim 2"], 
    topics: ["Hadith sciences", "Sahih collections", "Hadith grading"] 
  },
  wudu: { 
    quran: ["Al-Ma'idah 5:6"], 
    hadith: ["Bukhari 159", "Muslim 226"], 
    topics: ["Ablution steps", "Nullifiers", "Tayammum"] 
  },
  marriage: { 
    quran: ["An-Nisa 4:1", "Ar-Rum 30:21"], 
    hadith: ["Bukhari 5065", "Muslim 1400"], 
    topics: ["Nikah", "Mahr", "Rights and duties"] 
  },
  dua: { 
    quran: ["Al-Baqarah 2:186", "Ghafir 40:60"], 
    hadith: ["Tirmidhi 3370", "Abu Dawud 1479"], 
    topics: ["Morning/evening adhkar", "Travel dua", "Etiquettes of dua"] 
  },
  tawhid: { 
    quran: ["Al-Ikhlas 112:1-4", "Al-Baqarah 2:255"], 
    hadith: ["Bukhari 7372", "Muslim 93"], 
    topics: ["Names of Allah", "Shirk", "Aqidah"] 
  },
};

export default function LearningTrackPage() {
  const { t, isRTL } = useLanguage();
  const { learningTopics, clearLearningTopics } = useSettings();

  const recommendations = useMemo(() => {
    const result: { quran: string[]; hadith: string[]; topics: string[] } = {
      quran: [],
      hadith: [],
      topics: [],
    };
    
    for (const topic of learningTopics.slice(0, 5)) {
      const recs = topicRecommendations[topic.topic];
      if (recs) {
        result.quran.push(...recs.quran.filter(q => !result.quran.includes(q)));
        result.hadith.push(...recs.hadith.filter(h => !result.hadith.includes(h)));
        result.topics.push(...recs.topics.filter(t => !result.topics.includes(t)));
      }
    }
    
    return {
      quran: result.quran.slice(0, 5),
      hadith: result.hadith.slice(0, 5),
      topics: result.topics.slice(0, 8),
    };
  }, [learningTopics]);

  return (
    <ScrollArea className="h-full">
      <div className="container max-w-4xl mx-auto p-4 space-y-6" dir={isRTL ? "rtl" : "ltr"}>
        <div className="text-center space-y-2">
          <div className="flex items-center justify-center gap-2">
            <GraduationCap className="w-8 h-8 text-primary" />
            <h1 className="text-2xl font-bold">{t("learningTrack")}</h1>
          </div>
          <p className="text-muted-foreground">{t("recommendedReading")}</p>
        </div>

        <Card className="bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-green-800 dark:text-green-200">
              <Lock className="w-4 h-4" />
              <span className="text-sm">{t("privateNote")}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                <CardTitle className="text-lg">{t("yourTopics")}</CardTitle>
              </div>
              {learningTopics.length > 0 && (
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={clearLearningTopics}
                  className="text-destructive hover:text-destructive"
                  data-testid="button-clear-topics"
                >
                  <Trash2 className="w-4 h-4 mr-1" />
                  {t("clearHistory")}
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent>
            {learningTopics.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <MessageCircle className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>{t("noTopicsYet")}</p>
                <Link href="/">
                  <Button variant="outline" className="mt-4" data-testid="link-start-chatting">
                    {t("chat")}
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="flex flex-wrap gap-2">
                {learningTopics.map((topic, idx) => (
                  <Badge 
                    key={idx} 
                    variant={idx < 3 ? "default" : "secondary"}
                    className="capitalize"
                    data-testid={`topic-badge-${topic.topic}`}
                  >
                    {topic.topic} ({topic.count})
                  </Badge>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {learningTopics.length > 0 && (
          <>
            {recommendations.quran.length > 0 && (
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-primary" />
                    <CardTitle className="text-lg">{t("quranEvidence")}</CardTitle>
                  </div>
                  <CardDescription>{t("recommendedReading")}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {recommendations.quran.map((verse, idx) => (
                      <Link key={idx} href={`/quran`}>
                        <div className="p-3 rounded-lg bg-muted hover-elevate cursor-pointer" data-testid={`quran-rec-${idx}`}>
                          <span className="font-medium">{verse}</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {recommendations.hadith.length > 0 && (
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Quote className="w-5 h-5 text-primary" />
                    <CardTitle className="text-lg">{t("hadithEvidence")}</CardTitle>
                  </div>
                  <CardDescription>{t("recommendedReading")}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {recommendations.hadith.map((hadith, idx) => (
                      <div key={idx} className="p-3 rounded-lg bg-muted" data-testid={`hadith-rec-${idx}`}>
                        <span className="font-medium">{hadith}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {recommendations.topics.length > 0 && (
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-primary" />
                    <CardTitle className="text-lg">{t("furtherReading")}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {recommendations.topics.map((topic, idx) => (
                      <Badge key={idx} variant="outline" data-testid={`topic-rec-${idx}`}>
                        {topic}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </>
        )}
      </div>
    </ScrollArea>
  );
}
