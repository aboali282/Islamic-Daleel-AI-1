import { useState, useEffect, useCallback, useMemo } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useLanguage } from "@/components/language-context";
import { Wind, Moon, Sun, BookOpen, Hand, RotateCcw, Sunset, Star, Droplets, Home, Car, Utensils, Smile, Share2, Heart, Flame, Volume2, VolumeX, CalendarCheck } from "lucide-react";
import { prophetGroups, type QuranDua } from "@/data/quran-duas";
import { useFavorites } from "@/components/favorites-context";
import { useSettings } from "@/components/settings-context";

interface Dhikr {
  id: number;
  arabic: string;
  transliteration?: string;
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

export const categories: Category[] = [
  // ─────────────────────────────────────────
  // أذكار الصباح
  // ─────────────────────────────────────────
  {
    key: "morning",
    label_en: "Morning",
    label_ar: "أذكار الصباح",
    icon: <Sun className="w-4 h-4" />,
    color: "text-amber-500",
    adhkar: [
      {
        id: 1,
        arabic: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ",
        translation_en: "Allah – there is no deity except Him, the Ever-Living, the Sustainer of existence. Neither drowsiness overtakes Him nor sleep. To Him belongs whatever is in the heavens and whatever is on the earth...",
        translation_ar: "اللهُ لا إلهَ إلا هو الحيُّ القيّوم، لا تأخذُه سِنةٌ ولا نوم، له ما في السماوات وما في الأرض...",
        source_en: "Qur'an 2:255 (Ayat al-Kursi)",
        source_ar: "القرآن الكريم – آية الكرسي (البقرة: 255)",
        count: 1,
        virtue_en: "Whoever recites it in the morning will be protected from jinn until the evening. Narrated by al-Hakim – Sahih.",
        virtue_ar: "من قرأها حين يصبح أُجير من الجن حتى يمسي. رواه الحاكم – صحيح.",
      },
      {
        id: 2,
        arabic: "قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ",
        translation_en: "Say: He is Allah, the One. Allah, the Eternal Refuge. He neither begets nor is born, nor is there to Him any equivalent.",
        translation_ar: "قل هو الله أحد، الله الصمد، لم يلد ولم يولد، ولم يكن له كفواً أحد.",
        source_en: "Qur'an 112 | Sunan Abu Dawud 5082 | Sahih",
        source_ar: "سورة الإخلاص | سنن أبي داود 5082 | صحيح",
        count: 3,
        virtue_en: "Reciting the last three surahs morning and evening is sufficient for all things.",
        virtue_ar: "قراءة المعوذات ثلاث مرات صباحاً ومساءً تكفيك من كل شيء.",
      },
      {
        id: 3,
        arabic: "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِن شَرِّ مَا خَلَقَ ۝ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ",
        translation_en: "Say: I seek refuge in the Lord of daybreak, from the evil of that which He created, and from the evil of darkness when it settles, and from the evil of the blowers in knots, and from the evil of an envier when he envies.",
        translation_ar: "قل أعوذ برب الفلق من شر ما خلق، ومن شر غاسق إذا وقب، ومن شر النفاثات في العقد، ومن شر حاسد إذا حسد.",
        source_en: "Qur'an 113 | Sunan Abu Dawud 5082 | Sahih",
        source_ar: "سورة الفلق | سنن أبي داود 5082 | صحيح",
        count: 3,
      },
      {
        id: 4,
        arabic: "قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَٰهِ النَّاسِ ۝ مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ",
        translation_en: "Say: I seek refuge in the Lord of mankind, the Sovereign of mankind, the God of mankind, from the evil of the retreating whisperer, who whispers in the breasts of mankind, among jinn and mankind.",
        translation_ar: "قل أعوذ برب الناس ملك الناس إله الناس، من شر الوسواس الخناس الذي يوسوس في صدور الناس من الجنة والناس.",
        source_en: "Qur'an 114 | Sunan Abu Dawud 5082 | Sahih",
        source_ar: "سورة الناس | سنن أبي داود 5082 | صحيح",
        count: 3,
      },
      {
        id: 5,
        arabic: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ. رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ",
        translation_en: "We have entered morning and the kingdom belongs to Allah... O Lord, I ask You for the good of this day and what follows it, and I seek refuge in You from the evil of this day and what follows it. O Lord, I seek refuge in You from laziness and the misery of old age. O Lord, I seek refuge in You from punishment in the Fire and punishment in the grave.",
        translation_ar: "أصبحنا وأصبح الملك لله والحمد لله... ربِّ أسألك خير ما في هذا اليوم وخير ما بعده، وأعوذ بك من شر ما في هذا اليوم وشر ما بعده، ربِّ أعوذ بك من الكسل وسوء الكبر، ربِّ أعوذ بك من عذاب في النار وعذاب في القبر.",
        source_en: "Sahih Muslim 2723",
        source_ar: "صحيح مسلم 2723",
        count: 1,
      },
      {
        id: 6,
        arabic: "اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ",
        translation_en: "O Allah, by You we enter the morning, by You we enter the evening, by You we live, by You we die, and to You is the final return.",
        translation_ar: "اللهم بك أصبحنا وبك أمسينا وبك نحيا وبك نموت وإليك النشور.",
        source_en: "Sunan Abu Dawud 5068 | Sahih",
        source_ar: "سنن أبي داود 5068 | صحيح",
        count: 1,
      },
      {
        id: 7,
        arabic: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي، فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ",
        translation_en: "O Allah, You are my Lord. There is no god but You. You created me and I am Your servant. I uphold Your covenant and promise as best I can. I seek refuge in You from the evil I have done. I acknowledge Your blessing upon me and I acknowledge my sin, so forgive me, for none forgives sins except You.",
        translation_ar: "اللهم أنت ربي لا إله إلا أنت، خلقتني وأنا عبدك، وأنا على عهدك ووعدك ما استطعت، أعوذ بك من شر ما صنعت، أبوء لك بنعمتك علي وأبوء بذنبي فاغفر لي فإنه لا يغفر الذنوب إلا أنت.",
        source_en: "Sahih al-Bukhari 6306 (Sayyid al-Istighfar – Master Supplication of Forgiveness)",
        source_ar: "صحيح البخاري 6306 (سيد الاستغفار)",
        count: 1,
        virtue_en: "Whoever says it with certainty in the morning and dies that day will be among the people of Paradise.",
        virtue_ar: "من قالها موقناً في الصباح فمات من يومه دخل الجنة.",
      },
      {
        id: 8,
        arabic: "اللَّهُمَّ إِنِّي أَصْبَحْتُ أُشْهِدُكَ، وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلَائِكَتَكَ، وَجَمِيعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَكَ، وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ",
        translation_en: "O Allah, I have entered the morning calling You as a witness, and calling the bearers of Your Throne, Your angels, and all of Your creation to bear witness that You are Allah, none has the right to be worshipped except You, alone without partner, and that Muhammad is Your slave and Your Messenger.",
        translation_ar: "اللهم إني أصبحت أشهدك وأشهد حملة عرشك وملائكتك وجميع خلقك أنك أنت الله لا إله إلا أنت وحدك لا شريك لك وأن محمداً عبدك ورسولك.",
        source_en: "Sunan Abu Dawud 5069 | Sahih",
        source_ar: "سنن أبي داود 5069 | صحيح",
        count: 4,
        virtue_en: "Allah will free a quarter of his body from the Fire for each time he says it.",
        virtue_ar: "أعتق الله ربعه من النار عن كل مرة يقولها.",
      },
      {
        id: 9,
        arabic: "رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا",
        translation_en: "I am pleased with Allah as my Lord, with Islam as my religion, and with Muhammad (ﷺ) as my Prophet.",
        translation_ar: "رضيت بالله رباً وبالإسلام ديناً وبمحمد صلى الله عليه وسلم نبياً.",
        source_en: "Sunan Abu Dawud 5072 | Sunan at-Tirmidhi 3389 | Sahih",
        source_ar: "سنن أبي داود 5072 | سنن الترمذي 3389 | صحيح",
        count: 3,
        virtue_en: "It is incumbent upon Allah to please the one who says it.",
        virtue_ar: "حق على الله أن يُرضي من قالها.",
      },
      {
        id: 10,
        arabic: "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ",
        translation_en: "O Ever-Living, O Sustainer of existence, by Your mercy I seek relief. Rectify for me all of my affairs and do not leave me to myself even for the blink of an eye.",
        translation_ar: "يا حي يا قيوم برحمتك أستغيث، أصلح لي شأني كله، ولا تكلني إلى نفسي طرفة عين.",
        source_en: "Mustadrak al-Hakim 1/545 | Sahih",
        source_ar: "مستدرك الحاكم 1/545 | صحيح",
        count: 1,
      },
      {
        id: 11,
        arabic: "اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَهَ إِلَّا أَنْتَ. اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ وَالْفَقْرِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، لَا إِلَهَ إِلَّا أَنْتَ",
        translation_en: "O Allah, grant me health in my body. O Allah, grant me health in my hearing. O Allah, grant me health in my sight. There is none worthy of worship except You. O Allah, I seek refuge in You from disbelief and poverty, and I seek refuge in You from the punishment of the grave. There is none worthy of worship except You.",
        translation_ar: "اللهم عافني في بدني، اللهم عافني في سمعي، اللهم عافني في بصري، لا إله إلا أنت. اللهم إني أعوذ بك من الكفر والفقر وأعوذ بك من عذاب القبر، لا إله إلا أنت.",
        source_en: "Sunan Abu Dawud 5090 | Sahih",
        source_ar: "سنن أبي داود 5090 | صحيح",
        count: 3,
      },
      {
        id: 12,
        arabic: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ",
        translation_en: "In the name of Allah, with whose name nothing on earth or in the sky can cause harm, and He is the All-Hearing, the All-Knowing.",
        translation_ar: "بسم الله الذي لا يضر مع اسمه شيء في الأرض ولا في السماء وهو السميع العليم.",
        source_en: "Sunan Abu Dawud 5088 | Sunan at-Tirmidhi 3388 | Sahih",
        source_ar: "سنن أبي داود 5088 | سنن الترمذي 3388 | صحيح",
        count: 3,
        virtue_en: "Nothing will harm the one who says it three times in the morning and evening.",
        virtue_ar: "لم يضره شيء من قالها ثلاث مرات صباحاً ومساءً.",
      },
      {
        id: 13,
        arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي، اللَّهُمَّ اسْتُرْ عَوْرَاتِي، وَآمِنْ رَوْعَاتِي، اللَّهُمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ، وَمِنْ خَلْفِي، وَعَنْ يَمِينِي، وَعَنْ شِمَالِي، وَمِنْ فَوْقِي، وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِنْ تَحْتِي",
        translation_en: "O Allah, I ask You for pardon and well-being in this life and the next. O Allah, I ask You for pardon and well-being in my religious and worldly affairs, and my family and my wealth. O Allah, veil my weaknesses and calm my fears. O Allah, preserve me from my front and my back, and on my right and on my left, and from above me, and I take refuge in Your greatness from being unexpectedly destroyed from beneath me.",
        translation_ar: "اللهم إني أسألك العفو والعافية في الدنيا والآخرة. اللهم إني أسألك العفو والعافية في ديني ودنياي وأهلي ومالي. اللهم استر عوراتي وآمن روعاتي. اللهم احفظني من بين يدي ومن خلفي وعن يميني وعن شمالي ومن فوقي وأعوذ بعظمتك أن أُغتال من تحتي.",
        source_en: "Sunan Abu Dawud 5074 | Sunan Ibn Majah 3871 | Sahih",
        source_ar: "سنن أبي داود 5074 | سنن ابن ماجه 3871 | صحيح",
        count: 1,
      },
      {
        id: 14,
        arabic: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْجُبْنِ وَالْبُخْلِ، وَضَلَعِ الدَّيْنِ، وَغَلَبَةِ الرِّجَالِ",
        translation_en: "O Allah, I seek refuge in You from anxiety and sorrow, weakness and laziness, miserliness and cowardice, the burden of debts and from being overpowered by men.",
        translation_ar: "اللهم إني أعوذ بك من الهم والحزن والعجز والكسل والجبن والبخل وضلع الدين وغلبة الرجال.",
        source_en: "Sahih al-Bukhari 6369",
        source_ar: "صحيح البخاري 6369",
        count: 1,
      },
      {
        id: 15,
        arabic: "أَصْبَحْنَا عَلَى فِطْرَةِ الْإِسْلَامِ، وَعَلَى كَلِمَةِ الْإِخْلَاصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ",
        translation_en: "We arise upon the fitrah (natural disposition) of Islam, upon the word of sincerity (la ilaha illallah), upon the religion of our Prophet Muhammad (ﷺ), and upon the way of our father Ibrahim, as a hanif (monotheist) Muslim, and he was not of the polytheists.",
        translation_ar: "أصبحنا على فطرة الإسلام وعلى كلمة الإخلاص وعلى دين نبينا محمد صلى الله عليه وسلم وعلى ملة أبينا إبراهيم حنيفاً مسلماً وما كان من المشركين.",
        source_en: "Musnad Ahmad 14748 | Sahih",
        source_ar: "مسند أحمد 14748 | صحيح",
        count: 1,
      },
      {
        id: 16,
        arabic: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",
        translation_en: "Glory be to Allah and praise be to Him.",
        translation_ar: "سبحان الله وبحمده.",
        source_en: "Sahih al-Bukhari 6405 | Sahih Muslim 2692",
        source_ar: "صحيح البخاري 6405 | صحيح مسلم 2692",
        count: 100,
        virtue_en: "Whoever says it 100 times in the morning, his sins will be forgiven even if they are like the foam of the sea.",
        virtue_ar: "من قالها مئة مرة في الصباح غُفرت ذنوبه وإن كانت مثل زبد البحر.",
      },
      {
        id: 17,
        arabic: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
        translation_en: "None has the right to be worshipped except Allah, alone, without partner. To Him belongs all sovereignty and praise, and He is over all things omnipotent.",
        translation_ar: "لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير.",
        source_en: "Sahih al-Bukhari 3293 | Sahih Muslim 2693",
        source_ar: "صحيح البخاري 3293 | صحيح مسلم 2693",
        count: 10,
        virtue_en: "It is equivalent to freeing four souls from the descendants of Isma'il.",
        virtue_ar: "كانت له كعدل أربع رقاب من ولد إسماعيل.",
      },
      {
        id: 18,
        arabic: "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ",
        translation_en: "O Allah, send prayers and peace upon our Prophet Muhammad.",
        translation_ar: "اللهم صلِّ وسلِّم على نبينا محمد.",
        source_en: "Qur'an 33:56 | Sunan an-Nasa'i 1297 | Sahih",
        source_ar: "القرآن 33:56 | سنن النسائي 1297 | صحيح",
        count: 10,
        virtue_en: "Whoever sends blessings upon me once, Allah sends blessings upon him tenfold.",
        virtue_ar: "من صلى علي مرة صلى الله عليه عشراً.",
      },
    ],
  },

  // ─────────────────────────────────────────
  // أذكار المساء
  // ─────────────────────────────────────────
  {
    key: "evening",
    label_en: "Evening",
    label_ar: "أذكار المساء",
    icon: <Sunset className="w-4 h-4" />,
    color: "text-orange-500",
    adhkar: [
      {
        id: 101,
        arabic: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ...",
        translation_en: "Allah – there is no deity except Him, the Ever-Living, the Sustainer of existence...",
        translation_ar: "اللهُ لا إلهَ إلا هو الحيُّ القيّوم...",
        source_en: "Qur'an 2:255 (Ayat al-Kursi) | al-Hakim | Sahih",
        source_ar: "آية الكرسي (البقرة: 255) | الحاكم | صحيح",
        count: 1,
        virtue_en: "Whoever recites it in the evening will be protected from jinn until morning.",
        virtue_ar: "من قرأها حين يمسي أُجير من الجن حتى يصبح.",
      },
      {
        id: 102,
        arabic: "قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ",
        translation_en: "Say: He is Allah, the One. Allah, the Eternal Refuge...",
        translation_ar: "قل هو الله أحد، الله الصمد، لم يلد ولم يولد، ولم يكن له كفواً أحد.",
        source_en: "Qur'an 112 | Sunan Abu Dawud 5082 | Sahih",
        source_ar: "سورة الإخلاص | سنن أبي داود 5082 | صحيح",
        count: 3,
      },
      {
        id: 103,
        arabic: "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِن شَرِّ مَا خَلَقَ ۝ وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ",
        translation_en: "Say: I seek refuge in the Lord of daybreak...",
        translation_ar: "قل أعوذ برب الفلق من شر ما خلق...",
        source_en: "Qur'an 113 | Sunan Abu Dawud 5082 | Sahih",
        source_ar: "سورة الفلق | سنن أبي داود 5082 | صحيح",
        count: 3,
      },
      {
        id: 104,
        arabic: "قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَٰهِ النَّاسِ ۝ مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ",
        translation_en: "Say: I seek refuge in the Lord of mankind...",
        translation_ar: "قل أعوذ برب الناس ملك الناس إله الناس...",
        source_en: "Qur'an 114 | Sunan Abu Dawud 5082 | Sahih",
        source_ar: "سورة الناس | سنن أبي داود 5082 | صحيح",
        count: 3,
      },
      {
        id: 105,
        arabic: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ. رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ",
        translation_en: "We have entered evening and the kingdom belongs to Allah... O Lord, I ask You for the good of this night and what follows it, and I seek refuge in You from the evil of this night and what follows it...",
        translation_ar: "أمسينا وأمسى الملك لله والحمد لله... ربِّ أسألك خير ما في هذه الليلة وخير ما بعدها وأعوذ بك من شر ما في هذه الليلة وشر ما بعدها...",
        source_en: "Sahih Muslim 2723",
        source_ar: "صحيح مسلم 2723",
        count: 1,
      },
      {
        id: 106,
        arabic: "اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ",
        translation_en: "O Allah, by You we enter the evening, by You we enter the morning, by You we live, by You we die, and to You is the final return.",
        translation_ar: "اللهم بك أمسينا وبك أصبحنا وبك نحيا وبك نموت وإليك المصير.",
        source_en: "Sunan Abu Dawud 5068 | Sahih",
        source_ar: "سنن أبي داود 5068 | صحيح",
        count: 1,
      },
      {
        id: 107,
        arabic: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي، فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ",
        translation_en: "O Allah, You are my Lord. There is no god but You. You created me and I am Your servant...",
        translation_ar: "اللهم أنت ربي لا إله إلا أنت، خلقتني وأنا عبدك...",
        source_en: "Sahih al-Bukhari 6306 (Sayyid al-Istighfar)",
        source_ar: "صحيح البخاري 6306 (سيد الاستغفار)",
        count: 1,
        virtue_en: "Whoever says it with certainty in the evening and dies that night will be among the people of Paradise.",
        virtue_ar: "من قالها موقناً في المساء فمات من ليلته دخل الجنة.",
      },
      {
        id: 108,
        arabic: "اللَّهُمَّ إِنِّي أَمْسَيْتُ أُشْهِدُكَ، وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلَائِكَتَكَ، وَجَمِيعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَكَ، وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ",
        translation_en: "O Allah, I have entered the evening calling You as a witness, and calling the bearers of Your Throne, Your angels, and all of Your creation to bear witness...",
        translation_ar: "اللهم إني أمسيت أشهدك وأشهد حملة عرشك وملائكتك وجميع خلقك أنك أنت الله لا إله إلا أنت وحدك لا شريك لك وأن محمداً عبدك ورسولك.",
        source_en: "Sunan Abu Dawud 5069 | Sahih",
        source_ar: "سنن أبي داود 5069 | صحيح",
        count: 4,
        virtue_en: "Allah will free a quarter of his body from the Fire for each time he says it.",
        virtue_ar: "أعتق الله ربعه من النار عن كل مرة يقولها.",
      },
      {
        id: 109,
        arabic: "رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا",
        translation_en: "I am pleased with Allah as my Lord, with Islam as my religion, and with Muhammad (ﷺ) as my Prophet.",
        translation_ar: "رضيت بالله رباً وبالإسلام ديناً وبمحمد صلى الله عليه وسلم نبياً.",
        source_en: "Sunan Abu Dawud 5072 | Sahih",
        source_ar: "سنن أبي داود 5072 | صحيح",
        count: 3,
        virtue_en: "It is incumbent upon Allah to please the one who says it.",
        virtue_ar: "حق على الله أن يُرضي من قالها.",
      },
      {
        id: 110,
        arabic: "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ",
        translation_en: "O Ever-Living, O Sustainer, by Your mercy I seek relief. Rectify for me all of my affairs and do not leave me to myself even for the blink of an eye.",
        translation_ar: "يا حي يا قيوم برحمتك أستغيث، أصلح لي شأني كله، ولا تكلني إلى نفسي طرفة عين.",
        source_en: "Mustadrak al-Hakim 1/545 | Sahih",
        source_ar: "مستدرك الحاكم 1/545 | صحيح",
        count: 1,
      },
      {
        id: 111,
        arabic: "اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَهَ إِلَّا أَنْتَ. اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ وَالْفَقْرِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، لَا إِلَهَ إِلَّا أَنْتَ",
        translation_en: "O Allah, grant me health in my body, hearing, and sight. There is none worthy of worship except You. O Allah, I seek refuge in You from disbelief and poverty, and from the punishment of the grave.",
        translation_ar: "اللهم عافني في بدني اللهم عافني في سمعي اللهم عافني في بصري لا إله إلا أنت. اللهم إني أعوذ بك من الكفر والفقر وأعوذ بك من عذاب القبر، لا إله إلا أنت.",
        source_en: "Sunan Abu Dawud 5090 | Sahih",
        source_ar: "سنن أبي داود 5090 | صحيح",
        count: 3,
      },
      {
        id: 112,
        arabic: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ",
        translation_en: "I seek refuge in the perfect words of Allah from the evil of what He has created.",
        translation_ar: "أعوذ بكلمات الله التامات من شر ما خلق.",
        source_en: "Sahih Muslim 2708",
        source_ar: "صحيح مسلم 2708",
        count: 3,
        virtue_en: "Nothing will harm the one who says it three times in the evening.",
        virtue_ar: "لم يضره شيء من قالها ثلاث مرات حين يمسي.",
      },
      {
        id: 113,
        arabic: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ",
        translation_en: "In the name of Allah, with whose name nothing on earth or in the sky can cause harm, and He is the All-Hearing, the All-Knowing.",
        translation_ar: "بسم الله الذي لا يضر مع اسمه شيء في الأرض ولا في السماء وهو السميع العليم.",
        source_en: "Sunan Abu Dawud 5088 | Sahih",
        source_ar: "سنن أبي داود 5088 | صحيح",
        count: 3,
      },
      {
        id: 114,
        arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي، اللَّهُمَّ اسْتُرْ عَوْرَاتِي، وَآمِنْ رَوْعَاتِي",
        translation_en: "O Allah, I ask You for pardon and well-being in this life and the next, in my religious and worldly affairs, my family and wealth. O Allah, veil my weaknesses and calm my fears.",
        translation_ar: "اللهم إني أسألك العفو والعافية في الدنيا والآخرة. اللهم إني أسألك العفو والعافية في ديني ودنياي وأهلي ومالي. اللهم استر عوراتي وآمن روعاتي.",
        source_en: "Sunan Abu Dawud 5074 | Sahih",
        source_ar: "سنن أبي داود 5074 | صحيح",
        count: 1,
      },
      {
        id: 115,
        arabic: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْجُبْنِ وَالْبُخْلِ، وَضَلَعِ الدَّيْنِ، وَغَلَبَةِ الرِّجَالِ",
        translation_en: "O Allah, I seek refuge in You from anxiety and sorrow, weakness and laziness, miserliness and cowardice, the burden of debts and from being overpowered by men.",
        translation_ar: "اللهم إني أعوذ بك من الهم والحزن والعجز والكسل والجبن والبخل وضلع الدين وغلبة الرجال.",
        source_en: "Sahih al-Bukhari 6369",
        source_ar: "صحيح البخاري 6369",
        count: 1,
      },
      {
        id: 116,
        arabic: "أَمْسَيْنَا عَلَى فِطْرَةِ الْإِسْلَامِ، وَعَلَى كَلِمَةِ الْإِخْلَاصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ",
        translation_en: "We have entered the evening upon the fitrah of Islam, upon the word of sincerity, upon the religion of our Prophet Muhammad (ﷺ), and upon the way of our father Ibrahim, as a hanif Muslim.",
        translation_ar: "أمسينا على فطرة الإسلام وعلى كلمة الإخلاص وعلى دين نبينا محمد صلى الله عليه وسلم وعلى ملة أبينا إبراهيم حنيفاً مسلماً وما كان من المشركين.",
        source_en: "Musnad Ahmad 14748 | Sahih",
        source_ar: "مسند أحمد 14748 | صحيح",
        count: 1,
      },
      {
        id: 117,
        arabic: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",
        translation_en: "Glory be to Allah and praise be to Him.",
        translation_ar: "سبحان الله وبحمده.",
        source_en: "Sahih al-Bukhari 6405 | Sahih Muslim 2692",
        source_ar: "صحيح البخاري 6405 | صحيح مسلم 2692",
        count: 100,
        virtue_en: "Whoever says it 100 times, his sins will be forgiven even if they are like the foam of the sea.",
        virtue_ar: "من قالها مئة مرة غُفرت له ذنوبه وإن كانت مثل زبد البحر.",
      },
      {
        id: 118,
        arabic: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
        translation_en: "None has the right to be worshipped except Allah, alone, without partner. To Him belongs all sovereignty and praise, and He is over all things omnipotent.",
        translation_ar: "لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير.",
        source_en: "Sahih al-Bukhari 3293 | Sahih Muslim 2693",
        source_ar: "صحيح البخاري 3293 | صحيح مسلم 2693",
        count: 10,
      },
      {
        id: 119,
        arabic: "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ",
        translation_en: "O Allah, send prayers and peace upon our Prophet Muhammad.",
        translation_ar: "اللهم صلِّ وسلِّم على نبينا محمد.",
        source_en: "Qur'an 33:56 | Sunan an-Nasa'i 1297 | Sahih",
        source_ar: "القرآن 33:56 | سنن النسائي 1297 | صحيح",
        count: 10,
      },
    ],
  },

  // ─────────────────────────────────────────
  // أذكار النوم
  // ─────────────────────────────────────────
  {
    key: "sleep",
    label_en: "Before Sleep",
    label_ar: "أذكار النوم",
    icon: <Moon className="w-4 h-4" />,
    color: "text-indigo-500",
    adhkar: [
      {
        id: 201,
        arabic: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",
        translation_en: "In Your name, O Allah, I die and I live.",
        translation_ar: "باسمك اللهم أموت وأحيا.",
        source_en: "Sahih al-Bukhari 6324",
        source_ar: "صحيح البخاري 6324",
        count: 1,
      },
      {
        id: 202,
        arabic: "اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ",
        translation_en: "O Allah, protect me from Your punishment on the day You resurrect Your servants.",
        translation_ar: "اللهم قني عذابك يوم تبعث عبادك.",
        source_en: "Sunan Abu Dawud 5045 | Sahih",
        source_ar: "سنن أبي داود 5045 | صحيح",
        count: 3,
      },
      {
        id: 203,
        arabic: "سُبْحَانَ اللَّهِ",
        translation_en: "Glory be to Allah.",
        translation_ar: "سبحان الله.",
        source_en: "Sahih al-Bukhari 3113 | Sahih Muslim 2727",
        source_ar: "صحيح البخاري 3113 | صحيح مسلم 2727",
        count: 33,
        virtue_en: "Say SubhanAllah 33, Alhamdulillah 33, and Allahu Akbar 34 times before sleeping — this is better than a servant.",
        virtue_ar: "قل سبحان الله 33 والحمد لله 33 والله أكبر 34 قبل النوم، خير من خادم.",
      },
      {
        id: 204,
        arabic: "الْحَمْدُ لِلَّهِ",
        translation_en: "All praise is for Allah.",
        translation_ar: "الحمد لله.",
        source_en: "Sahih al-Bukhari 3113 | Sahih Muslim 2727",
        source_ar: "صحيح البخاري 3113 | صحيح مسلم 2727",
        count: 33,
      },
      {
        id: 205,
        arabic: "اللَّهُ أَكْبَرُ",
        translation_en: "Allah is the Greatest.",
        translation_ar: "الله أكبر.",
        source_en: "Sahih al-Bukhari 3113 | Sahih Muslim 2727",
        source_ar: "صحيح البخاري 3113 | صحيح مسلم 2727",
        count: 34,
      },
      {
        id: 206,
        arabic: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ...",
        translation_en: "Allah – there is no deity except Him, the Ever-Living, the Sustainer of existence... (Ayat al-Kursi)",
        translation_ar: "اللهُ لا إلهَ إلا هو الحيُّ القيّوم... (آية الكرسي)",
        source_en: "Sahih al-Bukhari 2311 (via the hadith of Abu Hurayrah and the thief)",
        source_ar: "صحيح البخاري 2311 (حديث أبي هريرة والشيطان)",
        count: 1,
        virtue_en: "Allah will appoint a guardian over you and no devil will come near you until morning.",
        virtue_ar: "حفظك الله ولا يقربك شيطان حتى تصبح.",
      },
      {
        id: 207,
        arabic: "قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ",
        translation_en: "Say: He is Allah, the One... (Surah al-Ikhlas)",
        translation_ar: "قل هو الله أحد... (سورة الإخلاص)",
        source_en: "Sunan Abu Dawud 5056 | Sahih",
        source_ar: "سنن أبي داود 5056 | صحيح",
        count: 3,
        virtue_en: "Blow on your hands and wipe over your entire body after reciting the last three surahs three times.",
        virtue_ar: "انفث في كفيك وامسح بهما جسدك بعد قراءة المعوذات ثلاث مرات.",
      },
      {
        id: 208,
        arabic: "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِن شَرِّ مَا خَلَقَ...",
        translation_en: "Say: I seek refuge in the Lord of daybreak... (Surah al-Falaq)",
        translation_ar: "قل أعوذ برب الفلق... (سورة الفلق)",
        source_en: "Sunan Abu Dawud 5056 | Sahih",
        source_ar: "سنن أبي داود 5056 | صحيح",
        count: 3,
      },
      {
        id: 209,
        arabic: "قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَٰهِ النَّاسِ...",
        translation_en: "Say: I seek refuge in the Lord of mankind... (Surah an-Nas)",
        translation_ar: "قل أعوذ برب الناس... (سورة الناس)",
        source_en: "Sunan Abu Dawud 5056 | Sahih",
        source_ar: "سنن أبي داود 5056 | صحيح",
        count: 3,
      },
      {
        id: 210,
        arabic: "اللَّهُمَّ أَسْلَمْتُ نَفْسِي إِلَيْكَ، وَفَوَّضْتُ أَمْرِي إِلَيْكَ، وَوَجَّهْتُ وَجْهِي إِلَيْكَ، وَأَلْجَأْتُ ظَهْرِي إِلَيْكَ، رَغْبَةً وَرَهْبَةً إِلَيْكَ، لَا مَلْجَأَ وَلَا مَنْجَا مِنْكَ إِلَّا إِلَيْكَ، آمَنْتُ بِكِتَابِكَ الَّذِي أَنْزَلْتَ، وَبِنَبِيِّكَ الَّذِي أَرْسَلْتَ",
        translation_en: "O Allah, I have submitted my soul to You, entrusted my affairs to You, turned my face toward You, and backed myself against You out of hope and fear of You. There is no refuge and no escape from You except to You. I believe in Your Book which You revealed and Your Prophet whom You sent.",
        translation_ar: "اللهم أسلمت نفسي إليك وفوضت أمري إليك ووجهت وجهي إليك وألجأت ظهري إليك رغبةً ورهبةً إليك، لا ملجأ ولا منجا منك إلا إليك، آمنت بكتابك الذي أنزلت وبنبيك الذي أرسلت.",
        source_en: "Sahih al-Bukhari 247 | Sahih Muslim 2710",
        source_ar: "صحيح البخاري 247 | صحيح مسلم 2710",
        count: 1,
        virtue_en: "Whoever says this and dies that night dies upon the fitrah (natural disposition of Islam).",
        virtue_ar: "من قالها فمات من ليلته مات على الفطرة.",
      },
      {
        id: 211,
        arabic: "بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي، وَبِكَ أَرْفَعُهُ، فَإِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا، وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ",
        translation_en: "In Your name my Lord, I lie down, and by Your leave I rise. If You take my soul then have mercy on it, and if You release it then protect it as You protect Your righteous servants.",
        translation_ar: "باسمك ربي وضعت جنبي وبك أرفعه، فإن أمسكت نفسي فارحمها وإن أرسلتها فاحفظها بما تحفظ به عبادك الصالحين.",
        source_en: "Sahih al-Bukhari 6320 | Sahih Muslim 2714",
        source_ar: "صحيح البخاري 6320 | صحيح مسلم 2714",
        count: 1,
      },
      {
        id: 212,
        arabic: "اللَّهُمَّ خَلَقْتَ نَفْسِي وَأَنْتَ تَوَفَّاهَا، لَكَ مَمَاتُهَا وَمَحْيَاهَا، إِنْ أَحْيَيْتَهَا فَاحْفَظْهَا، وَإِنْ أَمَتَّهَا فَاغْفِرْ لَهَا. اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَافِيَةَ",
        translation_en: "O Allah, You created my soul and You take it at death; to You belongs its death and life. If You give it life then protect it, and if You cause its death then forgive it. O Allah, I ask You for well-being.",
        translation_ar: "اللهم خلقت نفسي وأنت توفاها، لك مماتها ومحياها، إن أحييتها فاحفظها وإن أمتها فاغفر لها. اللهم إني أسألك العافية.",
        source_en: "Sahih Muslim 2712",
        source_ar: "صحيح مسلم 2712",
        count: 1,
      },
      {
        id: 213,
        arabic: "اللَّهُمَّ رَبَّ السَّمَاوَاتِ وَرَبَّ الْأَرْضِ وَرَبَّ الْعَرْشِ الْعَظِيمِ، رَبَّنَا وَرَبَّ كُلِّ شَيْءٍ، فَالِقَ الْحَبِّ وَالنَّوَى، وَمُنْزِلَ التَّوْرَاةِ وَالْإِنْجِيلِ وَالْقُرْآنِ، أَعُوذُ بِكَ مِنْ شَرِّ كُلِّ شَيْءٍ أَنْتَ آخِذٌ بِنَاصِيَتِهِ. اللَّهُمَّ أَنْتَ الْأَوَّلُ فَلَيْسَ قَبْلَكَ شَيْءٌ، وَأَنْتَ الْآخِرُ فَلَيْسَ بَعْدَكَ شَيْءٌ، وَأَنْتَ الظَّاهِرُ فَلَيْسَ فَوْقَكَ شَيْءٌ، وَأَنْتَ الْبَاطِنُ فَلَيْسَ دُونَكَ شَيْءٌ، اقْضِ عَنَّا الدَّيْنَ وَأَغْنِنَا مِنَ الْفَقْرِ",
        translation_en: "O Allah, Lord of the heavens and Lord of the earth and Lord of the Great Throne. Our Lord and Lord of all things. Splitter of the grain and the date-stone. Revealer of the Torah, the Gospel and the Qur'an. I seek refuge in You from the evil of every thing You hold by the forelock. O Allah, You are the First and nothing is before You, You are the Last and nothing is after You, You are the Manifest and nothing is above You, You are the Hidden and nothing is beyond You. Settle our debts for us and spare us from poverty.",
        translation_ar: "اللهم رب السماوات ورب الأرض ورب العرش العظيم، ربنا ورب كل شيء، فالق الحب والنوى، ومنزل التوراة والإنجيل والقرآن، أعوذ بك من شر كل شيء أنت آخذ بناصيته. اللهم أنت الأول فليس قبلك شيء وأنت الآخر فليس بعدك شيء وأنت الظاهر فليس فوقك شيء وأنت الباطن فليس دونك شيء، اقض عنا الدين وأغننا من الفقر.",
        source_en: "Sahih Muslim 2713",
        source_ar: "صحيح مسلم 2713",
        count: 1,
      },
    ],
  },

  // ─────────────────────────────────────────
  // أذكار بعد الصلاة
  // ─────────────────────────────────────────
  {
    key: "prayer",
    label_en: "After Prayer",
    label_ar: "أذكار الصلاة",
    icon: <BookOpen className="w-4 h-4" />,
    color: "text-emerald-600",
    adhkar: [
      {
        id: 301,
        arabic: "أَسْتَغْفِرُ اللَّهَ",
        translation_en: "I seek forgiveness from Allah.",
        translation_ar: "أستغفر الله.",
        source_en: "Sahih Muslim 591",
        source_ar: "صحيح مسلم 591",
        count: 3,
      },
      {
        id: 302,
        arabic: "اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ",
        translation_en: "O Allah, You are Peace, and from You comes peace. Blessed are You, O Possessor of Glory and Honor.",
        translation_ar: "اللهم أنت السلام ومنك السلام، تباركت يا ذا الجلال والإكرام.",
        source_en: "Sahih Muslim 591",
        source_ar: "صحيح مسلم 591",
        count: 1,
      },
      {
        id: 303,
        arabic: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ. اللَّهُمَّ لَا مَانِعَ لِمَا أَعْطَيْتَ، وَلَا مُعْطِيَ لِمَا مَنَعْتَ، وَلَا يَنْفَعُ ذَا الْجَدِّ مِنْكَ الْجَدُّ",
        translation_en: "None has the right to be worshipped except Allah, alone, without partner. To Him belongs sovereignty and all praise, and He is over all things omnipotent. O Allah, no one can withhold what You give, and no one can give what You withhold. The wealth of the wealthy does not benefit him before You.",
        translation_ar: "لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير. اللهم لا مانع لما أعطيت ولا معطي لما منعت، ولا ينفع ذا الجد منك الجد.",
        source_en: "Sahih al-Bukhari 843 | Sahih Muslim 593",
        source_ar: "صحيح البخاري 843 | صحيح مسلم 593",
        count: 1,
      },
      {
        id: 304,
        arabic: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ. لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ، لَا إِلَهَ إِلَّا اللَّهُ، وَلَا نَعْبُدُ إِلَّا إِيَّاهُ، لَهُ النِّعْمَةُ وَلَهُ الْفَضْلُ وَلَهُ الثَّنَاءُ الْحَسَنُ، لَا إِلَهَ إِلَّا اللَّهُ مُخْلِصِينَ لَهُ الدِّينَ وَلَوْ كَرِهَ الْكَافِرُونَ",
        translation_en: "None has the right to be worshipped except Allah, alone, without partner... There is no might nor power except with Allah. None has the right to be worshipped except Allah. We worship none but Him. To Him belongs all blessing, favour, and good praise. None has the right to be worshipped except Allah, sincere in devotion to Him, however much the disbelievers may dislike it.",
        translation_ar: "لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير. لا حول ولا قوة إلا بالله، لا إله إلا الله ولا نعبد إلا إياه، له النعمة وله الفضل وله الثناء الحسن، لا إله إلا الله مخلصين له الدين ولو كره الكافرون.",
        source_en: "Sahih Muslim 594",
        source_ar: "صحيح مسلم 594",
        count: 1,
      },
      {
        id: 305,
        arabic: "سُبْحَانَ اللَّهِ",
        translation_en: "Glory be to Allah.",
        translation_ar: "سبحان الله.",
        source_en: "Sahih Muslim 597",
        source_ar: "صحيح مسلم 597",
        count: 33,
        virtue_en: "Say SubhanAllah 33, Alhamdulillah 33, Allahu Akbar 33, then complete 100 with La ilaha illallah — sins are forgiven even if they are like the foam of the sea.",
        virtue_ar: "قل سبحان الله 33 والحمد لله 33 والله أكبر 33 وأتم المئة بلا إله إلا الله، تُغفر ذنوبه وإن كانت مثل زبد البحر.",
      },
      {
        id: 306,
        arabic: "الْحَمْدُ لِلَّهِ",
        translation_en: "All praise is for Allah.",
        translation_ar: "الحمد لله.",
        source_en: "Sahih Muslim 597",
        source_ar: "صحيح مسلم 597",
        count: 33,
      },
      {
        id: 307,
        arabic: "اللَّهُ أَكْبَرُ",
        translation_en: "Allah is the Greatest.",
        translation_ar: "الله أكبر.",
        source_en: "Sahih Muslim 597",
        source_ar: "صحيح مسلم 597",
        count: 33,
      },
      {
        id: 308,
        arabic: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
        translation_en: "None has the right to be worshipped except Allah, alone, without partner. To Him belongs all sovereignty and praise, and He is over all things omnipotent.",
        translation_ar: "لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير.",
        source_en: "Sahih Muslim 597 (completing to 100)",
        source_ar: "صحيح مسلم 597 (إتمام المئة)",
        count: 1,
      },
      {
        id: 309,
        arabic: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ... (آية الكرسي)",
        translation_en: "Allah – there is no deity except Him... (Ayat al-Kursi – Qur'an 2:255)",
        translation_ar: "اللهُ لا إلهَ إلا هو الحيُّ القيّوم... (آية الكرسي)",
        source_en: "Sunan an-Nasa'i (al-Kubra) 9928 | Sahih al-Albani",
        source_ar: "السنن الكبرى للنسائي 9928 | صحيح الألباني",
        count: 1,
        virtue_en: "Whoever recites Ayat al-Kursi after every obligatory prayer, nothing prevents him from entering Paradise except death.",
        virtue_ar: "من قرأ آية الكرسي دبر كل صلاة مكتوبة لم يمنعه من دخول الجنة إلا أن يموت.",
      },
      {
        id: 310,
        arabic: "قُلْ هُوَ اللَّهُ أَحَدٌ، وَقُلْ أَعُوذُ بِرَبِّ الْفَلَقِ، وَقُلْ أَعُوذُ بِرَبِّ النَّاسِ",
        translation_en: "Surah al-Ikhlas, Surah al-Falaq, and Surah an-Nas.",
        translation_ar: "سورة الإخلاص وسورة الفلق وسورة الناس.",
        source_en: "Sunan Abu Dawud 1523 | Sahih",
        source_ar: "سنن أبي داود 1523 | صحيح",
        count: 1,
      },
      {
        id: 311,
        arabic: "اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ",
        translation_en: "O Allah, help me to remember You, to thank You, and to worship You in the best of manners.",
        translation_ar: "اللهم أعني على ذكرك وشكرك وحسن عبادتك.",
        source_en: "Sunan Abu Dawud 1522 | Sahih",
        source_ar: "سنن أبي داود 1522 | صحيح",
        count: 1,
        virtue_en: "The Prophet (ﷺ) taught this to Mu'adh ibn Jabal and advised him to say it after every prayer.",
        virtue_ar: "علّمه النبي ﷺ معاذ بن جبل وأوصاه بقوله دبر كل صلاة.",
      },
    ],
  },

  // ─────────────────────────────────────────
  // أذكار يومية متنوعة
  // ─────────────────────────────────────────
  {
    key: "daily",
    label_en: "Daily Life",
    label_ar: "أذكار يومية",
    icon: <Droplets className="w-4 h-4" />,
    color: "text-sky-500",
    adhkar: [
      {
        id: 401,
        arabic: "بِسْمِ اللَّهِ",
        translation_en: "In the name of Allah.",
        translation_ar: "بسم الله.",
        source_en: "Sahih al-Bukhari 5376 | Sahih Muslim 2017 (when eating)",
        source_ar: "صحيح البخاري 5376 | صحيح مسلم 2017 (عند الأكل)",
        count: 1,
        virtue_en: "Said at the start of eating, before entering the house, before getting dressed, and at any beginning.",
        virtue_ar: "تقال عند البدء بالأكل والدخول إلى المنزل ولبس الثوب وعند كل بداية.",
      },
      {
        id: 402,
        arabic: "اللَّهُمَّ بَارِكْ لَنَا فِيمَا رَزَقْتَنَا وَقِنَا عَذَابَ النَّارِ",
        translation_en: "O Allah, bless for us what You have provided us and protect us from the punishment of the Fire.",
        translation_ar: "اللهم بارك لنا فيما رزقتنا وقنا عذاب النار.",
        source_en: "Sunan Ibn Majah 3322 | Sahih al-Albani",
        source_ar: "سنن ابن ماجه 3322 | صحيح الألباني",
        count: 1,
        virtue_en: "Supplication before eating.",
        virtue_ar: "دعاء قبل الطعام.",
      },
      {
        id: 403,
        arabic: "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِينَ",
        translation_en: "All praise is for Allah who has fed us and given us drink and made us Muslims.",
        translation_ar: "الحمد لله الذي أطعمنا وسقانا وجعلنا مسلمين.",
        source_en: "Sunan Abu Dawud 3850 | Sahih",
        source_ar: "سنن أبي داود 3850 | صحيح",
        count: 1,
        virtue_en: "Supplication after eating.",
        virtue_ar: "دعاء بعد الطعام.",
      },
      {
        id: 404,
        arabic: "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَ هَذَا الطَّعَامَ وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ",
        translation_en: "All praise is for Allah who gave this food to eat and provided it without any power or might from me.",
        translation_ar: "الحمد لله الذي أطعم هذا الطعام ورزقنيه من غير حول مني ولا قوة.",
        source_en: "Sunan Abu Dawud 4023 | Sahih",
        source_ar: "سنن أبي داود 4023 | صحيح",
        count: 1,
        virtue_en: "His past and future sins are forgiven.",
        virtue_ar: "غُفر له ما تقدم من ذنبه وما تأخر.",
      },
      {
        id: 405,
        arabic: "بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
        translation_en: "In the name of Allah. I place my trust in Allah, and there is no might nor power except with Allah.",
        translation_ar: "بسم الله توكلت على الله ولا حول ولا قوة إلا بالله.",
        source_en: "Sunan Abu Dawud 5095 | Sahih",
        source_ar: "سنن أبي داود 5095 | صحيح",
        count: 1,
        virtue_en: "Upon leaving the home — it will be said to you: You are guided, defended, and protected, and a devil turns away from you.",
        virtue_ar: "عند الخروج من البيت — يُقال له: هُديت وكُفيت ووُقيت، فيتنحى عنه الشيطان.",
      },
      {
        id: 406,
        arabic: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ أَنْ أَضِلَّ أَوْ أُضَلَّ، أَوْ أَزِلَّ أَوْ أُزَلَّ، أَوْ أَظْلِمَ أَوْ أُظْلَمَ، أَوْ أَجْهَلَ أَوْ يُجْهَلَ عَلَيَّ",
        translation_en: "O Allah, I seek refuge in You from going astray or being led astray, from slipping or being caused to slip, from wronging or being wronged, from acting foolishly or being made to look foolish.",
        translation_ar: "اللهم إني أعوذ بك أن أضل أو أُضل أو أزل أو أُزل أو أظلم أو أُظلم أو أجهل أو يُجهل علي.",
        source_en: "Sunan Abu Dawud 5094 | Sahih",
        source_ar: "سنن أبي داود 5094 | صحيح",
        count: 1,
        virtue_en: "Upon leaving the home.",
        virtue_ar: "عند الخروج من البيت.",
      },
      {
        id: 407,
        arabic: "بِسْمِ اللَّهِ وَلَجْنَا، وَبِسْمِ اللَّهِ خَرَجْنَا، وَعَلَى اللَّهِ رَبِّنَا تَوَكَّلْنَا",
        translation_en: "In the name of Allah we entered, in the name of Allah we left, and upon our Lord we place our trust.",
        translation_ar: "بسم الله ولجنا وبسم الله خرجنا وعلى الله ربنا توكلنا.",
        source_en: "Sunan Abu Dawud 5096 | Sahih al-Albani",
        source_ar: "سنن أبي داود 5096 | صحيح الألباني",
        count: 1,
        virtue_en: "Upon entering the home.",
        virtue_ar: "عند دخول البيت.",
      },
      {
        id: 408,
        arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَهَا وَخَيْرَ أَهْلِهَا وَخَيْرَ مَا فِيهَا، وَأَعُوذُ بِكَ مِنْ شَرِّهَا وَشَرِّ أَهْلِهَا وَشَرِّ مَا فِيهَا",
        translation_en: "O Allah, I ask You for the goodness of it, the goodness of its inhabitants, and the goodness of what is in it. I seek refuge in You from its evil, the evil of its inhabitants, and the evil of what is in it.",
        translation_ar: "اللهم إني أسألك خيرها وخير أهلها وخير ما فيها وأعوذ بك من شرها وشر أهلها وشر ما فيها.",
        source_en: "Sunan Abu Dawud 5097 | Sahih",
        source_ar: "سنن أبي داود 5097 | صحيح",
        count: 1,
        virtue_en: "Upon entering any home.",
        virtue_ar: "عند دخول البيت.",
      },
      {
        id: 409,
        arabic: "اللَّهُمَّ اغْفِرْ لِي ذَنْبِي، وَوَسِّعْ لِي فِي دَارِي، وَبَارِكْ لِي فِي رِزْقِي",
        translation_en: "O Allah, forgive me my sins, grant me ample space in my home, and bless me in my provision.",
        translation_ar: "اللهم اغفر لي ذنبي ووسع لي في داري وبارك لي في رزقي.",
        source_en: "Sunan an-Nasa'i (al-Kubra) | Sahih al-Albani",
        source_ar: "السنن الكبرى للنسائي | صحيح الألباني",
        count: 1,
        virtue_en: "Supplication upon entering the restroom (after exiting, say: Ghufranaka).",
        virtue_ar: "دعاء الخروج من الخلاء (بعد الخروج قل: غفرانك).",
      },
      {
        id: 410,
        arabic: "اللَّهُمَّ هَنِّئْنِي بِهِ وَزِدْنِي مِنْهُ",
        translation_en: "O Allah, make it wholesome for me and increase me in it.",
        translation_ar: "اللهم هنئني به وزدني منه.",
        source_en: "Sunan Ibn Majah 3322 | Sahih al-Albani",
        source_ar: "سنن ابن ماجه 3322 | صحيح الألباني",
        count: 1,
        virtue_en: "Upon drinking milk.",
        virtue_ar: "عند شرب اللبن.",
      },
      {
        id: 411,
        arabic: "سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَى رَبِّنَا لَمُنقَلِبُونَ",
        translation_en: "Glory be to He who has subjected this to us, and we could never have been capable (of doing so ourselves), and indeed to our Lord we shall return.",
        translation_ar: "سبحان الذي سخر لنا هذا وما كنا له مقرنين وإنا إلى ربنا لمنقلبون.",
        source_en: "Qur'an 43:13-14 | Sunan Abu Dawud 2602 | Sahih",
        source_ar: "القرآن 43:13-14 | سنن أبي داود 2602 | صحيح",
        count: 1,
        virtue_en: "Said when mounting any vehicle or transport.",
        virtue_ar: "تقال عند ركوب الدابة أو السيارة.",
      },
      {
        id: 412,
        arabic: "اللَّهُمَّ إِنَّا نَسْأَلُكَ فِي سَفَرِنَا هَذَا الْبِرَّ وَالتَّقْوَى، وَمِنَ الْعَمَلِ مَا تَرْضَى. اللَّهُمَّ هَوِّنْ عَلَيْنَا سَفَرَنَا هَذَا وَاطْوِ عَنَّا بُعْدَهُ. اللَّهُمَّ أَنْتَ الصَّاحِبُ فِي السَّفَرِ، وَالْخَلِيفَةُ فِي الْأَهْلِ",
        translation_en: "O Allah, we ask You for piety and restraint in this journey of ours, and for deeds that please You. O Allah, make our journey easy and fold up the distance for us. O Allah, You are the Companion on the journey and the Guardian of the family.",
        translation_ar: "اللهم إنا نسألك في سفرنا هذا البر والتقوى، ومن العمل ما ترضى. اللهم هوّن علينا سفرنا هذا واطوِ عنا بعده. اللهم أنت الصاحب في السفر والخليفة في الأهل.",
        source_en: "Sahih Muslim 1342",
        source_ar: "صحيح مسلم 1342",
        count: 1,
        virtue_en: "Supplication at the start of a journey.",
        virtue_ar: "دعاء الخروج في السفر.",
      },
      {
        id: 413,
        arabic: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ",
        translation_en: "I seek refuge in the perfect words of Allah from the evil of what He has created.",
        translation_ar: "أعوذ بكلمات الله التامات من شر ما خلق.",
        source_en: "Sahih Muslim 2708",
        source_ar: "صحيح مسلم 2708",
        count: 3,
        virtue_en: "Said when stopping at any place — nothing will harm him until he leaves that place.",
        virtue_ar: "تقال عند النزول في أي مكان — لا يضره شيء حتى يرتحل من ذلك المنزل.",
      },
    ],
  },

  // ─────────────────────────────────────────
  // أذكار متنوعة وفضائل
  // ─────────────────────────────────────────
  {
    key: "various",
    label_en: "Virtuous Phrases",
    label_ar: "أذكار فاضلة",
    icon: <Star className="w-4 h-4" />,
    color: "text-violet-500",
    adhkar: [
      {
        id: 501,
        arabic: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
        translation_en: "None has the right to be worshipped except Allah, alone, without partner. To Him belongs all sovereignty and praise, and He is over all things omnipotent.",
        translation_ar: "لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير.",
        source_en: "Sahih al-Bukhari 6404 | Sahih Muslim 2691",
        source_ar: "صحيح البخاري 6404 | صحيح مسلم 2691",
        count: 100,
        virtue_en: "Whoever says it 100 times a day: equal to freeing 10 slaves, 100 good deeds written, 100 bad deeds erased, and protected from Satan that day.",
        virtue_ar: "من قالها مئة مرة في اليوم: كعدل عشر رقاب، وكُتبت له مئة حسنة، ومُحيت عنه مئة سيئة، وكانت له حرزاً من الشيطان يومه.",
      },
      {
        id: 502,
        arabic: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ",
        translation_en: "Glory be to Allah and praise be to Him. Glory be to Allah, the Magnificent.",
        translation_ar: "سبحان الله وبحمده، سبحان الله العظيم.",
        source_en: "Sahih al-Bukhari 6682 | Sahih Muslim 2694",
        source_ar: "صحيح البخاري 6682 | صحيح مسلم 2694",
        count: 1,
        virtue_en: "Two words light on the tongue, heavy on the Scale of deeds, beloved to the Most Merciful.",
        virtue_ar: "كلمتان خفيفتان على اللسان ثقيلتان في الميزان حبيبتان إلى الرحمن.",
      },
      {
        id: 503,
        arabic: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",
        translation_en: "Glory be to Allah and praise be to Him.",
        translation_ar: "سبحان الله وبحمده.",
        source_en: "Sahih al-Bukhari 6405 | Sahih Muslim 2692",
        source_ar: "صحيح البخاري 6405 | صحيح مسلم 2692",
        count: 100,
        virtue_en: "Whoever says it 100 times, his sins will be forgiven even if they are like the foam of the sea.",
        virtue_ar: "من قالها مئة مرة في اليوم غُفرت ذنوبه وإن كانت مثل زبد البحر.",
      },
      {
        id: 504,
        arabic: "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
        translation_en: "There is no might nor power except with Allah.",
        translation_ar: "لا حول ولا قوة إلا بالله.",
        source_en: "Sahih al-Bukhari 7386 | Sahih Muslim 2704",
        source_ar: "صحيح البخاري 7386 | صحيح مسلم 2704",
        count: 1,
        virtue_en: "A treasure from the treasures of Paradise.",
        virtue_ar: "كنز من كنوز الجنة.",
      },
      {
        id: 505,
        arabic: "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ",
        translation_en: "Allah is sufficient for us and He is the best disposer of affairs.",
        translation_ar: "حسبنا الله ونعم الوكيل.",
        source_en: "Qur'an 3:173 | Sahih al-Bukhari 4563",
        source_ar: "القرآن 3:173 | صحيح البخاري 4563",
        count: 1,
        virtue_en: "The words of Ibrahim (ﷺ) when thrown into the fire, and of the Prophet (ﷺ) when told people had gathered against him.",
        virtue_ar: "قالها إبراهيم حين أُلقي في النار، وقالها النبي ﷺ حين قيل له إن الناس قد جمعوا لكم.",
      },
      {
        id: 506,
        arabic: "سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ",
        translation_en: "Glory be to Allah. All praise is for Allah. None has the right to be worshipped except Allah. Allah is the Greatest.",
        translation_ar: "سبحان الله والحمد لله ولا إله إلا الله والله أكبر.",
        source_en: "Sahih Muslim 2695",
        source_ar: "صحيح مسلم 2695",
        count: 1,
        virtue_en: "The most beloved words to Allah — the best of speech after the Qur'an.",
        virtue_ar: "أحب الكلام إلى الله وأفضل الكلام بعد القرآن.",
      },
      {
        id: 507,
        arabic: "أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ الَّذِي لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ وَأَتُوبُ إِلَيْهِ",
        translation_en: "I seek forgiveness from Allah the Magnificent, who there is no god but Him, the Living, the Eternal, and I repent to Him.",
        translation_ar: "أستغفر الله العظيم الذي لا إله إلا هو الحي القيوم وأتوب إليه.",
        source_en: "Sunan Abu Dawud 1517 | Hasan",
        source_ar: "سنن أبي داود 1517 | حسن",
        count: 1,
        virtue_en: "Whoever says it, his sins are forgiven even if he fled from the battlefield.",
        virtue_ar: "من قالها غُفر له وإن كان فر من الزحف.",
      },
      {
        id: 508,
        arabic: "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ، اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ",
        translation_en: "O Allah, send prayers upon Muhammad and upon the family of Muhammad, as You sent prayers upon Ibrahim and upon the family of Ibrahim; You are indeed Praiseworthy and Glorious. O Allah, send blessings upon Muhammad and upon the family of Muhammad, as You sent blessings upon Ibrahim and upon the family of Ibrahim; You are indeed Praiseworthy and Glorious.",
        translation_ar: "اللهم صلِّ على محمد وعلى آل محمد كما صليت على إبراهيم وعلى آل إبراهيم إنك حميد مجيد. اللهم بارك على محمد وعلى آل محمد كما باركت على إبراهيم وعلى آل إبراهيم إنك حميد مجيد.",
        source_en: "Sahih al-Bukhari 3370 | Sahih Muslim 406 (the Ibrahimiyyah salawat)",
        source_ar: "صحيح البخاري 3370 | صحيح مسلم 406 (الصلاة الإبراهيمية)",
        count: 1,
        virtue_en: "The perfect way to send blessings upon the Prophet (ﷺ) — he who sends blessings upon me once, Allah sends tenfold upon him.",
        virtue_ar: "أفضل صيغ الصلاة على النبي ﷺ — من صلى علي مرة صلى الله عليه عشراً.",
      },
      {
        id: 509,
        arabic: "لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ",
        translation_en: "There is no deity except You. Glory be to You. Indeed, I have been of the wrongdoers.",
        translation_ar: "لا إله إلا أنت سبحانك إني كنت من الظالمين.",
        source_en: "Qur'an 21:87 | Sunan at-Tirmidhi 3505 | Sahih",
        source_ar: "القرآن 21:87 | سنن الترمذي 3505 | صحيح",
        count: 1,
        virtue_en: "The supplication of Dhul-Nun (Yunus) from inside the whale. No Muslim calls upon Allah with it in any matter except that Allah answers him.",
        virtue_ar: "دعاء ذي النون (يونس) في بطن الحوت. ما دعا به مسلم في شيء قط إلا استجاب الله له.",
      },
      {
        id: 510,
        arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْجَنَّةَ وَأَعُوذُ بِكَ مِنَ النَّارِ",
        translation_en: "O Allah, I ask You for Paradise and I seek refuge in You from the Fire.",
        translation_ar: "اللهم إني أسألك الجنة وأعوذ بك من النار.",
        source_en: "Sunan Abu Dawud 792 | Sahih",
        source_ar: "سنن أبي داود 792 | صحيح",
        count: 1,
        virtue_en: "Whoever asks for Paradise three times, Paradise says: O Allah, admit him. Whoever seeks refuge from the Fire three times, the Fire says: O Allah, protect him.",
        virtue_ar: "من سأل الجنة ثلاثاً قالت الجنة: اللهم أدخله. ومن استعاذ من النار ثلاثاً قالت النار: اللهم أجره.",
      },
      {
        id: 511,
        arabic: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
        translation_en: "Our Lord, give us good in this world and good in the Hereafter, and protect us from the punishment of the Fire.",
        translation_ar: "ربنا آتنا في الدنيا حسنة وفي الآخرة حسنة وقنا عذاب النار.",
        source_en: "Qur'an 2:201 | Sahih al-Bukhari 6389",
        source_ar: "القرآن 2:201 | صحيح البخاري 6389",
        count: 1,
        virtue_en: "The most comprehensive supplication — Anas said the Prophet (ﷺ) recited it most often.",
        virtue_ar: "أجمع دعاء — قال أنس: كان النبي ﷺ أكثر ما يدعو بهذا الدعاء.",
      },
      {
        id: 512,
        arabic: "رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي وَاحْلُلْ عُقْدَةً مِنْ لِسَانِي يَفْقَهُوا قَوْلِي",
        translation_en: "My Lord, expand for me my breast and ease for me my task and untie the knot from my tongue that they may understand my speech.",
        translation_ar: "رب اشرح لي صدري ويسر لي أمري واحلل عقدة من لساني يفقهوا قولي.",
        source_en: "Qur'an 20:25-28 (Dua of Musa)",
        source_ar: "القرآن 20:25-28 (دعاء موسى عليه السلام)",
        count: 1,
        virtue_en: "The supplication of Prophet Musa (ﷺ) before speaking to Pharaoh — for clarity and ease of speech.",
        virtue_ar: "دعاء موسى عليه السلام قبل مخاطبة فرعون — لصراحة الكلام وتيسير الأمور.",
      },
    ],
  },
];

// ─────────────────────────────────────────
// Tasbih Counter Component
// ─────────────────────────────────────────
function TasbihCounter() {
  const { language } = useLanguage();
  const [count, setCount] = useState(0);
  const [target, setTarget] = useState(33);
  const [vibrate, setVibrate] = useState(false);
  const targets = [33, 34, 99, 100];
  const isRTL = language === "ar";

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

  return (
    <div className="flex flex-col items-center gap-6 py-8">
      <div className="text-center space-y-1">
        <h2 className="text-xl font-semibold">{isRTL ? "التسبيحة الرقمية" : "Digital Tasbih"}</h2>
        <p className="text-sm text-muted-foreground">
          {isRTL ? "اضغط على الزر أو مفتاح المسافة للعد" : "Tap the button or press Space to count"}
        </p>
      </div>

      <div className="flex gap-2 flex-wrap justify-center">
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
          className={`absolute flex flex-col items-center justify-center w-36 h-36 rounded-full transition-all duration-100 select-none cursor-pointer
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
        </div>
      )}

      <Button
        variant="outline"
        size="sm"
        onClick={() => setCount(0)}
        className="gap-2"
        data-testid="tasbih-reset"
      >
        <RotateCcw className="w-4 h-4" />
        {isRTL ? "إعادة" : "Reset"}
      </Button>

      <div className="text-center space-y-1 max-w-xs">
        <p className="text-sm font-medium text-muted-foreground">
          {isRTL ? "أفضل ما يُسبَّح به:" : "Recommended tasbihat:"}
        </p>
        <p className="text-sm">سُبْحَانَ اللَّهِ • الْحَمْدُ لِلَّهِ • اللَّهُ أَكْبَرُ</p>
        <p className="text-xs text-muted-foreground">SubhanAllah • Alhamdulillah • Allahu Akbar</p>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────
// Qur'anic Dua Card
// ─────────────────────────────────────────
function QuranDuaCard({ dua, language }: { dua: QuranDua; language: string }) {
  const isRTL = language === "ar";
  const { addFavorite, removeFavorite, isFavorite, getFavoriteId } = useFavorites();
  const { fontSize } = useSettings();
  const arabicSize = { small: "text-lg", medium: "text-xl", large: "text-2xl", xl: "text-3xl" }[fontSize] ?? "text-xl";
  const favRef = `qurandua-${dua.id}`;
  const favorited = isFavorite("adhkar", favRef);

  const handleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (favorited) {
      const id = getFavoriteId("adhkar", favRef);
      if (id) removeFavorite(id);
    } else {
      addFavorite({ type: "adhkar", reference: favRef, textArabic: dua.arabic, textEnglish: dua.meaning_en });
    }
  };

  const handleShare = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const text = `${dua.arabic}\n\n${isRTL ? dua.meaning_ar : dua.meaning_en}\n\n— ${isRTL ? dua.source_ar : dua.source_en}`;
    try {
      if (navigator.share) await navigator.share({ text });
      else await navigator.clipboard.writeText(text);
    } catch {}
  };

  return (
    <Card className="hover:shadow-md transition-all duration-200" data-testid={`quran-dua-card-${dua.id}`}>
      <CardHeader className="pb-2 pt-3 px-4">
        <div className="flex items-start justify-between gap-2 flex-wrap">
          <p className={`text-sm font-medium ${isRTL ? "text-right" : ""}`}>
            {isRTL ? dua.title_ar : dua.title_en}
          </p>
          <div className="flex items-center gap-1 shrink-0">
            <button
              onClick={handleFavorite}
              className="p-1.5 rounded-full hover:bg-muted transition-colors"
              data-testid={`qurandua-favorite-${dua.id}`}
            >
              <Heart className={`w-3.5 h-3.5 ${favorited ? "fill-rose-500 text-rose-500" : "text-muted-foreground"}`} />
            </button>
            <button
              onClick={handleShare}
              className="p-1.5 rounded-full hover:bg-muted transition-colors"
              data-testid={`qurandua-share-${dua.id}`}
            >
              <Share2 className="w-3.5 h-3.5 text-muted-foreground" />
            </button>
            <Badge variant="outline" className="text-xs font-normal text-muted-foreground">
              {isRTL ? dua.source_ar : dua.source_en}
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3 px-4 pb-4">
        <p
          className={`${arabicSize} leading-loose text-right`}
          style={{ fontFamily: "'Scheherazade New', 'Amiri', serif", lineHeight: "2.2" }}
          dir="rtl"
        >
          {dua.arabic}
        </p>
        <div className="bg-primary/5 border border-primary/15 rounded-md px-3 py-2">
          <p className="text-xs text-muted-foreground" dir={isRTL ? "rtl" : "ltr"}>
            💡 {isRTL ? dua.meaning_ar : dua.meaning_en}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

// ─────────────────────────────────────────
// Qur'anic Duas Tab
// ─────────────────────────────────────────
function QuranDuasTab({ language }: { language: string }) {
  const isRTL = language === "ar";
  const totalDuas = prophetGroups.reduce((sum, g) => sum + g.duas.length, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 pb-1">
        <BookOpen className="w-5 h-5 text-primary shrink-0" />
        <div>
          <h2 className="font-semibold text-base">
            {isRTL ? "أدعية الأنبياء في القرآن الكريم" : "Supplications of the Prophets in the Qur'an"}
          </h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            {isRTL
              ? `${totalDuas} دعاءً قرآنياً من ${prophetGroups.length} نبياً — كلها من القرآن الكريم`
              : `${totalDuas} Qur'anic supplications across ${prophetGroups.length} prophets — all directly from the Qur'an`}
          </p>
        </div>
      </div>

      {prophetGroups.map((group) => (
        <div key={group.id} className="space-y-3">
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${group.badge}`}>
              {isRTL ? group.prophet_ar : group.prophet_en}
            </span>
            <Badge variant="secondary" className="text-xs">
              {group.duas.length} {isRTL ? "دعاء" : "duas"}
            </Badge>
          </div>
          <div className="space-y-3">
            {group.duas.map((dua) => (
              <QuranDuaCard key={dua.id} dua={dua} language={language} />
            ))}
          </div>
        </div>
      ))}

      <p className="text-center text-xs text-muted-foreground pb-4 pt-2">
        {isRTL
          ? "جميع هذه الأدعية واردة في القرآن الكريم — المصدر: الموسوعة الشاملة لأدعية الأنبياء"
          : "All these supplications are from the Qur'an — Source: Comprehensive Encyclopedia of Prophetic Supplications"}
      </p>
    </div>
  );
}

// ─────────────────────────────────────────
// Streak Hook
// ─────────────────────────────────────────
function computeStreak(): number {
  try {
    const today = new Date().toISOString().slice(0, 10);
    const dates: string[] = JSON.parse(localStorage.getItem("daleel-streak-dates") || "[]");
    if (!dates.length) return 0;
    const sorted = [...dates].sort().reverse();
    let count = 0;
    let expected = today;
    for (const d of sorted) {
      if (d === expected) {
        count++;
        const dt = new Date(d);
        dt.setDate(dt.getDate() - 1);
        expected = dt.toISOString().slice(0, 10);
      } else break;
    }
    return count;
  } catch { return 0; }
}

function useAdhkarStreak() {
  const today = new Date().toISOString().slice(0, 10);
  const [streak, setStreak] = useState(computeStreak);

  const recordActivity = useCallback(() => {
    try {
      const stored: string[] = JSON.parse(localStorage.getItem("daleel-streak-dates") || "[]");
      if (!stored.includes(today)) {
        const updated = [...stored, today].sort().slice(-365);
        localStorage.setItem("daleel-streak-dates", JSON.stringify(updated));
        setStreak(computeStreak());
      }
    } catch {}
  }, [today]);

  return { streak, recordActivity };
}

// ─────────────────────────────────────────
// Dhikr Card Component
// ─────────────────────────────────────────
function DhikrCard({ dhikr, language, onToggle }: { dhikr: Dhikr; language: string; onToggle?: (delta: number) => void }) {
  const [checked, setChecked] = useState(false);
  const isRTL = language === "ar";
  const { addFavorite, removeFavorite, isFavorite, getFavoriteId } = useFavorites();
  const { fontSize } = useSettings();
  const arabicSize = { small: "text-lg", medium: "text-xl", large: "text-2xl", xl: "text-3xl" }[fontSize] ?? "text-xl";
  const favRef = `adhkar-${dhikr.id}`;
  const favorited = isFavorite("adhkar", favRef);

  const toggle = () => {
    const next = !checked;
    setChecked(next);
    onToggle?.(next ? 1 : -1);
  };

  const handleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (favorited) {
      const id = getFavoriteId("adhkar", favRef);
      if (id) removeFavorite(id);
    } else {
      addFavorite({ type: "adhkar", reference: favRef, textArabic: dhikr.arabic, textEnglish: dhikr.translation_en });
    }
  };

  const handleShare = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const text = `${dhikr.arabic}\n\n${isRTL ? dhikr.translation_ar : dhikr.translation_en}\n\n— ${isRTL ? dhikr.source_ar : dhikr.source_en}`;
    try {
      if (navigator.share) await navigator.share({ text });
      else await navigator.clipboard.writeText(text);
    } catch {}
  };

  const [isSpeaking, setIsSpeaking] = useState(false);

  const handleSpeak = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!("speechSynthesis" in window)) return;
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }
    const utt = new SpeechSynthesisUtterance(dhikr.arabic);
    utt.lang = "ar-SA";
    utt.rate = 0.75;
    utt.onend = () => setIsSpeaking(false);
    utt.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utt);
    setIsSpeaking(true);
  };

  const srcText = isRTL ? dhikr.source_ar : dhikr.source_en;
  const gradeColor =
    srcText.toLowerCase().includes("sahih") || dhikr.source_ar.includes("صحيح")
      ? "text-emerald-600 dark:text-emerald-400"
      : srcText.toLowerCase().includes("hasan") || dhikr.source_ar.includes("حسن")
      ? "text-amber-600 dark:text-amber-400"
      : "text-muted-foreground";

  return (
    <Card
      className={`transition-all duration-300 cursor-pointer ${checked ? "opacity-50 bg-muted/20" : "hover:shadow-md"}`}
      onClick={toggle}
      data-testid={`dhikr-card-${dhikr.id}`}
    >
      <CardHeader className="pb-2 pt-3 px-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2 flex-wrap">
            <Badge variant={checked ? "secondary" : "outline"} className="text-xs font-normal shrink-0">
              {isRTL ? `${dhikr.count}×` : `×${dhikr.count}`}
            </Badge>
            <span className={`text-xs ${gradeColor}`}>{srcText}</span>
          </div>
          <div className="flex items-center gap-0.5" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={handleFavorite}
              className="p-1.5 rounded-full hover:bg-muted transition-colors"
              data-testid={`dhikr-favorite-${dhikr.id}`}
            >
              <Heart className={`w-3.5 h-3.5 ${favorited ? "fill-rose-500 text-rose-500" : "text-muted-foreground"}`} />
            </button>
            <button
              onClick={handleSpeak}
              className="p-1.5 rounded-full hover:bg-muted transition-colors"
              data-testid={`dhikr-speak-${dhikr.id}`}
              title={isRTL ? "استمع للذكر" : "Listen to dhikr"}
            >
              {isSpeaking
                ? <VolumeX className="w-3.5 h-3.5 text-primary" />
                : <Volume2 className="w-3.5 h-3.5 text-muted-foreground" />}
            </button>
            <button
              onClick={handleShare}
              className="p-1.5 rounded-full hover:bg-muted transition-colors"
              data-testid={`dhikr-share-${dhikr.id}`}
            >
              <Share2 className="w-3.5 h-3.5 text-muted-foreground" />
            </button>
            <div
              className={`w-5 h-5 rounded-full border-2 flex-shrink-0 ml-1 transition-colors ${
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
        </div>
      </CardHeader>
      <CardContent className="space-y-3 px-4 pb-4">
        <p
          className={`${arabicSize} leading-loose text-right`}
          style={{ fontFamily: "'Scheherazade New', 'Amiri', serif", lineHeight: "2.2" }}
          dir="rtl"
        >
          {dhikr.arabic}
        </p>
        <p className="text-sm text-foreground/80">{isRTL ? dhikr.translation_ar : dhikr.translation_en}</p>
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

// ─────────────────────────────────────────
// Main Page
// ─────────────────────────────────────────
export default function AdhkarPage() {
  const { language } = useLanguage();
  const isRTL = language === "ar";
  const [activeTab, setActiveTab] = useState("morning");
  const [checkedCount, setCheckedCount] = useState(0);
  const { streak, recordActivity } = useAdhkarStreak();

  const handleDhikrToggle = useCallback((delta: number) => {
    setCheckedCount((prev) => Math.max(0, prev + delta));
    if (delta > 0) recordActivity();
  }, [recordActivity]);

  const streakDates = useMemo(() => {
    try { return JSON.parse(localStorage.getItem("daleel-streak-dates") || "[]") as string[]; }
    catch { return [] as string[]; }
  }, []);
  const daysThisMonth = useMemo(() => {
    const m = new Date().toISOString().slice(0, 7);
    return streakDates.filter(d => d.startsWith(m)).length;
  }, [streakDates]);

  const activeCategory = categories.find((c) => c.key === activeTab);

  return (
    <div className="flex flex-col h-[calc(100vh-3.5rem)]">
      <div className="border-b bg-background px-4 py-4">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center justify-between gap-3 mb-1">
            <div className="flex items-center gap-3">
              <Wind className="w-6 h-6 text-primary" />
              <h1 className="text-xl font-semibold">
                {isRTL ? "الأذكار والتسبيح" : "Adhkar & Tasbih"}
              </h1>
            </div>
            <div className="flex items-center gap-3">
              {streak > 0 && (
                <div className="flex items-center gap-1">
                  <Flame className="w-4 h-4 text-orange-500" />
                  <span className="text-sm font-medium text-orange-500">{streak}</span>
                </div>
              )}
              {checkedCount > 0 && (
                <span className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                  {checkedCount} ✓
                </span>
              )}
            </div>
          </div>
          <p className="text-sm text-muted-foreground">
            {isRTL
              ? "أذكار صحيحة مأثورة عن النبي ﷺ من حصن المسلم وكتب السنة الصحيحة"
              : "Authentic adhkar from the Prophet ﷺ — sourced from Hisnul Muslim and verified Sunnah collections"}
          </p>
          {(streak > 0 || daysThisMonth > 0 || checkedCount > 0) && (
            <div className="flex items-center gap-2 mt-2 flex-wrap">
              {streak > 0 && (
                <div className="flex items-center gap-1 bg-orange-50 dark:bg-orange-950/40 rounded-full px-2.5 py-0.5 border border-orange-200 dark:border-orange-800">
                  <Flame className="w-3 h-3 text-orange-500" />
                  <span className="text-xs text-orange-600 dark:text-orange-400">
                    {streak} {isRTL ? "يوم متواصل" : "day streak"}
                  </span>
                </div>
              )}
              {daysThisMonth > 0 && (
                <div className="flex items-center gap-1 bg-emerald-50 dark:bg-emerald-950/40 rounded-full px-2.5 py-0.5 border border-emerald-200 dark:border-emerald-800">
                  <CalendarCheck className="w-3 h-3 text-emerald-600" />
                  <span className="text-xs text-emerald-700 dark:text-emerald-400">
                    {daysThisMonth} {isRTL ? "يوم هذا الشهر" : "days this month"}
                  </span>
                </div>
              )}
              {checkedCount > 0 && (
                <div className="flex items-center gap-1 bg-primary/10 rounded-full px-2.5 py-0.5">
                  <span className="text-xs text-primary font-medium">
                    {checkedCount} {isRTL ? "ذكر اليوم ✓" : "done today ✓"}
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="flex flex-col flex-1 min-h-0">
        <div className="border-b bg-background px-4">
          <div className="max-w-3xl mx-auto overflow-x-auto" style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>
            <TabsList className="h-11 bg-transparent gap-1 w-max">
              {categories.map((cat) => (
                <TabsTrigger
                  key={cat.key}
                  value={cat.key}
                  className="gap-1.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-full px-4"
                  data-testid={`tab-${cat.key}`}
                >
                  <span className={cat.color}>{cat.icon}</span>
                  <span className="text-sm whitespace-nowrap">{isRTL ? cat.label_ar : cat.label_en}</span>
                </TabsTrigger>
              ))}
              <TabsTrigger
                value="quran-duas"
                className="gap-1.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-full px-4"
                data-testid="tab-quran-duas"
              >
                <span className="text-emerald-600"><BookOpen className="w-4 h-4" /></span>
                <span className="text-sm whitespace-nowrap">{isRTL ? "أدعية القرآن" : "Qur'anic Duas"}</span>
              </TabsTrigger>
              <TabsTrigger
                value="tasbih"
                className="gap-1.5 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-full px-4"
                data-testid="tab-tasbih"
              >
                <span className="text-violet-500"><Hand className="w-4 h-4" /></span>
                <span className="text-sm whitespace-nowrap">{isRTL ? "التسبيحة" : "Tasbih"}</span>
              </TabsTrigger>
            </TabsList>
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
                    <Badge variant="secondary">{cat.adhkar.length} {isRTL ? "ذكر" : "adhkar"}</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {isRTL ? "اضغط للتحديد ✓" : "Tap to mark done ✓"}
                  </p>
                </div>
                <div className="space-y-3">
                  {cat.adhkar.map((dhikr) => (
                    <DhikrCard key={dhikr.id} dhikr={dhikr} language={language} onToggle={handleDhikrToggle} />
                  ))}
                </div>
                <p className="text-center text-xs text-muted-foreground pb-4 pt-2">
                  {isRTL
                    ? "جميع الأذكار صحيحة أو حسنة — مصدرها حصن المسلم وكتب الحديث الستة"
                    : "All adhkar are Sahih or Hasan — sourced from Hisnul Muslim and the Six Books of Hadith"}
                </p>
              </TabsContent>
            ))}

            <TabsContent value="quran-duas" className="mt-0">
              <QuranDuasTab language={language} />
            </TabsContent>

            <TabsContent value="tasbih" className="mt-0">
              <TasbihCounter />
            </TabsContent>
          </div>
        </ScrollArea>
      </Tabs>
    </div>
  );
}
