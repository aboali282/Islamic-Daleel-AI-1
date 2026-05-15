const HIJRI_MONTHS = [
  { ar: "محرم", en: "Muharram" },
  { ar: "صفر", en: "Safar" },
  { ar: "ربيع الأول", en: "Rabi' al-Awwal" },
  { ar: "ربيع الثاني", en: "Rabi' al-Thani" },
  { ar: "جمادى الأولى", en: "Jumada al-Ula" },
  { ar: "جمادى الآخرة", en: "Jumada al-Akhira" },
  { ar: "رجب", en: "Rajab" },
  { ar: "شعبان", en: "Sha'ban" },
  { ar: "رمضان", en: "Ramadan" },
  { ar: "شوال", en: "Shawwal" },
  { ar: "ذو القعدة", en: "Dhu al-Qi'dah" },
  { ar: "ذو الحجة", en: "Dhu al-Hijjah" },
];

export interface HijriDate {
  day: number;
  month: number;
  year: number;
  monthNameAr: string;
  monthNameEn: string;
  formatted: { ar: string; en: string };
}

export function toHijri(date: Date = new Date()): HijriDate {
  const d = date.getDate();
  const m = date.getMonth() + 1;
  const y = date.getFullYear();

  const a = Math.floor((14 - m) / 12);
  const y2 = y + 4800 - a;
  const m2 = m + 12 * a - 3;
  const jd =
    d +
    Math.floor((153 * m2 + 2) / 5) +
    365 * y2 +
    Math.floor(y2 / 4) -
    Math.floor(y2 / 100) +
    Math.floor(y2 / 400) -
    32045;

  const l = jd - 1948440 + 10632;
  const n = Math.floor((l - 1) / 10631);
  const l2 = l - 10631 * n + 354;
  const j =
    Math.floor((10985 - l2) / 5316) * Math.floor((50 * l2) / 17719) +
    Math.floor(l2 / 5670) * Math.floor((43 * l2) / 15238);
  const l3 =
    l2 -
    Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50) -
    Math.floor(j / 16) * Math.floor((15238 * j) / 43) +
    29;
  const month = Math.floor((24 * l3) / 709);
  const day = l3 - Math.floor((709 * month) / 24);
  const year = 30 * n + j - 30;

  const mObj = HIJRI_MONTHS[month - 1] ?? HIJRI_MONTHS[0];
  return {
    day,
    month,
    year,
    monthNameAr: mObj.ar,
    monthNameEn: mObj.en,
    formatted: {
      ar: `${day} ${mObj.ar} ${year} هـ`,
      en: `${day} ${mObj.en} ${year} AH`,
    },
  };
}
