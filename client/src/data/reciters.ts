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
}

export const RECITERS: Reciter[] = [

  // ═══════════════════════════════════════════════════════
  //  أحياء — Islamic Network (CDN مباشر، 100% موثوق)
  // ═══════════════════════════════════════════════════════
  {
    id: "afasy",
    nameAr: "مشاري راشد العفاسي",
    nameEn: "Mishary Rashid Al-Afasy",
    country: "الكويت",
    isAlive: true,
    style: "مرتّل",
    styleEn: "Murattal",
    source: "islamic_network",
    identifier: "ar.alafasy",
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
    source: "islamic_network",
    identifier: "ar.abdurrahmanas-sudais",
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
    source: "islamic_network",
    identifier: "ar.mahermuaiqly",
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
    source: "islamic_network",
    identifier: "ar.saoodshuraym",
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
    source: "islamic_network",
    identifier: "ar.saadalghamdi",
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
    source: "islamic_network",
    identifier: "ar.hudhaify",
  },
  {
    id: "ajamy",
    nameAr: "أحمد الأجمي",
    nameEn: "Ahmed Al-Ajmy",
    country: "السعودية",
    isAlive: true,
    style: "مرتّل",
    styleEn: "Murattal",
    source: "islamic_network",
    identifier: "ar.ahmedajamy",
  },
  {
    id: "hanirifai",
    nameAr: "هاني الرفاعي",
    nameEn: "Hani Al-Rifai",
    country: "السعودية",
    isAlive: true,
    style: "مرتّل",
    styleEn: "Murattal",
    source: "islamic_network",
    identifier: "ar.hanirifai",
  },
  {
    id: "ibrahimakhbar",
    nameAr: "إبراهيم الأخضر",
    nameEn: "Ibrahim Al-Akhdar",
    country: "السعودية",
    isAlive: true,
    style: "مرتّل",
    styleEn: "Murattal",
    source: "islamic_network",
    identifier: "ar.ibrahimakhbar",
  },
  {
    id: "basfar",
    nameAr: "عبدالله بصفر",
    nameEn: "Abdullah Basfar",
    country: "السعودية",
    isAlive: true,
    style: "مرتّل",
    styleEn: "Murattal",
    source: "islamic_network",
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
    source: "islamic_network",
    identifier: "ar.shaatree",
  },
  {
    id: "jibreel",
    nameAr: "محمد جبريل",
    nameEn: "Muhammad Jibreel",
    country: "مصر",
    isAlive: true,
    style: "مرتّل",
    styleEn: "Murattal",
    source: "islamic_network",
    identifier: "ar.muhammadjibreel",
  },
  {
    id: "faresabbad",
    nameAr: "فارس عباد",
    nameEn: "Fares Abbad",
    country: "الجزائر",
    isAlive: true,
    style: "مرتّل",
    styleEn: "Murattal",
    source: "islamic_network",
    identifier: "ar.faresabbad",
  },

  // ═══════════════════════════════════════════════════════
  //  أحياء — Quran.com (معرّفات مُختبَرة وصحيحة)
  // ═══════════════════════════════════════════════════════
  {
    id: "dosari",
    nameAr: "ياسر الدوسري",
    nameEn: "Yasser Al-Dosari",
    country: "السعودية",
    isAlive: true,
    style: "مرتّل",
    styleEn: "Murattal",
    source: "quran_com",
    identifier: "174",
    featured: true,
  },
  {
    id: "jaleel",
    nameAr: "خالد الجليل",
    nameEn: "Khalid Al-Jaleel",
    country: "السعودية",
    isAlive: true,
    style: "مرتّل",
    styleEn: "Murattal",
    source: "quran_com",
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
    source: "quran_com",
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
    source: "quran_com",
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
    source: "quran_com",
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
    source: "quran_com",
    identifier: "11",
  },

  // ═══════════════════════════════════════════════════════
  //  متوفون — Islamic Network
  // ═══════════════════════════════════════════════════════
  {
    id: "basit_murattal",
    nameAr: "عبدالباسط عبدالصمد — مرتّل",
    nameEn: "Abdul Basit Abdul Samad — Murattal",
    country: "مصر",
    isAlive: false,
    style: "مرتّل",
    styleEn: "Murattal",
    source: "islamic_network",
    identifier: "ar.abdulbasitmurattal",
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
    source: "islamic_network",
    identifier: "ar.abdulbasitmujawwad",
  },
  {
    id: "husary",
    nameAr: "محمود خليل الحصري — مرتّل",
    nameEn: "Mahmoud Khalil Al-Husary — Murattal",
    country: "مصر",
    isAlive: false,
    style: "مرتّل",
    styleEn: "Murattal",
    source: "islamic_network",
    identifier: "ar.husary",
    featured: true,
  },
  {
    id: "husary_mujawwad",
    nameAr: "محمود خليل الحصري — مجوّد",
    nameEn: "Mahmoud Khalil Al-Husary — Mujawwad",
    country: "مصر",
    isAlive: false,
    style: "مجوّد",
    styleEn: "Mujawwad",
    source: "islamic_network",
    identifier: "ar.husarymujawwad",
  },
  {
    id: "minshawi",
    nameAr: "محمد صديق المنشاوي — مرتّل",
    nameEn: "Muhammad Siddiq Al-Minshawi — Murattal",
    country: "مصر",
    isAlive: false,
    style: "مرتّل",
    styleEn: "Murattal",
    source: "islamic_network",
    identifier: "ar.minshawi",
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
    source: "islamic_network",
    identifier: "ar.minshawimujawwad",
  },
  {
    id: "ayyoub",
    nameAr: "محمد أيوب",
    nameEn: "Muhammad Ayyoub",
    country: "السعودية",
    isAlive: false,
    style: "مرتّل",
    styleEn: "Murattal",
    source: "islamic_network",
    identifier: "ar.muhammadayyoub",
  },

  // ═══════════════════════════════════════════════════════
  //  متوفون — Quran.com (معرّفات مُختبَرة)
  // ═══════════════════════════════════════════════════════
  {
    id: "alijaber",
    nameAr: "علي جابر",
    nameEn: "Ali Jaber",
    country: "مصر",
    isAlive: false,
    style: "مرتّل",
    styleEn: "Murattal",
    source: "quran_com",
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
    source: "quran_com",
    identifier: "15",
  },

  // ═══════════════════════════════════════════════════════
  //  رواية ورش عن نافع (Islamic Network — موثوق)
  // ═══════════════════════════════════════════════════════
  {
    id: "warsh",
    nameAr: "رواية ورش عن نافع",
    nameEn: "Warsh 'an Nafi'",
    country: "المدينة المنورة",
    isAlive: false,
    style: "مرتّل",
    styleEn: "Murattal",
    source: "islamic_network",
    identifier: "ar.warsh",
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
