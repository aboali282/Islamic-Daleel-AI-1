import { useState } from "react";
import { useLanguage } from "@/components/language-context";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronUp, Star, Moon, Sun, Calendar, BookOpen, Heart, Sparkles } from "lucide-react";

// ─── Data ───────────────────────────────────────────────────────────────────

interface Act {
  icon: string;
  title_ar: string;
  title_en: string;
  desc_ar: string;
  desc_en: string;
}

interface Dua {
  arabic: string;
  transliteration?: string;
  meaning_ar: string;
  meaning_en: string;
  source_ar: string;
  source_en: string;
}

interface IslamicDay {
  id: string;
  icon: string;
  name_ar: string;
  name_en: string;
  subtitle_ar: string;
  subtitle_en: string;
  badge_ar: string;
  badge_en: string;
  badgeColor: string;
  frequency_ar: string;
  frequency_en: string;
  freqColor: string;
  evidence_ar: string;
  evidence_en: string;
  source_ar: string;
  source_en: string;
  virtue_ar: string;
  virtue_en: string;
  acts: Act[];
  duas: Dua[];
  warning_ar?: string;
  warning_en?: string;
}

const islamicDays: IslamicDay[] = [
  {
    id: "ashr-dhul-hijjah",
    icon: "🕌",
    name_ar: "العشر الأوائل من ذي الحجة",
    name_en: "First 10 Days of Dhul Hijjah",
    subtitle_ar: "أعظم أيام الدنيا على الإطلاق",
    subtitle_en: "The greatest days of the year",
    badge_ar: "سنوي — ذو الحجة",
    badge_en: "Annual — Dhul Hijjah",
    badgeColor: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300",
    frequency_ar: "مرة في السنة",
    frequency_en: "Once a year",
    freqColor: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300",
    evidence_ar: "﴿وَالْفَجْرِ ۝ وَلَيَالٍ عَشْرٍ﴾ — سورة الفجر: ١-٢\nقال ﷺ: «مَا مِنْ أَيَّامٍ الْعَمَلُ الصَّالِحُ فِيهَا أَحَبُّ إِلَى اللَّهِ مِنْ هَذِهِ الْأَيَّامِ» — صحيح البخاري",
    evidence_en: "﴿By the dawn, and ten nights﴾ — Al-Fajr: 1-2\nThe Prophet ﷺ said: 'There are no days on which righteous deeds are more beloved to Allah than these ten days.' — Sahih al-Bukhari",
    source_ar: "القرآن الكريم (الفجر) + صحيح البخاري",
    source_en: "Qur'an (Al-Fajr) + Sahih al-Bukhari",
    virtue_ar: "اجتمعت فيها أمهات العبادات: الصلاة والصيام والصدقة والحج — وهو ما لا يتأتى في غيرها من الأيام. ذكرها الله بـ'الأيام المعلومات' في القرآن الكريم (الحج: ٢٨).",
    virtue_en: "All major acts of worship converge in these days: prayer, fasting, charity, and Hajj — unique among all other days. Allah called them 'the appointed days' in the Qur'an (Al-Hajj: 28).",
    acts: [
      { icon: "🌙", title_ar: "الصيام التسع", title_en: "Fasting 9 Days", desc_ar: "يُستحب صيام الأيام التسعة الأولى من ذي الحجة — الصيام من أحب الأعمال في هذه الأيام.", desc_en: "Recommended to fast the first nine days of Dhul Hijjah — fasting is among the most beloved deeds in these days." },
      { icon: "📢", title_ar: "التكبير والتهليل والتحميد", title_en: "Takbeer, Tahleel, Tahmeed", desc_ar: "الإكثار من: 'الله أكبر، لا إله إلا الله، الحمد لله' — رفع الصوت في الأسواق والمنازل والمساجد سنة مهجورة.", desc_en: "Say abundantly: 'Allahu Akbar, La ilaha illallah, Alhamdulillah' — raising the voice in markets, homes, and mosques is a neglected sunnah." },
      { icon: "💝", title_ar: "الصدقة والبذل", title_en: "Charity and Giving", desc_ar: "تشمل الصدقة المادية والمعنوية — الإطعام، صلة الرحم، مساعدة المحتاج.", desc_en: "Includes material and moral charity — feeding others, maintaining family ties, helping those in need." },
      { icon: "🔁", title_ar: "التوبة النصوح", title_en: "Sincere Repentance", desc_ar: "فرصة ذهبية للمسارعة إلى التوبة الصادقة وهجران المعاصي بجميع أشكالها.", desc_en: "A golden opportunity to hasten to sincere repentance and abandon all forms of sin." },
      { icon: "🐑", title_ar: "الأضحية (لمن استطاع)", title_en: "Udhiyah / Qurbani", desc_ar: "ذبح الأضحية في يوم النحر (العاشر) وأيام التشريق من أعظم شعائر الإسلام.", desc_en: "Offering the sacrifice on the day of Eid (10th) and the days of Tashriq is among the greatest rites of Islam." },
      { icon: "🌟", title_ar: "قيام الليل والنوافل", title_en: "Night Prayer & Nawafil", desc_ar: "الزيادة من الصلوات التطوعية، والمحافظة على السنن الرواتب وصلاة الضحى وإحياء الليل.", desc_en: "Increase voluntary prayers, maintain the sunnah prayers, pray Duha, and revive the night with Tahajjud." },
    ],
    duas: [
      {
        arabic: "اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، لَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، وَلِلَّهِ الْحَمْدُ",
        meaning_ar: "التكبير المطلق — يُقال في كل وقت في العشر",
        meaning_en: "General Takbeer — to be said at all times during the ten days",
        source_ar: "رواه البخاري معلقاً عن ابن عمر وأبي هريرة",
        source_en: "Reported by al-Bukhari (mu'allaq) from Ibn Umar and Abu Hurairah",
      },
    ],
  },
  {
    id: "yawm-arafah",
    icon: "⛰️",
    name_ar: "يوم عرفة",
    name_en: "Day of Arafah",
    subtitle_ar: "درة تاج الأيام العشرة — يوم العتق من النار",
    subtitle_en: "The crown jewel of the ten days — day of liberation from the Fire",
    badge_ar: "سنوي — ٩ ذو الحجة",
    badge_en: "Annual — 9th Dhul Hijjah",
    badgeColor: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300",
    frequency_ar: "مرة في السنة",
    frequency_en: "Once a year",
    freqColor: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300",
    evidence_ar: "قال ﷺ: «صِيَامُ يَوْمِ عَرَفَةَ أَحْتَسِبُ عَلَى اللَّهِ أَنْ يُكَفِّرَ السَّنَةَ الَّتِي قَبْلَهُ وَالَّتِي بَعْدَهُ» — صحيح مسلم\nقال ﷺ: «مَا مِنْ يَوْمٍ أَكْثَرَ مِنْ أَنْ يُعْتِقَ اللَّهُ فِيهِ عَبْداً مِنَ النَّارِ مِنْ يَوْمِ عَرَفَةَ» — صحيح مسلم",
    evidence_en: "The Prophet ﷺ said: 'Fasting on the day of Arafah, I hope Allah will expiate thereby the year before it and the year after it.' — Sahih Muslim\nHe ﷺ also said: 'There is no day on which Allah frees more people from the Fire than the day of Arafah.' — Sahih Muslim",
    source_ar: "صحيح مسلم",
    source_en: "Sahih Muslim",
    virtue_ar: "يُكفّر صيامه ذنوب سنتين كاملتين (السابقة واللاحقة). يباهي الله بأهل الأرض ملائكة السماء. الدعاء فيه أقرب للإجابة من أي يوم آخر — لغير الحاج تحديداً.",
    virtue_en: "Fasting it expiates sins of two complete years (past and coming). Allah boasts of the people of earth to the angels of heaven. Du'a in it is closest to being answered — specifically for non-pilgrims.",
    acts: [
      { icon: "🌙", title_ar: "الصيام (لغير الحاج)", title_en: "Fasting (non-pilgrim)", desc_ar: "صيام يوم عرفة سنة مؤكدة لغير الحاج — يكفّر ذنوب سنتين.", desc_en: "Fasting the day of Arafah is a confirmed sunnah for non-pilgrims — expiates sins of two years." },
      { icon: "🤲", title_ar: "الدعاء من العصر إلى المغرب", title_en: "Du'a from Asr to Maghrib", desc_ar: "ذروة الانقطاع للدعاء بعد العصر. قال العلماء: 'إذا لم تحج ببدنك، فليحج قلبك ودموعك'.", desc_en: "Peak time for du'a is after Asr. Scholars say: 'If you cannot go to Hajj with your body, let your heart and tears make Hajj.'" },
      { icon: "📖", title_ar: "الإكثار من الذكر", title_en: "Abundant Dhikr", desc_ar: "تكرار أفضل دعاء يوم عرفة مئات المرات: 'لا إله إلا الله وحده...' (انظر الأدعية أدناه).", desc_en: "Repeat the best du'a of Arafah hundreds of times: 'La ilaha illallah wahdahu...' (see duas below)." },
      { icon: "📿", title_ar: "الاستغفار الكثير", title_en: "Abundant Istighfar", desc_ar: "الإلحاح في الاستغفار والتوبة — هذا اليوم يُقال فيه العثرات وتُغفر الذنوب.", desc_en: "Persist in seeking forgiveness and repentance — on this day errors are forgiven and sins are wiped away." },
    ],
    duas: [
      {
        arabic: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
        meaning_ar: "خير الدعاء دعاء يوم عرفة — يُكرر مئات المرات بإخلاص",
        meaning_en: "The best du'a is the du'a of the day of Arafah — to be repeated hundreds of times with sincerity",
        source_ar: "رواه الترمذي وحسّنه — من حصن المسلم",
        source_en: "Narrated by al-Tirmidhi (hasan) — from Hisnul Muslim",
      },
      {
        arabic: "اللَّهُمَّ رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
        meaning_ar: "الدعاء الجامع لخيري الدنيا والآخرة",
        meaning_en: "The comprehensive du'a for the good of both worlds",
        source_ar: "القرآن الكريم — البقرة: ٢٠١",
        source_en: "The Qur'an — Al-Baqarah: 201",
      },
    ],
  },
  {
    id: "laylatul-qadr",
    icon: "✨",
    name_ar: "ليلة القدر والعشر الأواخر من رمضان",
    name_en: "Laylatul Qadr & Last 10 Nights of Ramadan",
    subtitle_ar: "أفضل ليالي الزمان — خير من ألف شهر",
    subtitle_en: "The best nights of time — better than 1000 months",
    badge_ar: "سنوي — رمضان",
    badge_en: "Annual — Ramadan",
    badgeColor: "bg-violet-100 text-violet-800 dark:bg-violet-900/40 dark:text-violet-300",
    frequency_ar: "مرة في السنة",
    frequency_en: "Once a year",
    freqColor: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300",
    evidence_ar: "﴿لَيْلَةُ الْقَدْرِ خَيْرٌ مِّنْ أَلْفِ شَهْرٍ﴾ — سورة القدر: ٣\nقال ﷺ: «مَنْ قَامَ لَيْلَةَ الْقَدْرِ إِيمَاناً وَاحْتِسَاباً غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ» — متفق عليه",
    evidence_en: "﴿The Night of Decree is better than a thousand months﴾ — Al-Qadr: 3\nThe Prophet ﷺ said: 'Whoever stands in prayer on Laylatul Qadr out of faith and seeking reward, his past sins will be forgiven.' — Agreed upon",
    source_ar: "القرآن الكريم (القدر) + متفق عليه",
    source_en: "Qur'an (Al-Qadr) + Agreed upon (Bukhari & Muslim)",
    virtue_ar: "ألف شهر = ٨٣ سنة وأربعة أشهر. من قامها غُفر له ما تقدم من ذنبه. تتنزل فيها الملائكة والروح. تُقدّر فيها مقادير الخلائق للعام القادل. تُطلب في الأوتار من العشر الأواخر، وأرجحها ليلة ٢٧.",
    virtue_en: "A thousand months = 83 years and 4 months. Whoever revives it is forgiven all past sins. Angels and the Spirit descend in it. Destinies for the coming year are decreed in it. Sought in the odd nights of the last 10, most likely the 27th.",
    acts: [
      { icon: "📵", title_ar: "المقاطعة الرقمية الكاملة", title_en: "Complete Digital Detox", desc_ar: "إغلاق الهاتف تماماً من العشاء إلى الفجر — لا أحد يستحق ضياع ثواب ٨٣ سنة من أجله.", desc_en: "Turn off the phone completely from Isha to Fajr — nothing is worth losing the reward of 83 years for." },
      { icon: "🕌", title_ar: "قيام الليل مثنى مثنى", title_en: "Night Prayer (2 by 2)", desc_ar: "ركعتان ثم تسليم. الأفضل ١١ ركعة مع تطويل القراءة والركوع والسجود — ويجوز أكثر.", desc_en: "Two rak'ahs then tasleem. Best is 11 rak'ahs with prolonged recitation, bowing, and prostration — more is permissible." },
      { icon: "🤲", title_ar: "الإلحاح في الدعاء", title_en: "Persistent Du'a", desc_ar: "تكرار دعاء ليلة القدر الذي علّمه النبي ﷺ لعائشة (انظر أدناه) مئات المرات.", desc_en: "Repeat the du'a the Prophet ﷺ taught Aisha (see below) hundreds of times." },
      { icon: "📖", title_ar: "الاستراتيجية القرآنية", title_en: "Qur'anic Strategy", desc_ar: "سورة الإخلاص تعدل ثلث القرآن — قراءتها ٣ مرات = ختمة. قراءتها ١٠٠ مرة يرفع الأجر بشكل استثنائي.", desc_en: "Surah Al-Ikhlas equals 1/3 of the Qur'an — reading it 3 times = one full Qur'an. Reading it 100 times multiplies the reward enormously." },
      { icon: "🏕️", title_ar: "الاعتكاف (إن تيسّر)", title_en: "I'tikaf (if possible)", desc_ar: "الاعتكاف في المسجد في العشر الأواخر التماساً لليلة القدر — لا يُشترط الصوم لصحته.", desc_en: "Seclusion in the mosque during the last 10 nights seeking Laylatul Qadr — fasting is not required for its validity." },
    ],
    duas: [
      {
        arabic: "اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي",
        meaning_ar: "دعاء ليلة القدر — العفو أبلغ من المغفرة، يمحو الذنب كأنه لم يكن",
        meaning_en: "Du'a of Laylatul Qadr — pardon is greater than forgiveness, erasing the sin as if it never happened",
        source_ar: "رواه الترمذي وصحّحه — علّمه النبي ﷺ لعائشة رضي الله عنها",
        source_en: "Narrated by al-Tirmidhi (sahih) — taught by the Prophet ﷺ to Aisha (ra)",
      },
    ],
  },
  {
    id: "yawm-jumah",
    icon: "🌅",
    name_ar: "يوم الجمعة",
    name_en: "Friday (Yawm al-Jumu'ah)",
    subtitle_ar: "سيد الأيام — العيد الأسبوعي للمسلمين",
    subtitle_en: "Master of days — the weekly celebration of Muslims",
    badge_ar: "أسبوعي",
    badge_en: "Weekly",
    badgeColor: "bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300",
    frequency_ar: "كل أسبوع",
    frequency_en: "Every week",
    freqColor: "bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300",
    evidence_ar: "قال ﷺ: «خَيْرُ يَوْمٍ طَلَعَتْ عَلَيْهِ الشَّمْسُ يَوْمُ الْجُمُعَةِ؛ فِيهِ خُلِقَ آدَمُ، وَفِيهِ أُدْخِلَ الْجَنَّةَ، وَفِيهِ أُخْرِجَ مِنْهَا، وَلَا تَقُومُ السَّاعَةُ إِلَّا فِي يَوْمِ الْجُمُعَةِ» — صحيح مسلم\nقال ﷺ: «إِنَّ فِي الْجُمُعَةِ سَاعَةً لَا يُوَافِقُهَا عَبْدٌ مُسْلِمٌ يَدْعُو اللَّهَ فِيهَا إِلَّا اسْتَجَابَ دُعَاءَهُ» — متفق عليه",
    evidence_en: "The Prophet ﷺ said: 'The best day on which the sun rises is Friday; on it Adam was created, on it he was admitted to Paradise, on it he was expelled from it, and the Hour will not occur except on Friday.' — Sahih Muslim\nHe ﷺ said: 'In Friday there is an hour in which a Muslim servant who prays and asks Allah for something will have his request granted.' — Agreed upon",
    source_ar: "صحيح مسلم + متفق عليه",
    source_en: "Sahih Muslim + Agreed upon",
    virtue_ar: "أفضل أيام الأسبوع — مرتبط بأحداث كونية كبرى (الخلق، الجنة، نهاية العالم). يحتوي على ساعة الاستجابة المضمونة بعد العصر.",
    virtue_en: "The best day of the week — linked to cosmic events (creation, paradise, the Hour). Contains a guaranteed hour of answered du'a after Asr prayer.",
    acts: [
      { icon: "🚿", title_ar: "الاغتسال والتنظف", title_en: "Ghusl and Purification", desc_ar: "الاغتسال يوم الجمعة سنة مؤكدة، مع الطيب والسواك وأحسن الثياب.", desc_en: "Ghusl on Friday is a confirmed sunnah, along with perfume, miswak, and best clothes." },
      { icon: "⏰", title_ar: "التبكير إلى المسجد", title_en: "Early Arrival at Mosque", desc_ar: "من راح في الساعة الأولى فكأنما قرّب بدنة، الثانية بقرة، الثالثة كبشاً، الرابعة دجاجة، الخامسة بيضة (البخاري).", desc_en: "Whoever comes in the 1st hour is like offering a camel, 2nd an ox, 3rd a ram, 4th a chicken, 5th an egg (Bukhari)." },
      { icon: "📗", title_ar: "قراءة سورة الكهف", title_en: "Read Surah Al-Kahf", desc_ar: "قراءتها ليلة أو نهار الجمعة تضيء نوراً بين الجمعتين وتعصم من فتن الدجال.", desc_en: "Reading it on Friday night or day lights a nur between the two Fridays and protects from the Dajjal's trials." },
      { icon: "❤️", title_ar: "الإكثار من الصلاة على النبي ﷺ", title_en: "Abundant Salah on the Prophet ﷺ", desc_ar: "تُعرض صلاتك على النبي ﷺ في يوم الجمعة وتزيد من القرب منه يوم القيامة.", desc_en: "Your salah on the Prophet ﷺ is presented to him on Friday and increases closeness to him on the Day of Judgment." },
      { icon: "🤲", title_ar: "اصطياد ساعة الاستجابة بعد العصر", title_en: "Catch the Hour of Response after Asr", desc_ar: "الجلوس في المسجد أو المصلى من بعد العصر حتى المغرب بالدعاء المتواصل — هذا هو الوقت الأرجح للساعة المضمونة.", desc_en: "Sit in the mosque or prayer area from after Asr until Maghrib in continuous du'a — this is the most likely time for the guaranteed hour." },
    ],
    duas: [
      {
        arabic: "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ",
        meaning_ar: "الصلاة الإبراهيمية — تُقال يوم الجمعة وليلتها بكثرة",
        meaning_en: "The Ibrahimic salah — to be said abundantly on Friday and its night",
        source_ar: "رواه البخاري ومسلم",
        source_en: "Narrated by Bukhari and Muslim",
      },
    ],
  },
  {
    id: "yawm-ashura",
    icon: "🌊",
    name_ar: "يوم عاشوراء",
    name_en: "Day of Ashura",
    subtitle_ar: "العاشر من محرم — يوم الشكر والنجاة",
    subtitle_en: "10th of Muharram — day of gratitude and salvation",
    badge_ar: "سنوي — ١٠ محرم",
    badge_en: "Annual — 10th Muharram",
    badgeColor: "bg-cyan-100 text-cyan-800 dark:bg-cyan-900/40 dark:text-cyan-300",
    frequency_ar: "مرة في السنة",
    frequency_en: "Once a year",
    freqColor: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300",
    evidence_ar: "قال ﷺ: «صِيَامُ يَوْمِ عَاشُورَاءَ أَحْتَسِبُ عَلَى اللَّهِ أَنْ يُكَفِّرَ السَّنَةَ الَّتِي قَبْلَهُ» — صحيح مسلم\nلما وجد النبي ﷺ اليهود يصومونه: «نَحْنُ أَحَقُّ وَأَوْلَى بِمُوسَى مِنْكُمْ» فصامه وأمر بصيامه — متفق عليه",
    evidence_en: "The Prophet ﷺ said: 'Fasting on Ashura, I hope Allah will expiate the year before it.' — Sahih Muslim\nWhen he found the Jews fasting it: 'We have more right to Moses than you.' He fasted it and commanded fasting it. — Agreed upon",
    source_ar: "صحيح مسلم + متفق عليه",
    source_en: "Sahih Muslim + Agreed upon",
    virtue_ar: "يوم إنجاء الله لموسى عليه السلام من فرعون. صيامه يكفر ذنوب السنة الماضية. الأفضل صيام تاسوعاء (٩ محرم) معه مخالفةً لأهل الكتاب.",
    virtue_en: "The day Allah saved Musa (Moses) from Pharaoh. Fasting it expiates sins of the past year. Better to also fast the 9th of Muharram (Tasu'a) to differ from the People of the Book.",
    acts: [
      { icon: "🌙", title_ar: "الصيام الثنائي (٩ و١٠ محرم)", title_en: "Fasting Two Days (9th & 10th Muharram)", desc_ar: "الأفضل صيام اليوم التاسع (تاسوعاء) مع العاشر — قال ﷺ قبيل وفاته: 'لئن بقيت إلى قابل لأصومن التاسع'.", desc_en: "Best to fast the 9th (Tasu'a) with the 10th — the Prophet ﷺ said before his death: 'If I live until next year, I will fast the 9th.'" },
      { icon: "💝", title_ar: "الصدقة والعطاء", title_en: "Charity and Giving", desc_ar: "الصدقة في يوم عاشوراء مستحبة — يوم شكر لله على نجاة نبيه موسى.", desc_en: "Charity on Ashura is recommended — it is a day of gratitude to Allah for saving His Prophet Musa." },
      { icon: "🤲", title_ar: "الإكثار من الطاعات", title_en: "Increase in Worship", desc_ar: "يوم عاشوراء كغيره من الأيام الفاضلة — الإكثار من الصلاة والذكر والاستغفار.", desc_en: "Ashura is like other virtuous days — increase prayer, dhikr, and istighfar." },
    ],
    duas: [],
    warning_ar: "تصحيح مهم: يقتصر المشروع في هذا اليوم على الصيام والشكر والطاعات. يُحذر من البدع: لا حزن ولا بكاء ولا لطم (كما تفعل بعض الطوائف)، ولا فرح مبالغ فيه ولا زينة مخصوصة (كما ابتدع آخرون). الدين وسط بين الجفاء والغلو.",
    warning_en: "Important correction: What is prescribed on this day is only fasting, gratitude, and worship. Beware of innovations: no grief, crying, or self-flagellation (as some sects do), and no exaggerated celebration or specific adornment (as others innovated). The religion is a middle path between extremes.",
  },
  {
    id: "nusf-shaban",
    icon: "🌓",
    name_ar: "ليلة النصف من شعبان",
    name_en: "15th Night of Sha'ban",
    subtitle_ar: "بين الاتباع والابتداع",
    subtitle_en: "Between following the Sunnah and innovation",
    badge_ar: "سنوي — ١٥ شعبان",
    badge_en: "Annual — 15th Sha'ban",
    badgeColor: "bg-orange-100 text-orange-800 dark:bg-orange-900/40 dark:text-orange-300",
    frequency_ar: "مرة في السنة",
    frequency_en: "Once a year",
    freqColor: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300",
    evidence_ar: "ورد في صيام يوم النصف من شعبان: أنه يوافق 'الأيام البيض' (١٣ و١٤ و١٥ من كل شهر هجري) التي حث النبي ﷺ على صيامها شهرياً — لا لكونه منتصف شعبان تحديداً.",
    evidence_en: "Fasting the 15th of Sha'ban is permissible because it falls on the 'White Days' (13th, 14th, 15th of any Islamic month) which the Prophet ﷺ encouraged fasting monthly — not because it is specifically the middle of Sha'ban.",
    source_ar: "أقوال ابن باز وابن عثيمين وهيئة كبار العلماء",
    source_en: "Opinions of Ibn Baz, Ibn Uthaymeen, and the Council of Senior Scholars",
    virtue_ar: "لا يوجد فضل ثابت بسند صحيح خاص بهذه الليلة تحديداً — ما يُروى من فضائل مبالغ فيها لم يصح إسناده. الصواب: ممارسة العبادة المعتادة دون تخصيص زائد.",
    virtue_en: "No authentic virtue has been established specifically for this night — the exaggerated virtues narrated have weak chains. The correct approach: practice regular worship without adding specific rituals.",
    acts: [
      { icon: "🌙", title_ar: "صيام الأيام البيض (١٣ و١٤ و١٥)", title_en: "Fast the White Days (13, 14, 15)", desc_ar: "الصيام مشروع لكونه من الأيام البيض الشهرية — لا تخصيصاً لليلة شعبان.", desc_en: "Fasting is prescribed because they are the monthly white days — not as a specific ritual for Sha'ban's night." },
      { icon: "🙏", title_ar: "قيام الليل المعتاد", title_en: "Regular Night Prayer", desc_ar: "من كانت عادته قيام الليل، فليقم ليلها بعبادته المعتادة دون إضافة صيغ زائدة.", desc_en: "Whoever habitually prays at night should do so with their usual worship, without adding specific formulas." },
    ],
    duas: [],
    warning_ar: "ما لم يثبت: لا تخصيص لهذه الليلة بصلاة معينة كـ'صلاة الألفية'، ولا تجمعات جماعية في المساجد لإحيائها، ولا أدعية محددة تجتمع عليها الناس. هذه بدع لم تكن معروفة في عهد النبوة والصحابة — قاله ابن رجب وشيخ الإسلام ابن تيمية.",
    warning_en: "What is NOT established: no specific prayer like 'Salat al-Alfiyyah', no congregational gatherings in mosques for this night, no specific group du'a. These are innovations unknown in the time of the Prophet ﷺ and the Companions — stated by Ibn Rajab and Shaykh al-Islam Ibn Taymiyyah.",
  },
];

// ─── Components ──────────────────────────────────────────────────────────────

function ActItem({ act, isRTL }: { act: Act; isRTL: boolean }) {
  return (
    <div className="flex items-start gap-3">
      <span className="text-xl shrink-0 mt-0.5">{act.icon}</span>
      <div>
        <p className="text-sm font-medium">{isRTL ? act.title_ar : act.title_en}</p>
        <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
          {isRTL ? act.desc_ar : act.desc_en}
        </p>
      </div>
    </div>
  );
}

function DuaBlock({ dua, isRTL }: { dua: Dua; isRTL: boolean }) {
  return (
    <div className="bg-primary/5 border border-primary/20 rounded-xl p-4 space-y-2">
      <p
        className="text-xl leading-loose text-right"
        style={{ fontFamily: "'Scheherazade New', 'Amiri', serif", lineHeight: "2.4" }}
        dir="rtl"
      >
        {dua.arabic}
      </p>
      <p className="text-xs text-muted-foreground italic" dir={isRTL ? "rtl" : "ltr"}>
        💡 {isRTL ? dua.meaning_ar : dua.meaning_en}
      </p>
      <p className="text-xs text-muted-foreground/70" dir={isRTL ? "rtl" : "ltr"}>
        📚 {isRTL ? dua.source_ar : dua.source_en}
      </p>
    </div>
  );
}

function DayCard({ day, isRTL }: { day: IslamicDay; isRTL: boolean }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <Card
      className="overflow-hidden transition-all duration-200 hover:shadow-md"
      data-testid={`day-card-${day.id}`}
    >
      {/* Header — always visible */}
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <div className="flex items-start gap-3 flex-1 min-w-0">
            <span className="text-3xl shrink-0">{day.icon}</span>
            <div className="min-w-0">
              <h2 className="font-bold text-base leading-snug" dir={isRTL ? "rtl" : "ltr"}>
                {isRTL ? day.name_ar : day.name_en}
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5" dir={isRTL ? "rtl" : "ltr"}>
                {isRTL ? day.subtitle_ar : day.subtitle_en}
              </p>
            </div>
          </div>
          <div className="flex flex-col items-end gap-1.5 shrink-0">
            <Badge className={`text-xs font-normal ${day.badgeColor}`}>
              {isRTL ? day.badge_ar : day.badge_en}
            </Badge>
            <Badge className={`text-xs font-normal ${day.freqColor}`}>
              {isRTL ? day.frequency_ar : day.frequency_en}
            </Badge>
          </div>
        </div>

        {/* Virtue summary */}
        <div className="bg-muted/50 rounded-lg px-3 py-2.5 mt-2" dir={isRTL ? "rtl" : "ltr"}>
          <p className="text-xs leading-relaxed text-foreground/80">
            {isRTL ? day.virtue_ar : day.virtue_en}
          </p>
        </div>

        {/* Expand toggle */}
        <Button
          variant="ghost"
          size="sm"
          className="w-full mt-1 text-xs gap-1.5 text-muted-foreground hover:text-foreground"
          onClick={() => setExpanded(!expanded)}
          data-testid={`button-expand-${day.id}`}
        >
          {expanded ? (
            <>
              <ChevronUp className="w-3.5 h-3.5" />
              {isRTL ? "إخفاء التفاصيل" : "Hide details"}
            </>
          ) : (
            <>
              <ChevronDown className="w-3.5 h-3.5" />
              {isRTL ? "عرض التفاصيل والأدعية والأعمال" : "Show details, duas & acts"}
            </>
          )}
        </Button>
      </CardHeader>

      {/* Expandable content */}
      {expanded && (
        <CardContent className="pt-0 space-y-5 border-t">
          {/* Evidence */}
          <div className="pt-4">
            <div className="flex items-center gap-2 mb-2">
              <BookOpen className="w-4 h-4 text-primary" />
              <h3 className="text-sm font-semibold">{isRTL ? "الدليل الشرعي" : "Scriptural Evidence"}</h3>
            </div>
            <div className="bg-card border rounded-lg px-3 py-2.5 space-y-2">
              {(isRTL ? day.evidence_ar : day.evidence_en).split("\n").map((line, i) => (
                <p
                  key={i}
                  className="text-sm leading-relaxed"
                  dir={line.startsWith("﴿") ? "rtl" : isRTL ? "rtl" : "ltr"}
                  style={line.startsWith("﴿") ? { fontFamily: "'Scheherazade New', serif" } : {}}
                >
                  {line}
                </p>
              ))}
              <p className="text-xs text-muted-foreground pt-1">
                📚 {isRTL ? day.source_ar : day.source_en}
              </p>
            </div>
          </div>

          {/* Acts */}
          {day.acts.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Star className="w-4 h-4 text-amber-500" />
                <h3 className="text-sm font-semibold">{isRTL ? "الأعمال المستحبة" : "Recommended Acts"}</h3>
              </div>
              <div className="space-y-3" dir={isRTL ? "rtl" : "ltr"}>
                {day.acts.map((act, i) => (
                  <ActItem key={i} act={act} isRTL={isRTL} />
                ))}
              </div>
            </div>
          )}

          {/* Duas */}
          {day.duas.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Heart className="w-4 h-4 text-rose-500" />
                <h3 className="text-sm font-semibold">{isRTL ? "الأدعية المأثورة" : "Authentic Duas"}</h3>
              </div>
              <div className="space-y-3">
                {day.duas.map((dua, i) => (
                  <DuaBlock key={i} dua={dua} isRTL={isRTL} />
                ))}
              </div>
            </div>
          )}

          {/* Warning / correction */}
          {(isRTL ? day.warning_ar : day.warning_en) && (
            <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-xl p-4">
              <div className="flex items-start gap-2">
                <span className="text-amber-600 dark:text-amber-400 text-base shrink-0 mt-0.5">⚠️</span>
                <p
                  className="text-xs text-amber-800 dark:text-amber-300 leading-relaxed"
                  dir={isRTL ? "rtl" : "ltr"}
                >
                  {isRTL ? day.warning_ar : day.warning_en}
                </p>
              </div>
            </div>
          )}
        </CardContent>
      )}
    </Card>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default function IslamicDaysPage() {
  const { language, isRTL } = useLanguage();

  return (
    <div
      className="min-h-screen"
      dir={isRTL ? "rtl" : "ltr"}
      style={{ fontFamily: isRTL ? "'Scheherazade New', 'Amiri', sans-serif" : undefined }}
    >
      {/* Hero header */}
      <div className="border-b bg-gradient-to-b from-primary/5 to-transparent">
        <div className="max-w-2xl mx-auto px-4 py-6">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-2xl bg-primary/10 shrink-0">
              <Calendar className="w-7 h-7 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">
                {isRTL ? "أهم أيام الإسلام" : "Most Important Days in Islam"}
              </h1>
              <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                {isRTL
                  ? "مواسم الطاعات وفضائل الأيام والليالي — من محكم الكتاب وصحيح السنة"
                  : "Seasons of worship and the virtues of blessed days and nights — from the Qur'an and authentic Sunnah"}
              </p>
              <div className="flex flex-wrap gap-2 mt-3">
                <Badge variant="outline" className="text-xs gap-1">
                  <Sparkles className="w-3 h-3" />
                  {isRTL ? "٦ مواسم" : "6 Seasons"}
                </Badge>
                <Badge variant="outline" className="text-xs">
                  {isRTL ? "قرآن وحديث صحيح فقط" : "Qur'an & Sahih Hadith only"}
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Cards */}
      <div className="max-w-2xl mx-auto px-4 py-6 space-y-4">
        {islamicDays.map((day) => (
          <DayCard key={day.id} day={day} isRTL={isRTL} />
        ))}

        {/* Footer note */}
        <p className="text-center text-xs text-muted-foreground pb-4 pt-2 leading-relaxed">
          {isRTL
            ? "جميع المعلومات مستقاة من القرآن الكريم والأحاديث الصحيحة والحسنة — المصدر: الدراسة التحليلية لفضائل الأيام والليالي"
            : "All information is sourced from the Qur'an and authentic/hasan hadiths — Source: Analytical study of the virtues of blessed days and nights"}
        </p>
      </div>
    </div>
  );
}
