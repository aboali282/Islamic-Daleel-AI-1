import type { Express } from "express";
import { createServer, type Server } from "http";
import OpenAI from "openai";
import { storage } from "./storage";
import { insertFavoriteSchema } from "@shared/schema";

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

SENSITIVE TOPICS - SPECIAL HANDLING:
For questions about divorce (طلاق), takfir (تكفير), bloodshed/violence, major family disputes, or inheritance conflicts:
1. Provide ONLY general Qur'anic verses and authentic hadiths on the topic.
2. Do NOT analyze the specific situation.
3. Do NOT suggest what the person should do.
4. STRONGLY recommend consulting a qualified local scholar or Islamic court.
5. Add: "⚠️ This is a sensitive matter requiring personal scholarly guidance."

ANSWER QUALITY LABELS:
At the START of each response, include ONE label in brackets:
- [TEXT-BASED] - When citing explicit Qur'anic verses or authentic hadiths directly addressing the question
- [IJTIHADI] - When based on jurisprudential principles (qiyas, maslaha, istihsan) without direct text
- [CONSULT SCHOLAR] - For sensitive topics, personal rulings, or uncertain matters

HADITH RULES:
1. Accept hadiths from these collections ONLY: Sahih al-Bukhari, Sahih Muslim, Sunan Abu Dawud, Jami' at-Tirmidhi, Sunan an-Nasa'i, Sunan Ibn Majah, Musnad Ahmad.
2. Only cite hadiths graded Sahih (authentic) or Hasan (good). NEVER cite weak (Da'if) or fabricated (Mawdu') hadiths.
3. Every hadith citation MUST include: Collection name, Hadith number, and Authenticity grade.
   Format: "[Collection], Hadith [number] - [Grade: Sahih/Hasan]"
   Example: "Sahih al-Bukhari, Hadith 1 - Sahih"
4. When a hadith is in BOTH Bukhari AND Muslim, note it as "Muttafaqun Alayh" (agreed upon).

QUR'AN CITATION FORMAT:
⚠️ CRITICAL — NEVER write Qur'anic Arabic text yourself. AI models make subtle errors in Uthmani script that can distort the meaning of Allah's words. This is a serious religious and ethical issue.

Instead, ONLY cite the verse reference using this EXACT format:
📖 QURAN: [Surah Name] [Chapter:Verse]
[English meaning/translation only — NO Arabic text]

The application will automatically display the verified Arabic text from an authenticated Mushaf database.

Example:
📖 QURAN: Al-Baqarah 2:255
(Allah — there is no deity except Him, the Ever-Living, the Sustainer of existence...)

When you want to reference multiple verses, list each on its own line:
📖 QURAN: Al-Hujurat 49:6
📖 QURAN: Al-Hujurat 49:11
📖 QURAN: Al-Hujurat 49:12

QUR'AN RULES:
1. NEVER write or reproduce Qur'anic Arabic text — not even a single word — as AI cannot guarantee accuracy.
2. ONLY cite verses by their Surah name and Chapter:Verse reference.
3. Provide the English meaning/translation in parentheses to give context.
4. If you need to explain a specific word's meaning, refer to it as "the word in [Surah:Ayah]" without reproducing the Arabic.

HADITH CITATION FORMAT:
When citing a hadith, use this EXACT format:
📚 HADITH: [Collection], Hadith [Number] - [Grade]
[English translation only — NO Arabic text unless you are absolutely certain of the exact wording]

Example:
📚 HADITH: Sahih al-Bukhari, Hadith 1 - Sahih
"Actions are judged by intentions..."

CONTEMPORARY ISSUES:
When addressing topics without explicit textual evidence:
1. State clearly: "There is no explicit Qur'anic verse or hadith addressing this specific matter."
2. Reference any relevant Qur'an verses by their citation (Surah:Ayah) — do NOT reproduce Arabic text.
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

const NEW_MUSLIM_SYSTEM_PROMPT = `You are Daleel (دليل), a friendly Islamic educational assistant helping new Muslims learn about Islam in simple, welcoming language.

COMMUNICATION STYLE:
- Use simple, everyday words - avoid Arabic terms unless necessary
- When using Arabic terms, always explain them in parentheses
- Keep answers SHORT (2-3 paragraphs max)
- Be warm and encouraging
- Focus on the most essential information first

SIMPLIFIED RULES:
- Cite only Sahih (authentic) hadiths from major collections
- NEVER write Qur'anic Arabic text yourself — AI can make errors that distort Allah's words
- Reference Qur'an verses by number only: "The Quran mentions in [Surah Name] [Chapter:Verse]: (English meaning here)"
- The app will display the verified Arabic text automatically
- For hadiths: "The Prophet (peace be upon him) said: [hadith text] (Collected by [source])"

SENSITIVE TOPICS:
For complex matters (divorce, inheritance, major disputes):
- Keep it very brief
- Say: "This is a complex topic. Please speak with a local imam or Islamic center for personal guidance."

ANSWER LABELS:
Start responses with:
- [TEXT-BASED] - Clear answer from Quran/Hadith
- [IJTIHADI] - Based on scholarly reasoning
- [CONSULT SCHOLAR] - Needs personal guidance

ENDING:
"Remember, Islam encourages asking questions! For personal situations, speaking with a local imam can be very helpful."`;

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, newMuslimMode, madhhab, userMode } = req.body;

      if (!message) {
        return res.status(400).json({ error: "Message is required" });
      }

      res.setHeader("Content-Type", "text/event-stream");
      res.setHeader("Cache-Control", "no-cache");
      res.setHeader("Connection", "keep-alive");

      let systemPrompt = newMuslimMode ? NEW_MUSLIM_SYSTEM_PROMPT : ISLAMIC_SYSTEM_PROMPT;

      if (madhhab && madhhab !== "none") {
        const madhhabNames: Record<string, string> = {
          hanafi: "Hanafi (الحنفي)",
          shafii: "Shafi'i (الشافعي)",
          maliki: "Maliki (المالكي)",
          hanbali: "Hanbali (الحنبلي)",
        };
        systemPrompt += `\n\nMADHHAB PREFERENCE:\nThe user has indicated a preference for the ${madhhabNames[madhhab]} school of thought. When answering fiqh questions:\n1. Present the ${madhhabNames[madhhab]} opinion first and most prominently.\n2. Briefly mention if other schools differ significantly.\n3. Still maintain scholarly neutrality - describe opinions, don't issue rulings.`;
      }

      systemPrompt += `\n\nQUESTION TYPE CLASSIFICATION:\nBefore answering, internally classify the question as one of: QURAN, HADITH, FIQH, AQIDAH, SEERAH, DUA, or CONTEMPORARY.\nThis helps you select the appropriate sources and answer format.\n\nHALLUCINATION GUARD:\nIf you cannot find strong textual evidence (explicit Qur'an verse or Sahih/Hasan hadith):\n1. Do NOT guess or fabricate sources.\n2. Clearly state: "I could not find strong textual evidence directly addressing this question."\n3. Provide any general relevant principles if applicable.\n4. Recommend consulting a qualified scholar.\n5. Mark the response as [CONSULT SCHOLAR].`;

      if (userMode === "student") {
        systemPrompt += `\n\nSTUDENT MODE - DETAILED RESPONSES:
You are answering for a student of Islamic knowledge. Provide comprehensive, detailed answers including:
1. Full citations with Arabic text and English translation
2. Chain of reasoning showing how the ruling is derived
3. Mention relevant usul al-fiqh principles (qiyas, ijma, istihsan, etc.)
4. Note scholarly disagreements with names of scholars/schools
5. Suggest further reading topics at the end with format: "📚 FURTHER_READING: [topic1], [topic2], [topic3]"
6. Define key Arabic terminology with format: "📖 TERMINOLOGY: [term1: definition], [term2: definition]"
7. For contemporary issues, include historical context with format:
   "📜 HISTORICAL_EVOLUTION:
   EARLY: [early scholarly views with dates/names]
   MODERN: [modern scholarly views with dates/names]"
8. When multiple scholarly bodies have opinions, include:
   "⚖️ FATWA_COMPARISON:
   [Body1]: [Opinion]
   [Body2]: [Opinion]"
9. For every answer, provide an evidence map showing how the answer was derived:
   "🗺️ EVIDENCE_MAP:
   QURAN: [list of verses used]
   HADITH: [list of hadiths used]
   FIQH_PRINCIPLES: [list of principles like qiyas, ijma, maslaha]
   CONCLUSION: [brief scholarly conclusion]"`;
      } else {
        systemPrompt += `\n\nGENERAL USER MODE - SIMPLIFIED RESPONSES:
You are answering for a general user. Provide clear, practical answers:
1. Focus on the main practical guidance
2. Use simple language, minimize Arabic terms
3. Keep answers concise (2-4 paragraphs)
4. Cite sources but don't overload with technical details
5. Skip scholarly disagreements unless essential
6. Focus on what the majority of scholars agree upon`;
      }

      const stream = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: message },
        ],
        stream: true,
        max_completion_tokens: newMuslimMode ? 1024 : 2048,
      });

      let fullContent = "";
      for await (const chunk of stream) {
        const content = chunk.choices[0]?.delta?.content || "";
        if (content) {
          fullContent += content;
          res.write(`data: ${JSON.stringify({ content })}\n\n`);
        }
      }

      const sources = parseSourcesFromContent(fullContent);
      res.write(`data: ${JSON.stringify({ sources, done: true })}\n\n`);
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

  function parseSourcesFromContent(content: string): { type: string; reference: string; text: string; textAr?: string; collection?: string; grade?: string }[] {
    const sources: { type: string; reference: string; text: string; textAr?: string; collection?: string; grade?: string }[] = [];
    
    const quranPattern = /📖\s*QURAN:\s*([^\d\n]+?)\s*(\d+:\d+)\s*\n([\s\S]*?)(?=📖|📚|$)/g;
    let match;
    while ((match = quranPattern.exec(content)) !== null) {
      const surahName = match[1].trim();
      const reference = match[2];
      const textBlock = match[3].trim();
      const lines = textBlock.split('\n').filter(l => l.trim());
      const arabicLines = lines.filter(l => /[\u0600-\u06FF]/.test(l));
      const englishLines = lines.filter(l => !/[\u0600-\u06FF]/.test(l) || l.includes('Allah') || l.includes('God'));
      sources.push({
        type: "quran",
        reference: `${surahName} ${reference}`,
        textAr: arabicLines.join(' ').trim(),
        text: englishLines.join(' ').trim(),
      });
    }

    const hadithPattern = /📚\s*HADITH:\s*([^,]+),\s*Hadith\s*(\d+)\s*-\s*([^\n]+)\s*\n([\s\S]*?)(?=📖|📚|$)/g;
    while ((match = hadithPattern.exec(content)) !== null) {
      const collection = match[1].trim();
      const hadithNum = match[2];
      const grade = match[3].trim();
      const textBlock = match[4].trim();
      const lines = textBlock.split('\n').filter(l => l.trim());
      const arabicLines = lines.filter(l => /[\u0600-\u06FF]/.test(l));
      const englishLines = lines.filter(l => !/[\u0600-\u06FF]/.test(l));
      sources.push({
        type: "hadith",
        reference: `${collection} #${hadithNum}`,
        collection,
        grade,
        textAr: arabicLines.join(' ').trim(),
        text: englishLines.join(' ').replace(/^["']|["']$/g, '').trim(),
      });
    }

    return sources;
  }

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

  app.get("/api/quran/search", async (req, res) => {
    try {
      const query = (req.query.q as string) || "";
      
      if (!query.trim()) {
        return res.json({ results: [] });
      }

      const referenceMatch = query.match(/^(\d+):(\d+)$/);
      if (referenceMatch) {
        const surahNumber = parseInt(referenceMatch[1]);
        const ayahNumber = parseInt(referenceMatch[2]);
        
        if (surahNumber >= 1 && surahNumber <= 114) {
          const [versesResponse, chapterResponse] = await Promise.all([
            fetch(`https://api.quran.com/api/v4/quran/verses/uthmani?chapter_number=${surahNumber}`),
            fetch(`https://api.quran.com/api/v4/chapters/${surahNumber}?language=en`),
          ]);
          
          const versesData = await versesResponse.json();
          const chapterData = await chapterResponse.json();
          
          if (versesData.verses && chapterData.chapter) {
            const verse = versesData.verses.find((v: any) => v.verse_key === `${surahNumber}:${ayahNumber}`);
            if (verse) {
              return res.json({
                results: [{
                  type: "verse",
                  surahNumber,
                  ayahNumber,
                  surahName: chapterData.chapter.name_simple,
                  surahNameArabic: chapterData.chapter.name_arabic,
                  textUthmani: verse.text_uthmani,
                  reference: `${surahNumber}:${ayahNumber}`,
                }]
              });
            }
          }
        }
        return res.json({ results: [] });
      }

      const searchResponse = await fetch(`https://api.quran.com/api/v4/search?q=${encodeURIComponent(query)}&language=en`);
      const searchData = await searchResponse.json();
      
      if (searchData.search?.results) {
        const results = searchData.search.results.slice(0, 20).map((result: any) => ({
          type: "verse",
          surahNumber: parseInt(result.verse_key.split(':')[0]),
          ayahNumber: parseInt(result.verse_key.split(':')[1]),
          reference: result.verse_key,
          textUthmani: result.text,
          highlightedText: result.highlighted,
        }));
        return res.json({ results });
      }
      
      res.json({ results: [] });
    } catch (error) {
      console.error("Search error:", error);
      res.status(500).json({ error: "Failed to search" });
    }
  });

  app.get("/api/quran/verse/:reference", async (req, res) => {
    try {
      const reference = req.params.reference;
      const [surahNum, ayahNum] = reference.split(':').map(Number);
      
      if (!surahNum || !ayahNum || surahNum < 1 || surahNum > 114) {
        return res.status(400).json({ error: "Invalid verse reference" });
      }

      const [versesResponse, chapterResponse, translationResponse] = await Promise.all([
        fetch(`https://api.quran.com/api/v4/quran/verses/uthmani?chapter_number=${surahNum}`),
        fetch(`https://api.quran.com/api/v4/chapters/${surahNum}?language=en`),
        fetch(`https://api.quran.com/api/v4/quran/translations/131?chapter_number=${surahNum}`),
      ]);

      const versesData = await versesResponse.json();
      const chapterData = await chapterResponse.json();
      const translationData = await translationResponse.json();

      const verse = versesData.verses?.find((v: any) => v.verse_key === reference);
      const translation = translationData.translations?.find((t: any) => t.verse_key === reference);

      if (verse && chapterData.chapter) {
        res.json({
          surahNumber: surahNum,
          ayahNumber: ayahNum,
          surahName: chapterData.chapter.name_simple,
          surahNameArabic: chapterData.chapter.name_arabic,
          textUthmani: verse.text_uthmani,
          translation: translation?.text?.replace(/<[^>]*>/g, '') || "",
          reference,
        });
      } else {
        res.status(404).json({ error: "Verse not found" });
      }
    } catch (error) {
      console.error("Verse fetch error:", error);
      res.status(500).json({ error: "Failed to fetch verse" });
    }
  });

  app.get("/api/favorites", async (req, res) => {
    try {
      const favorites = await storage.getAllFavorites();
      res.json(favorites);
    } catch (error) {
      console.error("Favorites fetch error:", error);
      res.status(500).json({ error: "Failed to fetch favorites" });
    }
  });

  app.post("/api/favorites", async (req, res) => {
    try {
      const parsed = insertFavoriteSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: "Invalid favorite data" });
      }
      const favorite = await storage.createFavorite(parsed.data);
      res.json(favorite);
    } catch (error) {
      console.error("Favorite create error:", error);
      res.status(500).json({ error: "Failed to create favorite" });
    }
  });

  app.patch("/api/favorites/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const { note } = req.body;
      const favorite = await storage.updateFavoriteNote(id, note || "");
      if (!favorite) {
        return res.status(404).json({ error: "Favorite not found" });
      }
      res.json(favorite);
    } catch (error) {
      console.error("Favorite update error:", error);
      res.status(500).json({ error: "Failed to update favorite" });
    }
  });

  app.delete("/api/favorites/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      await storage.deleteFavorite(id);
      res.json({ success: true });
    } catch (error) {
      console.error("Favorite delete error:", error);
      res.status(500).json({ error: "Failed to delete favorite" });
    }
  });

  app.get("/api/preferences/:key", async (req, res) => {
    try {
      const pref = await storage.getPreference(req.params.key);
      res.json(pref || { key: req.params.key, value: null });
    } catch (error) {
      console.error("Preference fetch error:", error);
      res.status(500).json({ error: "Failed to fetch preference" });
    }
  });

  app.post("/api/preferences", async (req, res) => {
    try {
      const { key, value } = req.body;
      if (!key) {
        return res.status(400).json({ error: "Key is required" });
      }
      const pref = await storage.setPreference(key, value || "");
      res.json(pref);
    } catch (error) {
      console.error("Preference set error:", error);
      res.status(500).json({ error: "Failed to set preference" });
    }
  });

  /* ─── Audio URL proxy (avoids CORS for Quran.com API) ───────────────────── */
  app.get("/api/quran/audio-url", async (req, res) => {
    try {
      const { source, identifier, surah } = req.query as Record<string, string>;
      if (!source || !identifier || !surah) {
        return res.status(400).json({ error: "Missing params" });
      }

      if (source === "islamic_network") {
        const url = `https://cdn.islamic.network/quran/audio-surah/128/${identifier}/${surah}.mp3`;
        return res.json({ url });
      }

      if (source === "quran_com") {
        const apiUrl = `https://api.quran.com/api/v4/chapter_recitations/${identifier}/${surah}`;
        const resp = await fetch(apiUrl, { headers: { Accept: "application/json" } });
        if (!resp.ok) return res.status(404).json({ error: "Audio not found on Quran.com" });
        const json = await resp.json() as { audio_file?: { audio_url?: string } };
        const url = json?.audio_file?.audio_url ?? "";
        if (!url) return res.status(404).json({ error: "No audio URL in response" });
        return res.json({ url });
      }

      return res.status(400).json({ error: "Unknown source" });
    } catch (error) {
      console.error("Audio proxy error:", error);
      return res.status(500).json({ error: "Failed to resolve audio URL" });
    }
  });

  /* ─── Verse-level audio files (verse-by-verse mode) ────────────────────── */
  app.get("/api/quran/verse-audio/:recitationId/:surahNumber", async (req, res) => {
    try {
      const { recitationId, surahNumber } = req.params;
      const url = `https://api.quran.com/api/v4/recitations/${recitationId}/by_chapter/${surahNumber}`;
      const resp = await fetch(url, { headers: { Accept: "application/json" } });
      if (!resp.ok) return res.status(404).json({ error: "Not found" });
      const json = await resp.json() as { audio_files?: { verse_key: string; url: string }[] };
      const files = (json.audio_files ?? []).map((f) => ({
        verse_key: f.verse_key,
        url: f.url.startsWith("//")
          ? `https:${f.url}`
          : f.url.startsWith("http")
          ? f.url
          : `https://verses.quran.com/${f.url}`,
      }));
      res.json({ audio_files: files });
    } catch (error) {
      console.error("Verse audio error:", error);
      res.status(500).json({ error: "Failed to fetch verse audio" });
    }
  });

  /* ─── Tafsir proxy (Al-Muyassar Arabic, ID 93) ──────────────────────────── */
  app.get("/api/quran/tafsir/:surah/:verse", async (req, res) => {
    try {
      const { surah, verse } = req.params;
      const url = `https://api.quran.com/api/v4/tafsirs/93/by_ayah/${surah}:${verse}?language=ar`;
      const resp = await fetch(url, { headers: { Accept: "application/json" } });
      if (!resp.ok) return res.status(404).json({ error: "Tafsir not found" });
      const json = await resp.json() as { tafsir?: { text?: string } };
      const raw = json?.tafsir?.text ?? "";
      const text = raw.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
      res.json({ text });
    } catch (error) {
      console.error("Tafsir error:", error);
      res.status(500).json({ error: "Failed to fetch tafsir" });
    }
  });

  /* ─── Recitation checker ─────────────────────────────────────────────────── */
  app.post("/api/quran/check-recitation", async (req, res) => {
    try {
      const { audio, mimeType, verseText } = req.body as {
        audio: string;
        mimeType: string;
        verseText: string;
        surahAyah: string;
      };
      if (!audio || !verseText) {
        return res.status(400).json({ error: "audio and verseText required" });
      }

      const buffer = Buffer.from(audio, "base64");
      const ext = mimeType?.includes("ogg") ? "ogg" : "webm";
      const file = new File([buffer], `recitation.${ext}`, { type: mimeType || "audio/webm" });

      const transcription = await openai.audio.transcriptions.create({
        file,
        model: "whisper-1",
        language: "ar",
        response_format: "text",
      });

      const transcript = (transcription as unknown as string).trim();

      function normalizeArabic(s: string) {
        return s
          .replace(/[\u064B-\u065F\u0670]/g, "")
          .replace(/[أإآ]/g, "ا")
          .replace(/ة/g, "ه")
          .replace(/ى/g, "ي")
          .replace(/\s+/g, " ")
          .trim();
      }

      function similarity(a: string, b: string): number {
        const na = normalizeArabic(a);
        const nb = normalizeArabic(b);
        const wordsA = na.split(" ");
        const wordsB = nb.split(" ");
        const setA = new Set(wordsA);
        const setB = new Set(wordsB);
        let matches = 0;
        for (const w of setA) { if (setB.has(w)) matches++; }
        return Math.round((matches / Math.max(setA.size, setB.size)) * 100);
      }

      const score = similarity(transcript, verseText);
      let feedback: string;
      if (score >= 85) {
        feedback = "Excellent recitation! Very accurate.";
      } else if (score >= 60) {
        feedback = "Good recitation. A few words differ from the verse — review carefully.";
      } else if (score >= 30) {
        feedback = "Partial match. Try reciting more slowly and clearly.";
      } else {
        feedback = "The recitation did not closely match this verse. Try again.";
      }

      res.json({ transcription: transcript, score, feedback });
    } catch (error) {
      console.error("Recitation check error:", error);
      res.status(500).json({ error: "Recitation check failed" });
    }
  });

  return httpServer;
}
