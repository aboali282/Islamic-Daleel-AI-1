export interface HisnulDua {
  id: string;
  categoryId: string;
  arabic: string;
  transliteration: string;
  translation: string;
  source: string;
  repeat?: number;
}

export interface HisnulCategory {
  id: string;
  nameAr: string;
  nameEn: string;
  icon: string;
  count: number;
}

export const HISNUL_CATEGORIES: HisnulCategory[] = [
  { id: "morning",   nameAr: "أذكار الصباح",          nameEn: "Morning Adhkar",          icon: "🌅", count: 0 },
  { id: "evening",   nameAr: "أذكار المساء",           nameEn: "Evening Adhkar",          icon: "🌆", count: 0 },
  { id: "sleep",     nameAr: "أذكار النوم",            nameEn: "Before Sleep",            icon: "🌙", count: 0 },
  { id: "waking",    nameAr: "أذكار الاستيقاظ",        nameEn: "Upon Waking",             icon: "☀️", count: 0 },
  { id: "prayer",    nameAr: "أذكار بعد الصلاة",       nameEn: "After Prayer",            icon: "🕌", count: 0 },
  { id: "mosque",    nameAr: "أذكار المسجد",           nameEn: "Mosque Duas",             icon: "🏛️", count: 0 },
  { id: "food",      nameAr: "أذكار الطعام",           nameEn: "Food & Eating",           icon: "🍽️", count: 0 },
  { id: "travel",    nameAr: "أذكار السفر",            nameEn: "Travel",                  icon: "✈️", count: 0 },
  { id: "distress",  nameAr: "أدعية الهم والحزن",      nameEn: "Distress & Anxiety",      icon: "🤲", count: 0 },
  { id: "general",   nameAr: "أدعية عامة",             nameEn: "General Supplications",   icon: "📿", count: 0 },
];

export const HISNUL_DUAS: HisnulDua[] = [
  // ─── Morning ───────────────────────────────────────────────────────────────
  {
    id: "m1", categoryId: "morning",
    arabic: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ",
    transliteration: "Asbahna wa asbahal mulku lillah, walhamdu lillah, la ilaha illallahu wahdahu la sharika lah",
    translation: "We have entered the morning and all dominion belongs to Allah. All praise is for Allah. None has the right to be worshipped except Allah, alone, without partner.",
    source: "Abu Dawud 4/317"
  },
  {
    id: "m2", categoryId: "morning",
    arabic: "اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ",
    transliteration: "Allahumma bika asbahna, wa bika amsayna, wa bika nahya, wa bika namutu, wa ilaykan-nushur",
    translation: "O Allah, by Your leave we have reached the morning and by Your leave we have reached the evening, by Your leave we live and die, and unto You is the resurrection.",
    source: "At-Tirmidhi 5/466"
  },
  {
    id: "m3", categoryId: "morning",
    arabic: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ",
    transliteration: "Allahumma anta rabbi la ilaha illa ant, khalaqtani wa ana abduk, wa ana 'ala 'ahdika wa wa'dika mastata't",
    translation: "O Allah, You are my Lord. None has the right to be worshipped except You. You created me and I am Your servant, and I abide by Your covenant and promise as best I can.",
    source: "Al-Bukhari 7/150 — Sayyid al-Istighfar"
  },
  {
    id: "m4", categoryId: "morning",
    arabic: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",
    transliteration: "Subhanallahi wa bihamdih",
    translation: "Glory and praise be to Allah.",
    source: "Muslim 4/2071",
    repeat: 100
  },
  {
    id: "m5", categoryId: "morning",
    arabic: "اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي",
    transliteration: "Allahumma 'afini fi badani, Allahumma 'afini fi sam'i, Allahumma 'afini fi basari",
    translation: "O Allah, grant me health in my body. O Allah, grant me health in my hearing. O Allah, grant me health in my sight.",
    source: "Abu Dawud 4/324"
  },
  // ─── Evening ────────────────────────────────────────────────────────────────
  {
    id: "e1", categoryId: "evening",
    arabic: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ",
    transliteration: "Amsayna wa amsal mulku lillah, walhamdu lillah, la ilaha illallahu wahdahu la sharika lah",
    translation: "We have entered the evening and the kingdom belongs to Allah. All praise is for Allah. None has the right to be worshipped except Allah, alone, without partner.",
    source: "Abu Dawud 4/317"
  },
  {
    id: "e2", categoryId: "evening",
    arabic: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ",
    transliteration: "A'udhu bikalimatillahit-tammati min sharri ma khalaq",
    translation: "I seek refuge in the perfect words of Allah from the evil of what He has created.",
    source: "Muslim 4/2080",
    repeat: 3
  },
  {
    id: "e3", categoryId: "evening",
    arabic: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ",
    transliteration: "Bismillahil-ladhi la yadurru ma'asmihi shay'un fil-ardi wa la fis-sama'i wa huwas-sami'ul-'alim",
    translation: "In the Name of Allah, with Whose Name nothing on earth or in heaven can cause harm, and He is the All-Hearing, All-Knowing.",
    source: "Abu Dawud 4/323",
    repeat: 3
  },
  // ─── Sleep ──────────────────────────────────────────────────────────────────
  {
    id: "s1", categoryId: "sleep",
    arabic: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",
    transliteration: "Bismika Allahumma amutu wa ahya",
    translation: "In Your Name O Allah, I die and I live.",
    source: "Al-Bukhari 11/113"
  },
  {
    id: "s2", categoryId: "sleep",
    arabic: "اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ",
    transliteration: "Allahumma qini 'adhabaka yawma tab'athu 'ibadak",
    translation: "O Allah, protect me from Your punishment on the Day You resurrect Your servants.",
    source: "Abu Dawud 4/311",
    repeat: 3
  },
  {
    id: "s3", categoryId: "sleep",
    arabic: "سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَسْتَغْفِرُكَ وَأَتُوبُ إِلَيْكَ",
    transliteration: "Subhanakal-lahumma wa bihamdik, ash-hadu an la ilaha illa anta, astaghfiruka wa atubu ilayk",
    translation: "Glory and praise be to You O Allah. I bear witness that there is none worthy of worship but You. I seek Your forgiveness and turn to You in repentance.",
    source: "At-Tirmidhi 3/153"
  },
  // ─── Waking ─────────────────────────────────────────────────────────────────
  {
    id: "w1", categoryId: "waking",
    arabic: "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ",
    transliteration: "Alhamdu lillahil-ladhi ahyana ba'da ma amatana wa ilayhin-nushur",
    translation: "All praise is for Allah Who gave us life after having taken it from us, and unto Him is the resurrection.",
    source: "Al-Bukhari 11/113"
  },
  {
    id: "w2", categoryId: "waking",
    arabic: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
    transliteration: "La ilaha illallahu wahdahu la sharika lah, lahul-mulku wa lahul-hamd wa huwa 'ala kulli shay'in qadir",
    translation: "None has the right to be worshipped except Allah, alone without partner. To Him belongs all sovereignty and praise, and He is over all things omnipotent.",
    source: "Al-Bukhari 8/86"
  },
  // ─── After Prayer ────────────────────────────────────────────────────────────
  {
    id: "p1", categoryId: "prayer",
    arabic: "أَسْتَغْفِرُ اللَّهَ",
    transliteration: "Astaghfirullah",
    translation: "I seek the forgiveness of Allah.",
    source: "Muslim 1/414",
    repeat: 3
  },
  {
    id: "p2", categoryId: "prayer",
    arabic: "اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ ذَا الْجَلَالِ وَالْإِكْرَامِ",
    transliteration: "Allahumma antas-salam wa minkas-salam, tabarakta dhal-jalali wal-ikram",
    translation: "O Allah, You are As-Salam and peace comes from You. Blessed are You, O Owner of majesty and honor.",
    source: "Muslim 1/414"
  },
  {
    id: "p3", categoryId: "prayer",
    arabic: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
    transliteration: "La ilaha illallahu wahdahu la sharika lah, lahul mulku wa lahul hamd wa huwa 'ala kulli shay'in qadir",
    translation: "None has the right to be worshipped but Allah alone, Who has no partner. His is the dominion and His is the praise, and He is Able to do all things.",
    source: "Muslim 1/415"
  },
  {
    id: "p4", categoryId: "prayer",
    arabic: "سُبْحَانَ اللَّهِ",
    transliteration: "Subhanallah",
    translation: "Glory be to Allah.",
    source: "Muslim 1/418",
    repeat: 33
  },
  {
    id: "p5", categoryId: "prayer",
    arabic: "الْحَمْدُ لِلَّهِ",
    transliteration: "Alhamdulillah",
    translation: "All praise is for Allah.",
    source: "Muslim 1/418",
    repeat: 33
  },
  {
    id: "p6", categoryId: "prayer",
    arabic: "اللَّهُ أَكْبَرُ",
    transliteration: "Allahu Akbar",
    translation: "Allah is the Greatest.",
    source: "Muslim 1/418",
    repeat: 34
  },
  // ─── Mosque ──────────────────────────────────────────────────────────────────
  {
    id: "mo1", categoryId: "mosque",
    arabic: "اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ",
    transliteration: "Allahumm-aftah li abwaba rahmatik",
    translation: "O Allah, open the gates of Your mercy for me.",
    source: "Muslim 1/494 — Entering the mosque"
  },
  {
    id: "mo2", categoryId: "mosque",
    arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ",
    transliteration: "Allahumma inni as'aluka min fadlik",
    translation: "O Allah, I ask You for Your bounty.",
    source: "Muslim 1/494 — Leaving the mosque"
  },
  // ─── Food ────────────────────────────────────────────────────────────────────
  {
    id: "f1", categoryId: "food",
    arabic: "بِسْمِ اللَّهِ",
    transliteration: "Bismillah",
    translation: "In the Name of Allah.",
    source: "Abu Dawud 3/347 — Before eating"
  },
  {
    id: "f2", categoryId: "food",
    arabic: "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِينَ",
    transliteration: "Alhamdu lillahil-ladhi at'amana wa saqana wa ja'alana muslimin",
    translation: "All praise is for Allah Who fed us and gave us drink and made us Muslims.",
    source: "Abu Dawud 3/369 — After eating"
  },
  {
    id: "f3", categoryId: "food",
    arabic: "بِسْمِ اللَّهِ وَبَرَكَةِ اللَّهِ",
    transliteration: "Bismillahi wa barakatillah",
    translation: "In the Name of Allah and with the blessings of Allah.",
    source: "Abu Dawud 3/347"
  },
  // ─── Travel ──────────────────────────────────────────────────────────────────
  {
    id: "t1", categoryId: "travel",
    arabic: "اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ",
    transliteration: "Allahu akbar (x3), Subhanal-ladhi sakhkhara lana hadha wa ma kunna lahu muqrinin wa inna ila rabbina lamunqalibun",
    translation: "Allah is the Greatest (x3). How perfect is He Who has placed this (transport) at our service, and we ourselves could not have been capable of that, and to our Lord is our final destiny.",
    source: "Abu Dawud 3/34 — When riding a vehicle"
  },
  {
    id: "t2", categoryId: "travel",
    arabic: "اللَّهُمَّ هَوِّنْ عَلَيْنَا سَفَرَنَا هَذَا وَاطْوِ عَنَّا بُعْدَهُ",
    transliteration: "Allahumma hawwin 'alayna safarana hadha watwi 'anna bu'dah",
    translation: "O Allah, make this journey easy for us and make its distance short for us.",
    source: "Muslim 2/978"
  },
  // ─── Distress ────────────────────────────────────────────────────────────────
  {
    id: "d1", categoryId: "distress",
    arabic: "لَا إِلَهَ إِلَّا اللَّهُ الْعَظِيمُ الْحَلِيمُ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ السَّمَوَاتِ وَرَبُّ الْأَرْضِ وَرَبُّ الْعَرْشِ الْكَرِيمِ",
    transliteration: "La ilaha illallahul-'azimul-halim, la ilaha illallahu rabbul-'arshil-'azim, la ilaha illallahu rabbus-samawati wa rabbul-ardi wa rabbul-'arshil-karim",
    translation: "None has the right to be worshipped except Allah, the Mighty, the Forbearing. None has the right to be worshipped except Allah, Lord of the magnificent Throne. None has the right to be worshipped except Allah, Lord of the heavens, Lord of the Earth, and Lord of the honorable Throne.",
    source: "Al-Bukhari 8/154"
  },
  {
    id: "d2", categoryId: "distress",
    arabic: "اللَّهُمَّ إِنِّي عَبْدُكَ، ابْنُ عَبْدِكَ، ابْنُ أَمَتِكَ، نَاصِيَتِي بِيَدِكَ، مَاضٍ فِيَّ حُكْمُكَ، عَدْلٌ فِيَّ قَضَاؤُكَ",
    transliteration: "Allahumma inni 'abduk, ibnu 'abdik, ibnu amatik, nasiyati biyadik, madin fiyya hukmuk, 'adlun fiyya qada'uk",
    translation: "O Allah, I am Your slave, son of Your slave, son of Your female slave. My forelock is in Your hand. Your command over me is forever executed, and Your decree over me is just.",
    source: "Ahmad 1/391 — Dua of distress"
  },
  {
    id: "d3", categoryId: "distress",
    arabic: "حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ",
    transliteration: "Hasbiyallahu la ilaha illa huwa 'alayhi tawakkaltu wa huwa rabbul-'arshil-'azim",
    translation: "Sufficient for me is Allah; there is no deity except Him. On Him I have relied, and He is the Lord of the Great Throne.",
    source: "Abu Dawud 4/321",
    repeat: 7
  },
  {
    id: "d4", categoryId: "distress",
    arabic: "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ",
    transliteration: "Ya Hayyu ya Qayyum, birahmatika astaghith",
    translation: "O Ever-Living One, O Sustainer of all, by Your mercy I seek help.",
    source: "At-Tirmidhi 5/540"
  },
  // ─── General ──────────────────────────────────────────────────────────────────
  {
    id: "g1", categoryId: "general",
    arabic: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
    transliteration: "Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina 'adhaaban-nar",
    translation: "Our Lord, give us good in this world and good in the Hereafter and save us from the punishment of the Fire.",
    source: "Al-Baqarah 2:201"
  },
  {
    id: "g2", categoryId: "general",
    arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ",
    transliteration: "Allahumma inni as'alukal-'afwa wal-'afiyata fid-dunya wal-akhirah",
    translation: "O Allah, I ask You for pardon and well-being in this life and in the Hereafter.",
    source: "Ibn Majah 2/1273"
  },
  {
    id: "g3", categoryId: "general",
    arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَى وَالتُّقَى وَالْعَفَافَ وَالْغِنَى",
    transliteration: "Allahumma inni as'alukal-huda wat-tuqa wal-'afafa wal-ghina",
    translation: "O Allah, I ask You for guidance, piety, chastity, and contentment.",
    source: "Muslim 4/2087"
  },
  {
    id: "g4", categoryId: "general",
    arabic: "اللَّهُمَّ اغْفِرْ لِي وَارْحَمْنِي وَاهْدِنِي وَعَافِنِي وَارْزُقْنِي",
    transliteration: "Allahummagh-fir li war-hamni wah-dini wa 'afini war-zuqni",
    translation: "O Allah, forgive me, have mercy on me, guide me, grant me health, and provide for me.",
    source: "Muslim 4/2073"
  },
  {
    id: "g5", categoryId: "general",
    arabic: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ",
    transliteration: "Subhanallahi wa bihamdih, subhanallahil-'azim",
    translation: "Glory and praise be to Allah. Glory be to Allah, the Magnificent.",
    source: "Al-Bukhari 7/168 — Beloved to Allah, light on tongue, heavy on Scale"
  },
  {
    id: "g6", categoryId: "general",
    arabic: "اللَّهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَى نَبِيِّنَا مُحَمَّدٍ",
    transliteration: "Allahumma salli wa sallim wa barik 'ala nabiyyina Muhammad",
    translation: "O Allah, bestow Your prayers, peace, and blessings upon our Prophet Muhammad.",
    source: "Standard Salawat — Highly recommended"
  },
];

// Populate category counts
HISNUL_CATEGORIES.forEach((cat) => {
  cat.count = HISNUL_DUAS.filter((d) => d.categoryId === cat.id).length;
});
