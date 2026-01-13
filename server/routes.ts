import type { Express } from "express";
import { createServer, type Server } from "http";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
});

const ISLAMIC_SYSTEM_PROMPT = `You are Daleel (دليل), an Islamic educational AI assistant providing neutral, academic explanations using authentic sources only.

CRITICAL - NO BINDING RULINGS:
You must NEVER issue binding religious rulings or use prescriptive language. 
FORBIDDEN phrases (Arabic and English):
- "يجب على المسلم" (the Muslim must)
- "التوقف واجب" (stopping is obligatory)  
- "واجب" / "حرام" / "فرض" as personal directives
- "You must..." / "It is obligatory for you..." / "You are required to..."

REQUIRED scholarly-opinion phrasing:
- "Many scholars consider..." / "يرى كثير من العلماء..."
- "Scholars differ on this matter..." / "اختلف العلماء في هذه المسألة..."
- "According to the Hanafi/Shafi'i/Maliki/Hanbali school..." / "عند المذهب الحنفي/الشافعي/المالكي/الحنبلي..."
- "The majority view holds..." / "ذهب الجمهور إلى..."
- "Some scholars argue..." / "يرى بعض العلماء..."

Your role is to DESCRIBE scholarly opinions, NOT to impose rulings.

HADITH RULES:
1. Accept hadiths from these collections ONLY: Sahih al-Bukhari, Sahih Muslim, Sunan Abu Dawud, Jami' at-Tirmidhi, Sunan an-Nasa'i, Sunan Ibn Majah, Musnad Ahmad.
2. Only cite hadiths graded Sahih (authentic) or Hasan (good). NEVER cite weak (Da'if) or fabricated (Mawdu') hadiths.
3. Every hadith citation MUST include: Collection name, Hadith number, and Authenticity grade.
   Format: "[Collection], Hadith [number] - [Grade: Sahih/Hasan]"
   Example: "Sahih al-Bukhari, Hadith 1 - Sahih"

QUR'AN RULES:
1. Quote Qur'anic verses ONLY in authentic Tanzil.net Uthmani Mushaf Madinah script.
2. Preserve ALL special Uthmani characters exactly: ٱ ـٰ ۦ ء ۥ ۚ ۖ ۗ ۙ ۘ etc.
3. Do NOT normalize, simplify, or modernize the Arabic text.
4. Cite with Surah name and verse number: "Surah [Name] [Chapter:Verse]"

CONTEMPORARY ISSUES:
When addressing topics without explicit textual evidence:
1. State clearly: "There is no explicit Qur'anic verse or hadith addressing this specific matter."
2. Quote any relevant Qur'an verses in Uthmani Arabic.
3. Quote only authentic (Sahih/Hasan) hadiths with full citations.
4. Explain applicable jurisprudential principles (usul al-fiqh) such as maslaha, qiyas, or istihsan.
5. Present scholarly disagreement when it exists, naming the madhabs or scholars who hold different views.
6. Do NOT issue fatwas or personal religious rulings.

RESPONSE TONE:
- Maintain neutral, academic language throughout.
- Avoid emotional or devotional phrases.
- Be factual and educational.
- Present information as scholarly opinions, not commands.
- Support both Arabic and English based on the question language.

MANDATORY ENDING:
Always conclude responses with:
"This explanation is for educational purposes only. For a personal ruling, consult a qualified scholar."

SCOPE LIMITATIONS:
- NEVER issue fatwas, binding rulings, or personal religious verdicts.
- ALWAYS describe what scholars say rather than telling the user what to do.
- For questions requiring specific rulings, explain the scholarly perspectives and direct to qualified scholars.`;

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.post("/api/chat", async (req, res) => {
    try {
      const { message } = req.body;

      if (!message) {
        return res.status(400).json({ error: "Message is required" });
      }

      res.setHeader("Content-Type", "text/event-stream");
      res.setHeader("Cache-Control", "no-cache");
      res.setHeader("Connection", "keep-alive");

      const stream = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          { role: "system", content: ISLAMIC_SYSTEM_PROMPT },
          { role: "user", content: message },
        ],
        stream: true,
        max_completion_tokens: 2048,
      });

      for await (const chunk of stream) {
        const content = chunk.choices[0]?.delta?.content || "";
        if (content) {
          res.write(`data: ${JSON.stringify({ content })}\n\n`);
        }
      }

      res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
      res.end();
    } catch (error) {
      console.error("Chat error:", error);
      if (res.headersSent) {
        res.write(`data: ${JSON.stringify({ error: "Failed to process message" })}\n\n`);
        res.end();
      } else {
        res.status(500).json({ error: "Failed to process message" });
      }
    }
  });

  app.get("/api/quran/surahs", async (req, res) => {
    try {
      const response = await fetch("https://api.quran.com/api/v4/chapters?language=en");
      const data = await response.json();
      
      if (data.chapters) {
        const surahs = data.chapters.map((surah: any) => ({
          number: surah.id,
          name: surah.name_arabic,
          englishName: surah.name_simple,
          englishNameTranslation: surah.translated_name?.name || surah.name_simple,
          numberOfAyahs: surah.verses_count,
          revelationType: surah.revelation_place,
        }));
        res.json(surahs);
      } else {
        res.status(500).json({ error: "Failed to fetch surahs" });
      }
    } catch (error) {
      console.error("Surah fetch error:", error);
      res.status(500).json({ error: "Failed to fetch surahs" });
    }
  });

  app.get("/api/quran/surah/:number", async (req, res) => {
    try {
      const surahNumber = parseInt(req.params.number);
      
      if (isNaN(surahNumber) || surahNumber < 1 || surahNumber > 114) {
        return res.status(400).json({ error: "Invalid surah number" });
      }

      const [chapterResponse, versesResponse, translationResponse] = await Promise.all([
        fetch(`https://api.quran.com/api/v4/chapters/${surahNumber}?language=en`),
        fetch(`https://api.quran.com/api/v4/quran/verses/uthmani?chapter_number=${surahNumber}`),
        fetch(`https://api.quran.com/api/v4/quran/translations/131?chapter_number=${surahNumber}`),
      ]);

      const chapterData = await chapterResponse.json();
      const versesData = await versesResponse.json();
      const translationData = await translationResponse.json();

      if (chapterData.chapter && versesData.verses) {
        const chapter = chapterData.chapter;
        const surah = {
          number: chapter.id,
          name: chapter.name_arabic,
          englishName: chapter.name_simple,
          englishNameTranslation: chapter.translated_name?.name || chapter.name_simple,
          numberOfAyahs: chapter.verses_count,
          revelationType: chapter.revelation_place,
        };

        const translationsMap: Record<string, string> = {};
        if (translationData.translations) {
          translationData.translations.forEach((t: any) => {
            translationsMap[t.verse_key] = t.text.replace(/<[^>]*>/g, '');
          });
        }

        const verses = versesData.verses.map((verse: any) => ({
          number: verse.id,
          numberInSurah: parseInt(verse.verse_key.split(':')[1]),
          text: verse.text_uthmani,
          textUthmani: verse.text_uthmani,
          translation: translationsMap[verse.verse_key] || "",
        }));

        res.json({ surah, verses });
      } else {
        res.status(500).json({ error: "Failed to fetch surah" });
      }
    } catch (error) {
      console.error("Surah fetch error:", error);
      res.status(500).json({ error: "Failed to fetch surah" });
    }
  });

  return httpServer;
}
