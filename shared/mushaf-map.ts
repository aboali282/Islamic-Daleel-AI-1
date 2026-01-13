export const TOTAL_MUSHAF_PAGES = 604;

export type SurahPageInfo = {
  surah: number;
  startPage: number;
  endPage: number;
  name: string;
  arabicName: string;
};

export const SURAH_PAGES: SurahPageInfo[] = [
  { surah: 1, startPage: 1, endPage: 1, name: "Al-Fatihah", arabicName: "الفاتحة" },
  { surah: 2, startPage: 2, endPage: 49, name: "Al-Baqarah", arabicName: "البقرة" },
  { surah: 3, startPage: 50, endPage: 76, name: "Aal-Imran", arabicName: "آل عمران" },
  { surah: 4, startPage: 77, endPage: 106, name: "An-Nisa", arabicName: "النساء" },
  { surah: 5, startPage: 106, endPage: 127, name: "Al-Ma'idah", arabicName: "المائدة" },
  { surah: 6, startPage: 128, endPage: 150, name: "Al-An'am", arabicName: "الأنعام" },
  { surah: 7, startPage: 151, endPage: 176, name: "Al-A'raf", arabicName: "الأعراف" },
  { surah: 8, startPage: 177, endPage: 186, name: "Al-Anfal", arabicName: "الأنفال" },
  { surah: 9, startPage: 187, endPage: 207, name: "At-Tawbah", arabicName: "التوبة" },
  { surah: 10, startPage: 208, endPage: 221, name: "Yunus", arabicName: "يونس" },
  { surah: 11, startPage: 221, endPage: 235, name: "Hud", arabicName: "هود" },
  { surah: 12, startPage: 235, endPage: 248, name: "Yusuf", arabicName: "يوسف" },
  { surah: 13, startPage: 249, endPage: 255, name: "Ar-Ra'd", arabicName: "الرعد" },
  { surah: 14, startPage: 255, endPage: 261, name: "Ibrahim", arabicName: "إبراهيم" },
  { surah: 15, startPage: 262, endPage: 267, name: "Al-Hijr", arabicName: "الحجر" },
  { surah: 16, startPage: 267, endPage: 281, name: "An-Nahl", arabicName: "النحل" },
  { surah: 17, startPage: 282, endPage: 293, name: "Al-Isra", arabicName: "الإسراء" },
  { surah: 18, startPage: 293, endPage: 304, name: "Al-Kahf", arabicName: "الكهف" },
  { surah: 19, startPage: 305, endPage: 312, name: "Maryam", arabicName: "مريم" },
  { surah: 20, startPage: 312, endPage: 321, name: "Ta-Ha", arabicName: "طه" },
  { surah: 21, startPage: 322, endPage: 331, name: "Al-Anbiya", arabicName: "الأنبياء" },
  { surah: 22, startPage: 332, endPage: 341, name: "Al-Hajj", arabicName: "الحج" },
  { surah: 23, startPage: 342, endPage: 349, name: "Al-Mu'minun", arabicName: "المؤمنون" },
  { surah: 24, startPage: 350, endPage: 359, name: "An-Nur", arabicName: "النور" },
  { surah: 25, startPage: 359, endPage: 366, name: "Al-Furqan", arabicName: "الفرقان" },
  { surah: 26, startPage: 367, endPage: 376, name: "Ash-Shu'ara", arabicName: "الشعراء" },
  { surah: 27, startPage: 377, endPage: 385, name: "An-Naml", arabicName: "النمل" },
  { surah: 28, startPage: 385, endPage: 396, name: "Al-Qasas", arabicName: "القصص" },
  { surah: 29, startPage: 396, endPage: 404, name: "Al-Ankabut", arabicName: "العنكبوت" },
  { surah: 30, startPage: 404, endPage: 410, name: "Ar-Rum", arabicName: "الروم" },
  { surah: 31, startPage: 411, endPage: 414, name: "Luqman", arabicName: "لقمان" },
  { surah: 32, startPage: 415, endPage: 417, name: "As-Sajdah", arabicName: "السجدة" },
  { surah: 33, startPage: 418, endPage: 427, name: "Al-Ahzab", arabicName: "الأحزاب" },
  { surah: 34, startPage: 428, endPage: 434, name: "Saba", arabicName: "سبأ" },
  { surah: 35, startPage: 434, endPage: 440, name: "Fatir", arabicName: "فاطر" },
  { surah: 36, startPage: 440, endPage: 445, name: "Ya-Sin", arabicName: "يس" },
  { surah: 37, startPage: 446, endPage: 452, name: "As-Saffat", arabicName: "الصافات" },
  { surah: 38, startPage: 453, endPage: 458, name: "Sad", arabicName: "ص" },
  { surah: 39, startPage: 458, endPage: 467, name: "Az-Zumar", arabicName: "الزمر" },
  { surah: 40, startPage: 467, endPage: 476, name: "Ghafir", arabicName: "غافر" },
  { surah: 41, startPage: 477, endPage: 482, name: "Fussilat", arabicName: "فصلت" },
  { surah: 42, startPage: 483, endPage: 489, name: "Ash-Shura", arabicName: "الشورى" },
  { surah: 43, startPage: 489, endPage: 495, name: "Az-Zukhruf", arabicName: "الزخرف" },
  { surah: 44, startPage: 496, endPage: 498, name: "Ad-Dukhan", arabicName: "الدخان" },
  { surah: 45, startPage: 499, endPage: 502, name: "Al-Jathiyah", arabicName: "الجاثية" },
  { surah: 46, startPage: 502, endPage: 506, name: "Al-Ahqaf", arabicName: "الأحقاف" },
  { surah: 47, startPage: 507, endPage: 510, name: "Muhammad", arabicName: "محمد" },
  { surah: 48, startPage: 511, endPage: 515, name: "Al-Fath", arabicName: "الفتح" },
  { surah: 49, startPage: 515, endPage: 517, name: "Al-Hujurat", arabicName: "الحجرات" },
  { surah: 50, startPage: 518, endPage: 520, name: "Qaf", arabicName: "ق" },
  { surah: 51, startPage: 520, endPage: 523, name: "Adh-Dhariyat", arabicName: "الذاريات" },
  { surah: 52, startPage: 523, endPage: 525, name: "At-Tur", arabicName: "الطور" },
  { surah: 53, startPage: 526, endPage: 528, name: "An-Najm", arabicName: "النجم" },
  { surah: 54, startPage: 528, endPage: 531, name: "Al-Qamar", arabicName: "القمر" },
  { surah: 55, startPage: 531, endPage: 534, name: "Ar-Rahman", arabicName: "الرحمن" },
  { surah: 56, startPage: 534, endPage: 537, name: "Al-Waqi'ah", arabicName: "الواقعة" },
  { surah: 57, startPage: 537, endPage: 541, name: "Al-Hadid", arabicName: "الحديد" },
  { surah: 58, startPage: 542, endPage: 545, name: "Al-Mujadila", arabicName: "المجادلة" },
  { surah: 59, startPage: 545, endPage: 548, name: "Al-Hashr", arabicName: "الحشر" },
  { surah: 60, startPage: 549, endPage: 551, name: "Al-Mumtahanah", arabicName: "الممتحنة" },
  { surah: 61, startPage: 551, endPage: 552, name: "As-Saff", arabicName: "الصف" },
  { surah: 62, startPage: 553, endPage: 553, name: "Al-Jumu'ah", arabicName: "الجمعة" },
  { surah: 63, startPage: 554, endPage: 554, name: "Al-Munafiqun", arabicName: "المنافقون" },
  { surah: 64, startPage: 555, endPage: 556, name: "At-Taghabun", arabicName: "التغابن" },
  { surah: 65, startPage: 557, endPage: 558, name: "At-Talaq", arabicName: "الطلاق" },
  { surah: 66, startPage: 559, endPage: 560, name: "At-Tahrim", arabicName: "التحريم" },
  { surah: 67, startPage: 561, endPage: 563, name: "Al-Mulk", arabicName: "الملك" },
  { surah: 68, startPage: 564, endPage: 566, name: "Al-Qalam", arabicName: "القلم" },
  { surah: 69, startPage: 566, endPage: 568, name: "Al-Haqqah", arabicName: "الحاقة" },
  { surah: 70, startPage: 568, endPage: 570, name: "Al-Ma'arij", arabicName: "المعارج" },
  { surah: 71, startPage: 570, endPage: 571, name: "Nuh", arabicName: "نوح" },
  { surah: 72, startPage: 572, endPage: 574, name: "Al-Jinn", arabicName: "الجن" },
  { surah: 73, startPage: 574, endPage: 575, name: "Al-Muzzammil", arabicName: "المزمل" },
  { surah: 74, startPage: 575, endPage: 577, name: "Al-Muddaththir", arabicName: "المدثر" },
  { surah: 75, startPage: 577, endPage: 578, name: "Al-Qiyamah", arabicName: "القيامة" },
  { surah: 76, startPage: 578, endPage: 580, name: "Al-Insan", arabicName: "الإنسان" },
  { surah: 77, startPage: 580, endPage: 581, name: "Al-Mursalat", arabicName: "المرسلات" },
  { surah: 78, startPage: 582, endPage: 583, name: "An-Naba", arabicName: "النبأ" },
  { surah: 79, startPage: 583, endPage: 584, name: "An-Nazi'at", arabicName: "النازعات" },
  { surah: 80, startPage: 585, endPage: 585, name: "Abasa", arabicName: "عبس" },
  { surah: 81, startPage: 586, endPage: 586, name: "At-Takwir", arabicName: "التكوير" },
  { surah: 82, startPage: 587, endPage: 587, name: "Al-Infitar", arabicName: "الانفطار" },
  { surah: 83, startPage: 587, endPage: 589, name: "Al-Mutaffifin", arabicName: "المطففين" },
  { surah: 84, startPage: 589, endPage: 590, name: "Al-Inshiqaq", arabicName: "الانشقاق" },
  { surah: 85, startPage: 590, endPage: 591, name: "Al-Buruj", arabicName: "البروج" },
  { surah: 86, startPage: 591, endPage: 591, name: "At-Tariq", arabicName: "الطارق" },
  { surah: 87, startPage: 591, endPage: 592, name: "Al-A'la", arabicName: "الأعلى" },
  { surah: 88, startPage: 592, endPage: 593, name: "Al-Ghashiyah", arabicName: "الغاشية" },
  { surah: 89, startPage: 593, endPage: 594, name: "Al-Fajr", arabicName: "الفجر" },
  { surah: 90, startPage: 594, endPage: 595, name: "Al-Balad", arabicName: "البلد" },
  { surah: 91, startPage: 595, endPage: 595, name: "Ash-Shams", arabicName: "الشمس" },
  { surah: 92, startPage: 595, endPage: 596, name: "Al-Layl", arabicName: "الليل" },
  { surah: 93, startPage: 596, endPage: 596, name: "Ad-Duha", arabicName: "الضحى" },
  { surah: 94, startPage: 596, endPage: 596, name: "Ash-Sharh", arabicName: "الشرح" },
  { surah: 95, startPage: 597, endPage: 597, name: "At-Tin", arabicName: "التين" },
  { surah: 96, startPage: 597, endPage: 597, name: "Al-'Alaq", arabicName: "العلق" },
  { surah: 97, startPage: 598, endPage: 598, name: "Al-Qadr", arabicName: "القدر" },
  { surah: 98, startPage: 598, endPage: 599, name: "Al-Bayyinah", arabicName: "البينة" },
  { surah: 99, startPage: 599, endPage: 599, name: "Az-Zalzalah", arabicName: "الزلزلة" },
  { surah: 100, startPage: 599, endPage: 600, name: "Al-'Adiyat", arabicName: "العاديات" },
  { surah: 101, startPage: 600, endPage: 600, name: "Al-Qari'ah", arabicName: "القارعة" },
  { surah: 102, startPage: 600, endPage: 600, name: "At-Takathur", arabicName: "التكاثر" },
  { surah: 103, startPage: 601, endPage: 601, name: "Al-'Asr", arabicName: "العصر" },
  { surah: 104, startPage: 601, endPage: 601, name: "Al-Humazah", arabicName: "الهمزة" },
  { surah: 105, startPage: 601, endPage: 601, name: "Al-Fil", arabicName: "الفيل" },
  { surah: 106, startPage: 602, endPage: 602, name: "Quraysh", arabicName: "قريش" },
  { surah: 107, startPage: 602, endPage: 602, name: "Al-Ma'un", arabicName: "الماعون" },
  { surah: 108, startPage: 602, endPage: 602, name: "Al-Kawthar", arabicName: "الكوثر" },
  { surah: 109, startPage: 603, endPage: 603, name: "Al-Kafirun", arabicName: "الكافرون" },
  { surah: 110, startPage: 603, endPage: 603, name: "An-Nasr", arabicName: "النصر" },
  { surah: 111, startPage: 603, endPage: 603, name: "Al-Masad", arabicName: "المسد" },
  { surah: 112, startPage: 604, endPage: 604, name: "Al-Ikhlas", arabicName: "الإخلاص" },
  { surah: 113, startPage: 604, endPage: 604, name: "Al-Falaq", arabicName: "الفلق" },
  { surah: 114, startPage: 604, endPage: 604, name: "An-Nas", arabicName: "الناس" },
];

export function getPageForSurah(surahNumber: number): number {
  const info = SURAH_PAGES.find((s) => s.surah === surahNumber);
  return info?.startPage || 1;
}

export function getSurahForPage(page: number): SurahPageInfo | undefined {
  return SURAH_PAGES.find((s) => page >= s.startPage && page <= s.endPage);
}

export function getAllSurahsOnPage(page: number): SurahPageInfo[] {
  return SURAH_PAGES.filter((s) => page >= s.startPage && page <= s.endPage);
}

export function getMushafPageUrl(page: number): string {
  const paddedPage = page.toString().padStart(3, "0");
  return `https://www.mp3quran.net/api/quran_pages_arabic/${paddedPage}.png`;
}
