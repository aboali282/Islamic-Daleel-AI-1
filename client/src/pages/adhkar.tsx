import { useState, useEffect, useCallback } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useLanguage } from "@/components/language-context";
import { Wind, Moon, Sun, Sunset, Star, RotateCcw, BookOpen, Hand } from "lucide-react";

interface Dhikr {
  id: number;
  arabic: string;
  transliteration: string;
  translation_en: string;
  translation_ar: string;
  source_en: string;
  source_ar: string;
  count: number;
  virtue_en?: string;
  virtue_ar?: string;
}

interface Category {
  key: string;
  label_en: string;
  label_ar: string;
  icon: React.ReactNode;
  color: string;
  adhkar: Dhikr[];
}

const categories: Category[] = [
  {
    key: "morning",
    label_en: "Morning Adhkar",
    label_ar: "أذكار الصباح",
    icon: <Sun className="w-4 h-4" />,
    color: "text-amber-500",
    adhkar: [
      {
        id: 1,
        arabic: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ\nاللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ",
        transliteration: "Allahu la ilaha illa Huwal-Hayyul-Qayyum. La ta'khudhuhu sinatun wa la nawm...",
        translation_en: "Allah! There is no god but He, the Living, the Self-subsisting, Eternal. No slumber can seize Him nor sleep...",
        translation_ar: "اللهُ لا إلهَ إلّا هو الحيُّ القيّوم، لا تأخذهُ سِنةٌ ولا نوم...",
        source_en: "Qur'an 2:255 (Ayat al-Kursi)",
        source_ar: "القرآن الكريم - آية الكرسي (2:255)",
        count: 1,
        virtue_en: "Whoever recites it in the morning will be protected until evening.",
        virtue_ar: "من قرأها صباحاً حُفظ حتى المساء.",
      },
      {
        id: 2,
        arabic: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
        transliteration: "Asbahna wa asbahal-mulku lillah, wal-hamdu lillah, la ilaha illallahu wahdahu la sharika lah, lahul-mulku wa lahul-hamd, wa huwa 'ala kulli shay'in qadir.",
        translation_en: "We have entered morning and the kingdom belongs to Allah. All praise is for Allah. None has the right to be worshipped except Allah, alone, without partner. To Him belongs all sovereignty and praise, and He is over all things omnipotent.",
        translation_ar: "أصبحنا وأصبح الملك لله والحمد لله، ولا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير.",
        source_en: "Sahih Muslim no. 2723",
        source_ar: "صحيح مسلم رقم 2723",
        count: 1,
      },
      {
        id: 3,
        arabic: "اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ",
        transliteration: "Allahumma bika asbahna, wa bika amsayna, wa bika nahya, wa bika namutu, wa ilayka-n-nushur.",
        translation_en: "O Allah, by You we enter the morning, by You we enter the evening, by You we live, by You we die, and to You is the final return.",
        translation_ar: "اللهم بك أصبحنا وبك أمسينا وبك نحيا وبك نموت وإليك النشور.",
        source_en: "Sunan Abu Dawud no. 5068 | Sunan at-Tirmidhi no. 3391",
        source_ar: "سنن أبي داود رقم 5068 | سنن الترمذي رقم 3391",
        count: 1,
      },
      {
        id: 4,
        arabic: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ وَأَبُوءُ لَكَ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ",
        transliteration: "Allahumma anta Rabbi la ilaha illa anta, khalaqtani wa ana 'abduka, wa ana 'ala 'ahdika wa wa'dika mastata'tu, a'udhu bika min sharri ma sana'tu, abu'u laka bini'matika 'alayya wa abu'u laka bidhanbi faghfir li fa innahu la yaghfiru-dh-dhunuba illa ant.",
        translation_en: "O Allah, You are my Lord. There is no god but You. You created me and I am your servant. I am upon your covenant and promise as best I can. I seek refuge in You from the evil of what I have done. I acknowledge your favor upon me and I acknowledge my sin, so forgive me for none forgives sins except You.",
        translation_ar: "اللهم أنت ربي لا إله إلا أنت، خلقتني وأنا عبدك، وأنا على عهدك ووعدك ما استطعت، أعوذ بك من شر ما صنعت، أبوء لك بنعمتك علي وأبوء بذنبي فاغفر لي فإنه لا يغفر الذنوب إلا أنت.",
        source_en: "Sahih al-Bukhari no. 6306 (Sayyid al-Istighfar – Master Supplication of Forgiveness)",
        source_ar: "صحيح البخاري رقم 6306 (سيد الاستغفار)",
        count: 1,
        virtue_en: "Whoever says it with certainty in the morning and dies that day will be from the people of Paradise.",
        virtue_ar: "من قالها موقناً في الصباح فمات من يومه دخل الجنة.",
      },
      {
        id: 5,
        arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ",
        transliteration: "Allahumma inni as'alukal-'afiyata fid-dunya wal-akhirah.",
        translation_en: "O Allah, I ask You for well-being in this world and the next.",
        translation_ar: "اللهم إني أسألك العافية في الدنيا والآخرة.",
        source_en: "Sunan Ibn Majah no. 3871 | Sahih",
        source_ar: "سنن ابن ماجه رقم 3871 | صحيح",
        count: 1,
      },
      {
        id: 6,
        arabic: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ",
        transliteration: "Bismillahil-ladhi la yadurru ma'asmihi shay'un fil-ardi wa la fis-sama'i wa huwas-sami'ul-'alim.",
        translation_en: "In the name of Allah, with whose name nothing on earth or in the sky can cause harm, and He is the All-Hearing, the All-Knowing.",
        translation_ar: "بسم الله الذي لا يضر مع اسمه شيء في الأرض ولا في السماء وهو السميع العليم.",
        source_en: "Sunan Abu Dawud no. 5088 | Sahih",
        source_ar: "سنن أبي داود رقم 5088 | صحيح",
        count: 3,
        virtue_en: "Nothing will harm him who says it three times in the morning and evening.",
        virtue_ar: "لم يضره شيء من قالها ثلاث مرات صباحاً ومساءً.",
      },
      {
        id: 7,
        arabic: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",
        transliteration: "Subhanallahi wa bihamdih.",
        translation_en: "Glory be to Allah and praise be to Him.",
        translation_ar: "سبحان الله وبحمده.",
        source_en: "Sahih al-Bukhari no. 6405 | Sahih Muslim no. 2692",
        source_ar: "صحيح البخاري رقم 6405 | صحيح مسلم رقم 2692",
        count: 100,
        virtue_en: "Whoever says it 100 times, his sins will be forgiven even if they are as much as the foam of the sea.",
        virtue_ar: "من قالها مئة مرة غُفرت له ذنوبه وإن كانت مثل زبد البحر.",
      },
      {
        id: 8,
        arabic: "رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا",
        transliteration: "Raditu billahi Rabba, wa bil-Islami dinan, wa bi-Muhammadin sallallahu 'alayhi wa sallama Nabiyya.",
        translation_en: "I am pleased with Allah as my Lord, with Islam as my religion, and with Muhammad (ﷺ) as my Prophet.",
        translation_ar: "رضيت بالله رباً وبالإسلام ديناً وبمحمد صلى الله عليه وسلم نبياً.",
        source_en: "Sunan Abu Dawud no. 5072 | Sahih",
        source_ar: "سنن أبي داود رقم 5072 | صحيح",
        count: 3,
        virtue_en: "It is incumbent upon Allah to please the one who says it.",
        virtue_ar: "حق على الله أن يُرضي من قالها.",
      },
    ],
  },
  {
    key: "evening",
    label_en: "Evening Adhkar",
    label_ar: "أذكار المساء",
    icon: <Sunset className="w-4 h-4" />,
    color: "text-orange-500",
    adhkar: [
      {
        id: 20,
        arabic: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
        transliteration: "Amsayna wa amsal-mulku lillah, wal-hamdu lillah, la ilaha illallahu wahdahu la sharika lah, lahul-mulku wa lahul-hamd, wa huwa 'ala kulli shay'in qadir.",
        translation_en: "We have entered the evening and the kingdom belongs to Allah. All praise is for Allah. None has the right to be worshipped except Allah, alone, without partner. To Him belongs sovereignty and praise, and He is over all things omnipotent.",
        translation_ar: "أمسينا وأمسى الملك لله والحمد لله لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير.",
        source_en: "Sahih Muslim no. 2723",
        source_ar: "صحيح مسلم رقم 2723",
        count: 1,
      },
      {
        id: 21,
        arabic: "اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ",
        transliteration: "Allahumma bika amsayna, wa bika asbahna, wa bika nahya, wa bika namutu, wa ilaykal-masir.",
        translation_en: "O Allah, by You we enter the evening, by You we enter the morning, by You we live, by You we die, and to You is the final return.",
        translation_ar: "اللهم بك أمسينا وبك أصبحنا وبك نحيا وبك نموت وإليك المصير.",
        source_en: "Sunan Abu Dawud no. 5068 | Sahih",
        source_ar: "سنن أبي داود رقم 5068 | صحيح",
        count: 1,
      },
      {
        id: 22,
        arabic: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ وَأَبُوءُ لَكَ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ",
        transliteration: "Allahumma anta Rabbi la ilaha illa anta, khalaqtani wa ana 'abduka...",
        translation_en: "O Allah, You are my Lord. There is no god but You. You created me and I am your servant...",
        translation_ar: "اللهم أنت ربي لا إله إلا أنت، خلقتني وأنا عبدك...",
        source_en: "Sahih al-Bukhari no. 6306 (Sayyid al-Istighfar)",
        source_ar: "صحيح البخاري رقم 6306 (سيد الاستغفار)",
        count: 1,
        virtue_en: "Whoever says it with certainty in the evening and dies that night will be from the people of Paradise.",
        virtue_ar: "من قالها موقناً في المساء فمات من ليلته دخل الجنة.",
      },
      {
        id: 23,
        arabic: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ",
        transliteration: "A'udhu bikalimatillahit-tammati min sharri ma khalaq.",
        translation_en: "I seek refuge in the perfect words of Allah from the evil of what He has created.",
        translation_ar: "أعوذ بكلمات الله التامات من شر ما خلق.",
        source_en: "Sahih Muslim no. 2708",
        source_ar: "صحيح مسلم رقم 2708",
        count: 3,
        virtue_en: "Nothing will harm him who says it three times in the evening.",
        virtue_ar: "لم يضره شيء من قالها ثلاث مرات حين يمسي.",
      },
      {
        id: 24,
        arabic: "اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَهَ إِلَّا أَنْتَ",
        transliteration: "Allahumma 'afini fi badani, Allahumma 'afini fi sam'i, Allahumma 'afini fi basari, la ilaha illa ant.",
        translation_en: "O Allah, grant me health in my body. O Allah, grant me health in my hearing. O Allah, grant me health in my sight. There is no god but You.",
        translation_ar: "اللهم عافني في بدني، اللهم عافني في سمعي، اللهم عافني في بصري، لا إله إلا أنت.",
        source_en: "Sunan Abu Dawud no. 5090 | Sahih",
        source_ar: "سنن أبي داود رقم 5090 | صحيح",
        count: 3,
      },
      {
        id: 25,
        arabic: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",
        transliteration: "Subhanallahi wa bihamdih.",
        translation_en: "Glory be to Allah and praise be to Him.",
        translation_ar: "سبحان الله وبحمده.",
        source_en: "Sahih al-Bukhari no. 6405 | Sahih Muslim no. 2692",
        source_ar: "صحيح البخاري رقم 6405 | صحيح مسلم رقم 2692",
        count: 100,
      },
    ],
  },
  {
    key: "sleep",
    label_en: "Before Sleep",
    label_ar: "أذكار النوم",
    icon: <Moon className="w-4 h-4" />,
    color: "text-indigo-500",
    adhkar: [
      {
        id: 40,
        arabic: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",
        transliteration: "Bismika Allahumma amutu wa ahya.",
        translation_en: "In Your name, O Allah, I die and I live.",
        translation_ar: "باسمك اللهم أموت وأحيا.",
        source_en: "Sahih al-Bukhari no. 6324",
        source_ar: "صحيح البخاري رقم 6324",
        count: 1,
      },
      {
        id: 41,
        arabic: "اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ",
        transliteration: "Allahumma qini 'adhabaka yawma tab'athu 'ibadak.",
        translation_en: "O Allah, protect me from Your punishment on the day You resurrect Your servants.",
        translation_ar: "اللهم قني عذابك يوم تبعث عبادك.",
        source_en: "Sunan Abu Dawud no. 5045 | Sahih",
        source_ar: "سنن أبي داود رقم 5045 | صحيح",
        count: 3,
      },
      {
        id: 42,
        arabic: "سُبْحَانَ اللَّهِ",
        transliteration: "Subhanallah.",
        translation_en: "Glory be to Allah.",
        translation_ar: "سبحان الله.",
        source_en: "Sahih al-Bukhari no. 3113 | Sahih Muslim no. 2727",
        source_ar: "صحيح البخاري رقم 3113 | صحيح مسلم رقم 2727",
        count: 33,
        virtue_en: "Say SubhanAllah 33 times, Alhamdulillah 33 times, and Allahu Akbar 34 times before sleeping — better than having a servant.",
        virtue_ar: "قل سبحان الله 33 مرة والحمد لله 33 والله أكبر 34 قبل النوم، خير من خادم.",
      },
      {
        id: 43,
        arabic: "الْحَمْدُ لِلَّهِ",
        transliteration: "Alhamdulillah.",
        translation_en: "All praise is for Allah.",
        translation_ar: "الحمد لله.",
        source_en: "Sahih al-Bukhari no. 3113 | Sahih Muslim no. 2727",
        source_ar: "صحيح البخاري رقم 3113 | صحيح مسلم رقم 2727",
        count: 33,
      },
      {
        id: 44,
        arabic: "اللَّهُ أَكْبَرُ",
        transliteration: "Allahu Akbar.",
        translation_en: "Allah is the Greatest.",
        translation_ar: "الله أكبر.",
        source_en: "Sahih al-Bukhari no. 3113 | Sahih Muslim no. 2727",
        source_ar: "صحيح البخاري رقم 3113 | صحيح مسلم رقم 2727",
        count: 34,
      },
      {
        id: 45,
        arabic: "اللَّهُمَّ بِاسْمِكَ أَحْيَا وَبِاسْمِكَ أَمُوتُ",
        transliteration: "Allahumma bismika ahya wa bismika amut.",
        translation_en: "O Allah, in Your name I live and in Your name I die.",
        translation_ar: "اللهم باسمك أحيا وباسمك أموت.",
        source_en: "Sahih al-Bukhari no. 6325",
        source_ar: "صحيح البخاري رقم 6325",
        count: 1,
      },
      {
        id: 46,
        arabic: "قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ",
        transliteration: "Qul huwallahu ahad. Allahus-samad. Lam yalid wa lam yulad. Wa lam yakun lahu kufuwan ahad.",
        translation_en: "Say: He is Allah, the One. Allah, the Eternal Refuge. He neither begets nor is born, nor is there to Him any equivalent.",
        translation_ar: "قل هو الله أحد، الله الصمد، لم يلد ولم يولد، ولم يكن له كفواً أحد.",
        source_en: "Qur'an 112 | Sunan Abu Dawud no. 5056 | Sahih",
        source_ar: "سورة الإخلاص | سنن أبي داود رقم 5056 | صحيح",
        count: 3,
        virtue_en: "Blow on your hands and wipe over your body after reciting the last three surahs three times.",
        virtue_ar: "انفث في كفيك وامسح بهما جسدك بعد قراءة المعوذات ثلاث مرات.",
      },
    ],
  },
  {
    key: "prayer",
    label_en: "After Prayer",
    label_ar: "أذكار الصلاة",
    icon: <BookOpen className="w-4 h-4" />,
    color: "text-emerald-600",
    adhkar: [
      {
        id: 60,
        arabic: "أَسْتَغْفِرُ اللَّهَ",
        transliteration: "Astaghfirullah.",
        translation_en: "I seek forgiveness from Allah.",
        translation_ar: "أستغفر الله.",
        source_en: "Sahih Muslim no. 591",
        source_ar: "صحيح مسلم رقم 591",
        count: 3,
      },
      {
        id: 61,
        arabic: "اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ",
        transliteration: "Allahumma anta-s-salam wa minkas-salam, tabarakta ya dhal-jalali wal-ikram.",
        translation_en: "O Allah, You are Peace, and from You comes peace. Blessed are You, O Possessor of Glory and Honor.",
        translation_ar: "اللهم أنت السلام ومنك السلام، تباركت يا ذا الجلال والإكرام.",
        source_en: "Sahih Muslim no. 591",
        source_ar: "صحيح مسلم رقم 591",
        count: 1,
      },
      {
        id: 62,
        arabic: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
        transliteration: "La ilaha illallahu wahdahu la sharika lah, lahul-mulku wa lahul-hamdu wa huwa 'ala kulli shay'in qadir.",
        translation_en: "None has the right to be worshipped except Allah, alone, without partner. To Him belongs sovereignty and all praise, and He is over all things omnipotent.",
        translation_ar: "لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير.",
        source_en: "Sahih al-Bukhari no. 843 | Sahih Muslim no. 593",
        source_ar: "صحيح البخاري رقم 843 | صحيح مسلم رقم 593",
        count: 1,
      },
      {
        id: 63,
        arabic: "سُبْحَانَ اللَّهِ",
        transliteration: "Subhanallah.",
        translation_en: "Glory be to Allah.",
        translation_ar: "سبحان الله.",
        source_en: "Sahih Muslim no. 597",
        source_ar: "صحيح مسلم رقم 597",
        count: 33,
        virtue_en: "Say SubhanAllah 33, Alhamdulillah 33, Allahu Akbar 33, then complete 100 with La ilaha illallah — sins are forgiven even if they are like the foam of the sea.",
        virtue_ar: "قل سبحان الله 33 والحمد لله 33 والله أكبر 33 وأتم المئة بلا إله إلا الله، تُغفر ذنوبه وإن كانت مثل زبد البحر.",
      },
      {
        id: 64,
        arabic: "الْحَمْدُ لِلَّهِ",
        transliteration: "Alhamdulillah.",
        translation_en: "All praise is for Allah.",
        translation_ar: "الحمد لله.",
        source_en: "Sahih Muslim no. 597",
        source_ar: "صحيح مسلم رقم 597",
        count: 33,
      },
      {
        id: 65,
        arabic: "اللَّهُ أَكْبَرُ",
        transliteration: "Allahu Akbar.",
        translation_en: "Allah is the Greatest.",
        translation_ar: "الله أكبر.",
        source_en: "Sahih Muslim no. 597",
        source_ar: "صحيح مسلم رقم 597",
        count: 33,
      },
      {
        id: 66,
        arabic: "آيَةَ الْكُرْسِيِّ — اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ...",
        transliteration: "Ayat al-Kursi — Allahu la ilaha illa Huwal-Hayyul-Qayyum...",
        translation_en: "Ayat al-Kursi — Allah, there is no god but He, the Living, the Eternal...",
        translation_ar: "آية الكرسي — الله لا إله إلا هو الحي القيوم...",
        source_en: "Sunan an-Nasa'i (al-Kubra) no. 9928 | Sahih",
        source_ar: "السنن الكبرى للنسائي رقم 9928 | صحيح",
        count: 1,
        virtue_en: "Whoever recites Ayat al-Kursi after every obligatory prayer, nothing prevents him from entering Paradise except death.",
        virtue_ar: "من قرأ آية الكرسي دبر كل صلاة مكتوبة لم يمنعه من دخول الجنة إلا أن يموت.",
      },
    ],
  },
  {
    key: "various",
    label_en: "General Adhkar",
    label_ar: "أذكار متنوعة",
    icon: <Star className="w-4 h-4" />,
    color: "text-violet-500",
    adhkar: [
      {
        id: 80,
        arabic: "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
        transliteration: "La hawla wa la quwwata illa billah.",
        translation_en: "There is no might nor power except with Allah.",
        translation_ar: "لا حول ولا قوة إلا بالله.",
        source_en: "Sahih al-Bukhari no. 7386 | Sahih Muslim no. 2704",
        source_ar: "صحيح البخاري رقم 7386 | صحيح مسلم رقم 2704",
        count: 1,
        virtue_en: "It is a treasure from the treasures of Paradise.",
        virtue_ar: "كنز من كنوز الجنة.",
      },
      {
        id: 81,
        arabic: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ",
        transliteration: "Subhanallahi wa bihamdih, Subhanallahil-'Azim.",
        translation_en: "Glory be to Allah and praise be to Him. Glory be to Allah, the Magnificent.",
        translation_ar: "سبحان الله وبحمده، سبحان الله العظيم.",
        source_en: "Sahih al-Bukhari no. 6682 | Sahih Muslim no. 2694",
        source_ar: "صحيح البخاري رقم 6682 | صحيح مسلم رقم 2694",
        count: 1,
        virtue_en: "Two words light on the tongue, heavy on the scales, beloved to the Most Merciful.",
        virtue_ar: "كلمتان خفيفتان على اللسان، ثقيلتان في الميزان، حبيبتان إلى الرحمن.",
      },
      {
        id: 82,
        arabic: "لَا إِلَهَ إِلَّا اللَّهُ",
        transliteration: "La ilaha illallah.",
        translation_en: "None has the right to be worshipped except Allah.",
        translation_ar: "لا إله إلا الله.",
        source_en: "Sunan Ibn Majah no. 3794 | Sahih",
        source_ar: "سنن ابن ماجه رقم 3794 | صحيح",
        count: 1,
        virtue_en: "The best dhikr is La ilaha illallah. The best supplication is Alhamdulillah.",
        virtue_ar: "أفضل الذكر لا إله إلا الله وأفضل الدعاء الحمد لله.",
      },
      {
        id: 83,
        arabic: "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ",
        transliteration: "Hasbunallahu wa ni'mal-wakil.",
        translation_en: "Allah is sufficient for us and He is the best disposer of affairs.",
        translation_ar: "حسبنا الله ونعم الوكيل.",
        source_en: "Qur'an 3:173 | Sahih al-Bukhari no. 4563",
        source_ar: "القرآن 3:173 | صحيح البخاري رقم 4563",
        count: 1,
        virtue_en: "The words of Ibrahim (ﷺ) when thrown into the fire, and the words of Muhammad (ﷺ) when told people had gathered against him.",
        virtue_ar: "قالها إبراهيم حين أُلقي في النار، وقالها محمد ﷺ حين قيل له إن الناس قد جمعوا لكم.",
      },
      {
        id: 84,
        arabic: "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ",
        transliteration: "Allahumma salli wa sallim 'ala Nabiyyina Muhammad.",
        translation_en: "O Allah, send prayers and peace upon our Prophet Muhammad.",
        translation_ar: "اللهم صلي وسلم على نبينا محمد.",
        source_en: "Qur'an 33:56 | Sahih al-Bukhari no. 3370",
        source_ar: "القرآن 33:56 | صحيح البخاري رقم 3370",
        count: 10,
        virtue_en: "Whoever sends blessings upon me once, Allah sends blessings upon him tenfold.",
        virtue_ar: "من صلى علي مرة صلى الله عليه عشراً.",
      },
      {
        id: 85,
        arabic: "أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ الَّذِي لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ وَأَتُوبُ إِلَيْهِ",
        transliteration: "Astaghfirullaha-l-'Azim alladhi la ilaha illa Huwal-Hayyul-Qayyum wa atubu ilayh.",
        translation_en: "I seek forgiveness from Allah the Magnificent, who there is no god but Him, the Living, the Eternal, and I repent to Him.",
        translation_ar: "أستغفر الله العظيم الذي لا إله إلا هو الحي القيوم وأتوب إليه.",
        source_en: "Sunan Abu Dawud no. 1517 | Hasan",
        source_ar: "سنن أبي داود رقم 1517 | حسن",
        count: 1,
        virtue_en: "Whoever says it, his sins are forgiven even if he fled from the battlefield.",
        virtue_ar: "من قالها غُفر له وإن كان فرّ من الزحف.",
      },
      {
        id: 86,
        arabic: "سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ",
        transliteration: "Subhanallah, wal-hamdulillah, wa la ilaha illallah, wallahu Akbar.",
        translation_en: "Glory be to Allah, praise be to Allah, none has the right to be worshipped except Allah, and Allah is the Greatest.",
        translation_ar: "سبحان الله والحمد لله ولا إله إلا الله والله أكبر.",
        source_en: "Sahih Muslim no. 2695",
        source_ar: "صحيح مسلم رقم 2695",
        count: 1,
        virtue_en: "These four phrases are the most beloved to Allah.",
        virtue_ar: "هؤلاء الأربع أحب الكلام إلى الله.",
      },
    ],
  },
];

function TasbihCounter() {
  const { language } = useLanguage();
  const [count, setCount] = useState(0);
  const [target, setTarget] = useState(33);
  const [vibrate, setVibrate] = useState(false);

  const targets = [33, 34, 99, 100];

  const handlePress = useCallback(() => {
    setCount((prev) => {
      const next = prev + 1;
      if (next >= target && "vibrate" in navigator) {
        navigator.vibrate([100, 50, 100]);
      }
      return next;
    });
    setVibrate(true);
    setTimeout(() => setVibrate(false), 100);
  }, [target]);

  const handleReset = () => {
    setCount(0);
  };

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.code === "Space" || e.code === "Enter") {
        e.preventDefault();
        handlePress();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [handlePress]);

  const progress = Math.min((count / target) * 100, 100);
  const isComplete = count >= target;
  const isRTL = language === "ar";

  return (
    <div className="flex flex-col items-center gap-6 py-8">
      <div className="text-center space-y-1">
        <h2 className="text-xl font-semibold">{isRTL ? "التسبيحة" : "Tasbih Counter"}</h2>
        <p className="text-sm text-muted-foreground">
          {isRTL ? "اضغط على الزر أو مفتاح المسافة للعد" : "Tap the button or press Space to count"}
        </p>
      </div>

      <div className="flex gap-2">
        {targets.map((t) => (
          <Button
            key={t}
            variant={target === t ? "default" : "outline"}
            size="sm"
            onClick={() => { setTarget(t); setCount(0); }}
            data-testid={`tasbih-target-${t}`}
          >
            {t}
          </Button>
        ))}
      </div>

      <div className="relative flex items-center justify-center">
        <svg className="w-56 h-56 -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" strokeWidth="4" className="text-muted/20" />
          <circle
            cx="50" cy="50" r="42" fill="none"
            stroke="currentColor" strokeWidth="4"
            strokeDasharray={`${2 * Math.PI * 42}`}
            strokeDashoffset={`${2 * Math.PI * 42 * (1 - progress / 100)}`}
            strokeLinecap="round"
            className={`transition-all duration-300 ${isComplete ? "text-emerald-500" : "text-primary"}`}
          />
        </svg>
        <button
          onClick={handlePress}
          data-testid="tasbih-button"
          className={`absolute flex flex-col items-center justify-center w-36 h-36 rounded-full transition-all duration-100 select-none
            ${isComplete
              ? "bg-emerald-500 text-white shadow-lg shadow-emerald-200 dark:shadow-emerald-900"
              : "bg-primary text-primary-foreground shadow-lg"
            }
            ${vibrate ? "scale-95" : "scale-100"}
            active:scale-95 hover:opacity-90
          `}
        >
          <span className="text-4xl font-bold tabular-nums">{count}</span>
          <span className="text-xs opacity-75 mt-1">{isRTL ? `من ${target}` : `of ${target}`}</span>
        </button>
      </div>

      {isComplete && (
        <div className="text-center space-y-1 animate-in fade-in slide-in-from-bottom-2">
          <p className="text-emerald-600 dark:text-emerald-400 font-semibold text-lg">
            {isRTL ? "ما شاء الله! اكتمل العدد" : "MashaAllah! Count complete"}
          </p>
          <p className="text-sm text-muted-foreground">{isRTL ? `${count} تسبيحة` : `${count} tasbihat`}</p>
        </div>
      )}

      <Button
        variant="outline"
        size="sm"
        onClick={handleReset}
        className="gap-2"
        data-testid="tasbih-reset"
      >
        <RotateCcw className="w-4 h-4" />
        {isRTL ? "إعادة" : "Reset"}
      </Button>

      <p className="text-xs text-muted-foreground text-center max-w-xs">
        {isRTL
          ? "سبحان الله والحمد لله ولا إله إلا الله والله أكبر"
          : "SubhanAllah • Alhamdulillah • La ilaha illallah • Allahu Akbar"}
      </p>
    </div>
  );
}

function DhikrCard({ dhikr, language }: { dhikr: Dhikr; language: string }) {
  const [checked, setChecked] = useState(false);
  const isRTL = language === "ar";

  return (
    <Card
      className={`transition-all duration-300 cursor-pointer ${checked ? "opacity-60 bg-muted/30" : "hover:shadow-md"}`}
      onClick={() => setChecked((v) => !v)}
      data-testid={`dhikr-card-${dhikr.id}`}
    >
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2 flex-wrap">
            <Badge variant="outline" className="text-xs font-normal shrink-0">
              {isRTL ? `${dhikr.count}×` : `×${dhikr.count}`}
            </Badge>
            <span className="text-xs text-muted-foreground">{isRTL ? dhikr.source_ar : dhikr.source_en}</span>
          </div>
          <div
            className={`w-5 h-5 rounded-full border-2 flex-shrink-0 mt-0.5 transition-colors ${
              checked ? "bg-emerald-500 border-emerald-500" : "border-muted-foreground/40"
            }`}
          >
            {checked && (
              <svg viewBox="0 0 20 20" fill="white" className="w-full h-full p-0.5">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <p
          className="text-xl leading-loose font-arabic text-right"
          style={{ fontFamily: "'Scheherazade New', 'Amiri', serif", lineHeight: "2.2" }}
          dir="rtl"
        >
          {dhikr.arabic}
        </p>
        <p className="text-xs text-muted-foreground italic">{dhikr.transliteration}</p>
        <p className="text-sm">{isRTL ? dhikr.translation_ar : dhikr.translation_en}</p>
        {(isRTL ? dhikr.virtue_ar : dhikr.virtue_en) && (
          <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-md px-3 py-2">
            <p className="text-xs text-amber-800 dark:text-amber-300">
              ✦ {isRTL ? dhikr.virtue_ar : dhikr.virtue_en}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default function AdhkarPage() {
  const { language } = useLanguage();
  const isRTL = language === "ar";
  const [activeTab, setActiveTab] = useState("morning");
  const [completedCounts, setCompletedCounts] = useState<Record<string, number>>({});

  const activeCategory = categories.find((c) => c.key === activeTab);

  return (
    <div className="flex flex-col h-[calc(100vh-3.5rem)]">
      <div className="border-b bg-background px-4 py-4">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-3 mb-1">
            <Wind className="w-6 h-6 text-primary" />
            <h1 className="text-xl font-semibold">
              {isRTL ? "الأذكار والتسبيح" : "Adhkar & Tasbih"}
            </h1>
          </div>
          <p className="text-sm text-muted-foreground">
            {isRTL
              ? "أذكار صحيحة من القرآن الكريم والسنة النبوية الشريفة"
              : "Authentic remembrances from the Qur'an and verified Sunnah"}
          </p>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="flex flex-col flex-1 min-h-0">
        <div className="border-b bg-background px-4">
          <div className="max-w-3xl mx-auto">
            <ScrollArea orientation="horizontal">
              <TabsList className="h-11 bg-transparent gap-1 w-max">
                {categories.map((cat) => (
                  <TabsTrigger
                    key={cat.key}
                    value={cat.key}
                    className="gap-1.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-full px-4"
                    data-testid={`tab-${cat.key}`}
                  >
                    <span className={cat.color}>{cat.icon}</span>
                    <span className="text-sm">{isRTL ? cat.label_ar : cat.label_en}</span>
                  </TabsTrigger>
                ))}
                <TabsTrigger
                  value="tasbih"
                  className="gap-1.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-full px-4"
                  data-testid="tab-tasbih"
                >
                  <span className="text-violet-500"><Hand className="w-4 h-4" /></span>
                  <span className="text-sm">{isRTL ? "التسبيحة" : "Tasbih"}</span>
                </TabsTrigger>
              </TabsList>
            </ScrollArea>
          </div>
        </div>

        <ScrollArea className="flex-1">
          <div className="max-w-3xl mx-auto px-4 py-4">
            {categories.map((cat) => (
              <TabsContent key={cat.key} value={cat.key} className="mt-0 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className={cat.color}>{cat.icon}</span>
                    <h2 className="font-semibold">{isRTL ? cat.label_ar : cat.label_en}</h2>
                    <Badge variant="secondary">{cat.adhkar.length}</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {isRTL ? "اضغط على الذكر لتحديده" : "Tap to mark as done"}
                  </p>
                </div>
                <div className="space-y-3">
                  {cat.adhkar.map((dhikr) => (
                    <DhikrCard key={dhikr.id} dhikr={dhikr} language={language} />
                  ))}
                </div>
              </TabsContent>
            ))}

            <TabsContent value="tasbih" className="mt-0">
              <TasbihCounter />
            </TabsContent>
          </div>
        </ScrollArea>
      </Tabs>
    </div>
  );
}
