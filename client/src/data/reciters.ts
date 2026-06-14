export type AudioSource = "islamic_network" | "quran_com";

export interface Reciter {
  id: string;
  nameAr: string;
  nameEn: string;
  country: string;
  isAlive: boolean;
  style: "مرتّل" | "مجوّد" | "حدر";
  styleEn: "Murattal" | "Mujawwad" | "Hadr";
  source: AudioSource;
  identifier: string;
  featured?: boolean;
  riwaya?: string;
  riwayaEn?: string;
  qiraatImam?: string;
  isQiraat?: boolean;
  verseRecitationId?: number; // Quran.com verse-level recitation ID (for verse-by-verse mode)
}

// NOTE: Islamic Network CDN returns 403 for most identifiers except:
// ar.alafasy, ar.abdullahbasfar, ar.faresabbad, ar.abdulbasitmurattal, ar.abdulbasitmujawwad
// All others must use quran_com source with verified chapter_recitation IDs.

export const RECITERS: Reciter[] = [

  // ═══════════════════════════════════════════════════════
  //  أحياء
  // ═══════════════════════════════════════════════════════
  {
    id: "afasy",
    nameAr: "مشاري راشد العفاسي",
    nameEn: "Mishary Rashid Al-Afasy",
    country: "الكويت",
    isAlive: true,
    style: "مرتّل",
    styleEn: "Murattal",
    source: "islamic_network",  // ✓ 200 OK
    identifier: "ar.alafasy",
    verseRecitationId: 7,
    featured: true,
  },
  {
    id: "sudais",
    nameAr: "عبدالرحمن السديس",
    nameEn: "Abdul Rahman Al-Sudais",
    country: "السعودية",
    isAlive: true,
    style: "مرتّل",
    styleEn: "Murattal",
    source: "quran_com",  // ✓ ID 3
    identifier: "3",
    verseRecitationId: 3,
    featured: true,
  },
  {
    id: "maher",
    nameAr: "ماهر المعيقلي",
    nameEn: "Maher Al-Muaiqly",
    country: "السعودية",
    isAlive: true,
    style: "مرتّل",
    styleEn: "Murattal",
    source: "quran_com",  // ✓ ID 52
    identifier: "52",
    featured: true,
  },
  {
    id: "shuraim",
    nameAr: "سعود الشريم",
    nameEn: "Saud Al-Shuraim",
    country: "السعودية",
    isAlive: true,
    style: "مرتّل",
    styleEn: "Murattal",
    source: "quran_com",  // ✓ ID 10
    identifier: "10",
    verseRecitationId: 10,
    featured: true,
  },
  {
    id: "ghamdi",
    nameAr: "سعد الغامدي",
    nameEn: "Saad Al-Ghamdi",
    country: "السعودية",
    isAlive: true,
    style: "مرتّل",
    styleEn: "Murattal",
    source: "quran_com",  // ✓ ID 13
    identifier: "13",
    featured: true,
  },
  {
    id: "dosari",
    nameAr: "ياسر الدوسري",
    nameEn: "Yasser Al-Dosari",
    country: "السعودية",
    isAlive: true,
    style: "مرتّل",
    styleEn: "Murattal",
    source: "quran_com",  // ✓ ID 174
    identifier: "174",
    featured: true,
  },
  {
    id: "hudhaify",
    nameAr: "علي الحذيفي",
    nameEn: "Ali Al-Hudhaifi",
    country: "السعودية",
    isAlive: true,
    style: "مرتّل",
    styleEn: "Murattal",
    source: "quran_com",  // ✓ ID 167
    identifier: "167",
  },
  {
    id: "ajamy",
    nameAr: "أحمد الأجمي",
    nameEn: "Ahmed Al-Ajmy",
    country: "السعودية",
    isAlive: true,
    style: "مرتّل",
    styleEn: "Murattal",
    source: "quran_com",  // ✓ ID 19
    identifier: "19",
  },
  {
    id: "hanirifai",
    nameAr: "هاني الرفاعي",
    nameEn: "Hani Al-Rifai",
    country: "السعودية",
    isAlive: true,
    style: "مرتّل",
    styleEn: "Murattal",
    source: "quran_com",  // ✓ ID 5
    identifier: "5",
    verseRecitationId: 5,
  },
  {
    id: "basfar",
    nameAr: "عبدالله بصفر",
    nameEn: "Abdullah Basfar",
    country: "السعودية",
    isAlive: true,
    style: "مرتّل",
    styleEn: "Murattal",
    source: "islamic_network",  // ✓ 200 OK
    identifier: "ar.abdullahbasfar",
  },
  {
    id: "shaatree",
    nameAr: "أبو بكر الشاطري",
    nameEn: "Abu Bakr Al-Shatri",
    country: "السعودية",
    isAlive: true,
    style: "مرتّل",
    styleEn: "Murattal",
    source: "quran_com",  // ✓ ID 4
    identifier: "4",
    verseRecitationId: 4,
  },
  {
    id: "jibreel",
    nameAr: "محمد جبريل",
    nameEn: "Muhammad Jibreel",
    country: "مصر",
    isAlive: true,
    style: "مرتّل",
    styleEn: "Murattal",
    source: "quran_com",  // ✓ ID 169
    identifier: "169",
  },
  {
    id: "faresabbad",
    nameAr: "فارس عباد",
    nameEn: "Fares Abbad",
    country: "الجزائر",
    isAlive: true,
    style: "مرتّل",
    styleEn: "Murattal",
    source: "islamic_network",  // ✓ 200 OK
    identifier: "ar.faresabbad",
  },
  {
    id: "jaleel",
    nameAr: "خالد الجليل",
    nameEn: "Khalid Al-Jaleel",
    country: "السعودية",
    isAlive: true,
    style: "مرتّل",
    styleEn: "Murattal",
    source: "quran_com",  // ✓ ID 170
    identifier: "170",
  },
  {
    id: "qahtani",
    nameAr: "خالد القحطاني",
    nameEn: "Khalid Al-Qahtani",
    country: "السعودية",
    isAlive: true,
    style: "مرتّل",
    styleEn: "Murattal",
    source: "quran_com",  // ✓ ID 166
    identifier: "166",
  },
  {
    id: "juhany",
    nameAr: "عبدالله الجهني",
    nameEn: "Abdullah Al-Juhany",
    country: "السعودية",
    isAlive: true,
    style: "مرتّل",
    styleEn: "Murattal",
    source: "quran_com",  // ✓ ID 162
    identifier: "162",
  },
  {
    id: "baleela",
    nameAr: "بندر بليلة",
    nameEn: "Bandar Baleelah",
    country: "السعودية",
    isAlive: true,
    style: "مرتّل",
    styleEn: "Murattal",
    source: "quran_com",  // ✓ ID 160
    identifier: "160",
  },
  {
    id: "qasim",
    nameAr: "عبدالمحسن القاسم",
    nameEn: "Abdul Muhsin Al-Qasim",
    country: "السعودية",
    isAlive: true,
    style: "مرتّل",
    styleEn: "Murattal",
    source: "quran_com",  // ✓ ID 11
    identifier: "11",
  },

  // ═══════════════════════════════════════════════════════
  //  متوفون
  // ═══════════════════════════════════════════════════════
  {
    id: "basit_murattal",
    nameAr: "عبدالباسط عبدالصمد — مرتّل",
    nameEn: "Abdul Basit Abdul Samad — Murattal",
    country: "مصر",
    isAlive: false,
    style: "مرتّل",
    styleEn: "Murattal",
    source: "islamic_network",  // ✓ 200 OK
    identifier: "ar.abdulbasitmurattal",
    verseRecitationId: 2,
    featured: true,
  },
  {
    id: "basit_mujawwad",
    nameAr: "عبدالباسط عبدالصمد — مجوّد",
    nameEn: "Abdul Basit Abdul Samad — Mujawwad",
    country: "مصر",
    isAlive: false,
    style: "مجوّد",
    styleEn: "Mujawwad",
    source: "islamic_network",  // ✓ 200 OK
    identifier: "ar.abdulbasitmujawwad",
    verseRecitationId: 1,
  },
  {
    id: "husary",
    nameAr: "محمود خليل الحصري — مرتّل",
    nameEn: "Mahmoud Khalil Al-Husary — Murattal",
    country: "مصر",
    isAlive: false,
    style: "مرتّل",
    styleEn: "Murattal",
    source: "quran_com",  // ✓ ID 6
    identifier: "6",
    verseRecitationId: 6,
    featured: true,
  },
  {
    id: "minshawi",
    nameAr: "محمد صديق المنشاوي — مرتّل",
    nameEn: "Muhammad Siddiq Al-Minshawi — Murattal",
    country: "مصر",
    isAlive: false,
    style: "مرتّل",
    styleEn: "Murattal",
    source: "quran_com",  // ✓ ID 9
    identifier: "9",
    verseRecitationId: 9,
    featured: true,
  },
  {
    id: "minshawi_mujawwad",
    nameAr: "محمد صديق المنشاوي — مجوّد",
    nameEn: "Muhammad Siddiq Al-Minshawi — Mujawwad",
    country: "مصر",
    isAlive: false,
    style: "مجوّد",
    styleEn: "Mujawwad",
    source: "quran_com",  // ✓ ID 8
    identifier: "8",
    verseRecitationId: 8,
  },
  {
    id: "ayyoub",
    nameAr: "محمد أيوب",
    nameEn: "Muhammad Ayyoub",
    country: "السعودية",
    isAlive: false,
    style: "مرتّل",
    styleEn: "Murattal",
    source: "quran_com",  // ✓ ID 22
    identifier: "22",
  },
  {
    id: "alijaber",
    nameAr: "علي جابر",
    nameEn: "Ali Jaber",
    country: "مصر",
    isAlive: false,
    style: "مرتّل",
    styleEn: "Murattal",
    source: "quran_com",  // ✓ ID 158
    identifier: "158",
  },
  {
    id: "thubaiti",
    nameAr: "عبدالله الثبيتي",
    nameEn: "Abdullah Al-Thubaiti",
    country: "السعودية",
    isAlive: false,
    style: "مرتّل",
    styleEn: "Murattal",
    source: "quran_com",  // ✓ ID 15
    identifier: "15",
  },

  // ═══════════════════════════════════════════════════════
  //  رواية ورش عن نافع
  // ═══════════════════════════════════════════════════════
  {
    id: "warsh",
    nameAr: "رواية ورش عن نافع — عبدالباسط",
    nameEn: "Warsh 'an Nafi' — Abdul Basit",
    country: "مصر",
    isAlive: false,
    style: "مرتّل",
    styleEn: "Murattal",
    source: "quran_com",  // ✓ ID 54 (abdulbaset_warsh)
    identifier: "54",
    riwaya: "ورش عن نافع",
    riwayaEn: "Warsh 'an Nafi'",
    qiraatImam: "نافع المدني",
    isQiraat: true,
    featured: true,
  },
];

export function getAudioUrl(reciter: Reciter, surahNumber: number): string {
  if (reciter.source === "islamic_network") {
    return `https://cdn.islamic.network/quran/audio-surah/128/${reciter.identifier}/${surahNumber}.mp3`;
  }
  return `https://api.quran.com/api/v4/chapter_recitations/${reciter.identifier}/${surahNumber}`;
}

export const FEATURED_RECITERS = RECITERS.filter(r => r.featured);
