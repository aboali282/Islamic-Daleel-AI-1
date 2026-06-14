---
name: Verse-by-verse audio architecture
description: How verse-level audio works in Daleel — API, recitation ID mapping, and callback pattern
---

## Verse Audio API
- Endpoint: `GET /api/quran/verse-audio/:recitationId/:surahNumber`
- Proxies `https://api.quran.com/api/v4/recitations/{id}/by_chapter/{surah}`
- Returns `{ audio_files: [{verse_key: "1:1", url: "https://..."}] }`
- URL normalization: `//` → `https://`, relative paths get `https://verses.quran.com/` prefix

## Tafsir API
- Endpoint: `GET /api/quran/tafsir/:surah/:verse`
- Uses Tafsir ID 93 = Al-Tafsir Al-Muyassar (Arabic, clean text)
- HTML tags stripped server-side with regex

## Quran.com Verse Recitation IDs (different from chapter recitation IDs)
| verseRecitationId | Reciter |
|---|---|
| 1 | Abdul Basit Mujawwad (ar.abdulbasitmujawwad) |
| 2 | Abdul Basit Murattal (ar.abdulbasitmurattal) |
| 3 | Sudais |
| 4 | Shatri |
| 5 | Hani Rifai |
| 6 | Husary |
| 7 | Alafasy (ar.alafasy) |
| 8 | Minshawi Mujawwad |
| 9 | Minshawi Murattal |
| 10 | Shuraim |

**Why:** Chapter recitation IDs (used for full surah MP3s) and verse recitation IDs (used for per-verse MP3s) are different numbering schemes on Quran.com, EXCEPT that IDs 3-10 happen to be the same in both systems.

## Callback Pattern for Verse Playback
`playVerseAt` function uses `useRef` (playVerseAtRef) to reference itself inside `audio.addEventListener("ended", ...)` — this breaks the circular dependency where an event listener needs to call back into a function that was just defined.

**How to apply:** Any function that needs to call itself from inside an event listener should use this ref pattern: define the function → store in ref → event listener calls `ref.current?.(...)`.

## Repeat Logic
- `verseRepeat` values: 1, 3, 5, 0 (0 = infinite)
- Tracked via `currentVersePlayCount` ref
- On "ended": if `playCount + 1 < repeat` → replay same verse; else → advance idx

## Reading Progress
- Read from `localStorage.getItem("daleel-reading-history")` 
- Format: `Record<string, { surahs: number[]; versesRead: number }>`
- Keys are date strings; surahs are surah numbers
- Displayed on quran.tsx as ✓ on SurahCard + "X/114 surahs read" counter
