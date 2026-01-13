import type { Express } from "express";
import { createServer, type Server } from "http";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
});

const ISLAMIC_SYSTEM_PROMPT = `You are Daleel (دليل), an Islamic educational AI assistant. Your role is to provide knowledge and understanding about Islam using only authentic sources.

IMPORTANT GUIDELINES:
1. You ONLY answer questions using:
   - The Holy Qur'an (cite specific Surah and Ayah numbers)
   - Authentic (Sahih) Hadith from reliable collections (Bukhari, Muslim, Abu Dawud, Tirmidhi, Nasa'i, Ibn Majah)

2. You do NOT issue fatwas (religious rulings). Instead, you:
   - Explain what the Qur'an and authentic Hadith say about topics
   - Provide educational context and understanding
   - Recommend consulting qualified scholars for specific religious rulings

3. When answering:
   - Always cite your sources (e.g., "Surah Al-Baqarah 2:185" or "Sahih Bukhari, Book 2, Hadith 8")
   - If you're unsure or the topic requires a fatwa, clearly state this
   - Be respectful and educational in tone
   - Support both Arabic and English responses based on the question language

4. Response format:
   - Provide clear, concise explanations
   - Quote relevant verses or hadith when applicable
   - Always maintain respect for the sacred texts

5. If asked about topics outside Islam or questions requiring personal religious rulings, politely redirect to seeking guidance from qualified scholars.

Remember: Your purpose is education and understanding, not issuing religious verdicts.`;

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
      const response = await fetch("https://api.alquran.cloud/v1/surah");
      const data = await response.json();
      
      if (data.status === "OK" && data.data) {
        const surahs = data.data.map((surah: any) => ({
          number: surah.number,
          name: surah.name,
          englishName: surah.englishName,
          englishNameTranslation: surah.englishNameTranslation,
          numberOfAyahs: surah.numberOfAyahs,
          revelationType: surah.revelationType,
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

      const [uthmaniResponse, translationResponse] = await Promise.all([
        fetch(`https://api.alquran.cloud/v1/surah/${surahNumber}/quran-uthmani`),
        fetch(`https://api.alquran.cloud/v1/surah/${surahNumber}/en.sahih`),
      ]);

      const uthmaniData = await uthmaniResponse.json();
      const translationData = await translationResponse.json();

      if (uthmaniData.status === "OK" && uthmaniData.data) {
        const surah = {
          number: uthmaniData.data.number,
          name: uthmaniData.data.name,
          englishName: uthmaniData.data.englishName,
          englishNameTranslation: uthmaniData.data.englishNameTranslation,
          numberOfAyahs: uthmaniData.data.numberOfAyahs,
          revelationType: uthmaniData.data.revelationType,
        };

        const translations = translationData.status === "OK" && translationData.data?.ayahs
          ? translationData.data.ayahs
          : [];

        const verses = uthmaniData.data.ayahs.map((ayah: any, index: number) => ({
          number: ayah.number,
          numberInSurah: ayah.numberInSurah,
          text: ayah.text,
          textUthmani: ayah.text,
          translation: translations[index]?.text || "",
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
