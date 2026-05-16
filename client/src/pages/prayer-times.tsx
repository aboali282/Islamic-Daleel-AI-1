import { useState, useEffect, useCallback, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useLanguage } from "@/components/language-context";
import {
  MapPin, Navigation, Clock, RefreshCw, ChevronLeft, ChevronRight,
  Sunrise, Sunset, Sun, Moon, Star, AlertCircle, Loader2, Bell, BellOff
} from "lucide-react";

// ─── Types ───────────────────────────────────────────────────────────────────

interface PrayerTimes {
  Fajr: string;
  Sunrise: string;
  Dhuhr: string;
  Asr: string;
  Maghrib: string;
  Isha: string;
  Midnight: string;
}

interface AladhanResponse {
  code: number;
  status: string;
  data: {
    timings: PrayerTimes;
    date: { readable: string; gregorian: { date: string }; hijri: { date: string; month: { en: string; ar: string }; year: string } };
    meta: { latitude: number; longitude: number; timezone: string; method: { name: string } };
  };
}

interface QiblaResponse {
  code: number;
  data: { latitude: number; longitude: number; direction: number };
}

interface LocationState {
  lat: number;
  lng: number;
  city?: string;
  country?: string;
}

const PRAYERS = [
  { key: "Fajr",    icon: "🌙", color: "text-indigo-500",  en: "Fajr",    ar: "الفجر"   },
  { key: "Sunrise", icon: "🌅", color: "text-amber-400",   en: "Sunrise", ar: "الشروق"  },
  { key: "Dhuhr",   icon: "☀️", color: "text-yellow-500",  en: "Dhuhr",   ar: "الظهر"   },
  { key: "Asr",     icon: "🌤️", color: "text-orange-400",  en: "Asr",     ar: "العصر"   },
  { key: "Maghrib", icon: "🌇", color: "text-red-400",     en: "Maghrib", ar: "المغرب"  },
  { key: "Isha",    icon: "🌃", color: "text-blue-500",    en: "Isha",    ar: "العشاء"  },
];

const CALC_METHODS: { value: string; en: string; ar: string }[] = [
  { value: "4",  en: "Umm Al-Qura (Mecca)",         ar: "أم القرى (مكة المكرمة)"    },
  { value: "3",  en: "Muslim World League",          ar: "رابطة العالم الإسلامي"      },
  { value: "2",  en: "ISNA (North America)",         ar: "الجمعية الإسلامية (أمريكا)" },
  { value: "5",  en: "Egyptian General Authority",  ar: "الهيئة المصرية العامة"      },
  { value: "1",  en: "University of Islamic Sciences (Karachi)", ar: "جامعة العلوم الإسلامية (كراتشي)" },
  { value: "7",  en: "Institute of Geophysics, Tehran", ar: "معهد الجيوفيزياء (طهران)" },
  { value: "8",  en: "Gulf Region",                 ar: "منطقة الخليج"               },
  { value: "9",  en: "Kuwait",                      ar: "الكويت"                     },
  { value: "10", en: "Qatar",                       ar: "قطر"                        },
  { value: "11", en: "Majlis Ugama Islam Singapura", ar: "سنغافورة"                   },
  { value: "12", en: "Union Organization Islamic de France", ar: "فرنسا"              },
  { value: "13", en: "Diyanet İşleri Başkanlığı",   ar: "تركيا"                      },
  { value: "15", en: "Spiritual Administration of Muslims of Russia", ar: "روسيا"    },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────

function to12h(time24: string): string {
  const [h, m] = time24.split(":").map(Number);
  const period = h >= 12 ? "PM" : "AM";
  const hour = h % 12 || 12;
  return `${hour}:${String(m).padStart(2, "0")} ${period}`;
}

function timeToMinutes(time24: string): number {
  const [h, m] = time24.split(":").map(Number);
  return h * 60 + m;
}

function nowMinutes(): number {
  const now = new Date();
  return now.getHours() * 60 + now.getMinutes();
}

function getNextPrayer(timings: PrayerTimes): { key: string; minutesLeft: number } | null {
  const now = nowMinutes();
  const ordered = PRAYERS.filter(p => p.key !== "Sunrise");
  for (const p of ordered) {
    const t = timeToMinutes(timings[p.key as keyof PrayerTimes]);
    if (t > now) return { key: p.key, minutesLeft: t - now };
  }
  // Next day Fajr
  const fajrMins = timeToMinutes(timings.Fajr);
  return { key: "Fajr", minutesLeft: (24 * 60 - now) + fajrMins };
}

function formatCountdown(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h > 0) return `${h}h ${m}m`;
  return `${m}m`;
}

function dateToStr(d: Date): string {
  return `${d.getDate().toString().padStart(2, "0")}-${(d.getMonth() + 1).toString().padStart(2, "0")}-${d.getFullYear()}`;
}

// ─── Qibla Compass ───────────────────────────────────────────────────────────
function QiblaCompass({ direction, isRTL }: { direction: number; isRTL: boolean }) {
  const [deviceHeading, setDeviceHeading] = useState<number | null>(null);
  const [permissionDenied, setPermissionDenied] = useState(false);
  const requestedRef = useRef(false);

  const requestCompass = useCallback(async () => {
    if (requestedRef.current) return;
    requestedRef.current = true;

    // iOS 13+ requires permission
    const DevOri = window.DeviceOrientationEvent as any;
    if (typeof DevOri?.requestPermission === "function") {
      try {
        const perm = await DevOri.requestPermission();
        if (perm !== "granted") { setPermissionDenied(true); return; }
      } catch {
        setPermissionDenied(true); return;
      }
    }

    const handler = (e: DeviceOrientationEvent) => {
      const heading = (e as any).webkitCompassHeading ?? (e.alpha != null ? 360 - e.alpha : null);
      if (heading !== null) setDeviceHeading(heading);
    };
    window.addEventListener("deviceorientationabsolute" as any, handler, true);
    window.addEventListener("deviceorientation", handler, true);
  }, []);

  // Needle angle: qibla direction relative to north, adjusted by device heading
  const needleAngle = deviceHeading !== null ? direction - deviceHeading : direction;

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative w-48 h-48">
        {/* Compass ring */}
        <svg viewBox="0 0 200 200" className="w-full h-full">
          {/* Outer ring */}
          <circle cx="100" cy="100" r="95" fill="none" stroke="currentColor" strokeWidth="2" className="text-border" />
          <circle cx="100" cy="100" r="88" fill="none" stroke="currentColor" strokeWidth="1" className="text-muted/30" />

          {/* Cardinal directions */}
          {[
            { label: "N", angle: 0 },
            { label: "E", angle: 90 },
            { label: "S", angle: 180 },
            { label: "W", angle: 270 },
          ].map(({ label, angle }) => {
            const r = Math.PI * angle / 180;
            const x = 100 + 76 * Math.sin(r);
            const y = 100 - 76 * Math.cos(r);
            return (
              <text key={label} x={x} y={y} textAnchor="middle" dominantBaseline="central"
                className="fill-current text-muted-foreground" fontSize="11" fontWeight="600">
                {label}
              </text>
            );
          })}

          {/* Tick marks */}
          {Array.from({ length: 36 }, (_, i) => {
            const a = (i * 10) * Math.PI / 180;
            const r1 = i % 9 === 0 ? 82 : i % 3 === 0 ? 85 : 87;
            const x1 = 100 + 90 * Math.sin(a);
            const y1 = 100 - 90 * Math.cos(a);
            const x2 = 100 + r1 * Math.sin(a);
            const y2 = 100 - r1 * Math.cos(a);
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
              stroke="currentColor" strokeWidth={i % 9 === 0 ? 2 : 1} className="text-border" />;
          })}

          {/* Kaaba icon at center */}
          <rect x="92" y="92" width="16" height="16" rx="2" className="fill-primary" opacity="0.15" />
          <text x="100" y="101" textAnchor="middle" dominantBaseline="central" fontSize="14">🕋</text>

          {/* Qibla needle */}
          <g transform={`rotate(${needleAngle}, 100, 100)`}>
            {/* Arrow pointing to qibla */}
            <polygon points="100,15 106,95 100,105 94,95"
              className="fill-emerald-500" opacity="0.9" />
            <polygon points="100,185 106,105 100,95 94,105"
              className="fill-muted-foreground" opacity="0.4" />
            <circle cx="100" cy="100" r="5" className="fill-background stroke-emerald-500" strokeWidth="2" />
          </g>
        </svg>

        {/* Green dot at tip */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        </div>
      </div>

      <div className="text-center space-y-1">
        <p className="font-semibold text-emerald-600 dark:text-emerald-400">
          {isRTL ? `اتجاه القبلة: ${Math.round(direction)}°` : `Qibla Direction: ${Math.round(direction)}°`}
        </p>
        {deviceHeading !== null ? (
          <Badge variant="outline" className="text-xs text-emerald-600 border-emerald-300">
            {isRTL ? "البوصلة نشطة" : "Live Compass Active"}
          </Badge>
        ) : (
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">
              {isRTL
                ? "الإبرة الخضراء تشير نحو مكة المكرمة (بالنسبة للشمال)"
                : "Green needle points toward Makkah (relative to North)"}
            </p>
            {!permissionDenied && (
              <Button variant="outline" size="sm" onClick={requestCompass} className="text-xs gap-1.5 h-7">
                <Navigation className="w-3 h-3" />
                {isRTL ? "تفعيل البوصلة الحية" : "Enable Live Compass"}
              </Button>
            )}
            {permissionDenied && (
              <p className="text-xs text-orange-500">
                {isRTL ? "تم رفض إذن البوصلة" : "Compass permission denied"}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function PrayerTimesPage() {
  const { language } = useLanguage();
  const isRTL = language === "ar";

  const [location, setLocation] = useState<LocationState | null>(null);
  const [locError, setLocError] = useState<string | null>(null);
  const [locLoading, setLocLoading] = useState(false);

  const [timings, setTimings] = useState<PrayerTimes | null>(null);
  const [hijriDate, setHijriDate] = useState<{ day: string; month: string; year: string } | null>(null);
  const [gregorianDate, setGregorianDate] = useState<string>("");
  const [timezone, setTimezone] = useState<string>("");
  const [prayerLoading, setPrayerLoading] = useState(false);
  const [prayerError, setPrayerError] = useState<string | null>(null);

  const [qibla, setQibla] = useState<number | null>(null);
  const [method, setMethod] = useState<string>(() => localStorage.getItem("daleel-prayer-method") || "4");

  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [tick, setTick] = useState(0);
  const [activeTab, setActiveTab] = useState<"times" | "qibla">("times");
  const [notifEnabled, setNotifEnabled] = useState(() => localStorage.getItem("daleel-notif") === "true");
  const notifiedRef = useRef<Set<string>>(new Set());

  // Live countdown ticker
  useEffect(() => {
    const id = setInterval(() => setTick(t => t + 1), 60000);
    return () => clearInterval(id);
  }, []);

  // Prayer notification scheduler
  useEffect(() => {
    if (!notifEnabled || !timings) return;
    const now = new Date();
    const nowMin = now.getHours() * 60 + now.getMinutes();
    const todayKey = now.toISOString().slice(0, 10);

    PRAYERS.filter(p => p.key !== "Sunrise").forEach(p => {
      const [h, m] = timings[p.key as keyof PrayerTimes].split(":").map(Number);
      const pMin = h * 60 + m;
      const diff = pMin - nowMin;
      const notifKey = `${todayKey}-${p.key}`;
      if (diff >= 0 && diff <= 2 && !notifiedRef.current.has(notifKey)) {
        notifiedRef.current.add(notifKey);
        if (Notification.permission === "granted") {
          new Notification(isRTL ? `🕌 حان وقت ${p.ar}` : `🕌 ${p.en} Prayer Time`, {
            body: isRTL
              ? `وقت ${p.ar}: ${timings[p.key as keyof PrayerTimes]}`
              : `${p.en} prayer time: ${timings[p.key as keyof PrayerTimes]}`,
            icon: "/favicon.ico",
            tag: notifKey,
          });
        }
      }
    });
  }, [tick, timings, notifEnabled, isRTL]);

  const toggleNotifications = async () => {
    if (notifEnabled) {
      setNotifEnabled(false);
      localStorage.setItem("daleel-notif", "false");
      return;
    }
    if (!("Notification" in window)) return;
    const perm = Notification.permission === "granted"
      ? "granted"
      : await Notification.requestPermission();
    if (perm === "granted") {
      setNotifEnabled(true);
      localStorage.setItem("daleel-notif", "true");
    }
  };

  // Reverse geocode (city name)
  const reverseGeocode = useCallback(async (lat: number, lng: number) => {
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=10`,
        { headers: { "Accept-Language": language } }
      );
      const json = await res.json();
      const city = json.address?.city || json.address?.town || json.address?.village || json.address?.county;
      const country = json.address?.country;
      setLocation(prev => prev ? { ...prev, city, country } : null);
    } catch { /* silent */ }
  }, [language]);

  // Get geolocation
  const getLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setLocError(isRTL ? "المتصفح لا يدعم تحديد الموقع" : "Geolocation not supported");
      return;
    }
    setLocLoading(true);
    setLocError(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude: lat, longitude: lng } = pos.coords;
        setLocation({ lat, lng });
        setLocLoading(false);
        reverseGeocode(lat, lng);
      },
      (err) => {
        setLocLoading(false);
        const msgs: Record<number, string> = {
          1: isRTL ? "تم رفض إذن الموقع. يرجى السماح للمتصفح باستخدام الموقع." : "Location permission denied. Please allow location access.",
          2: isRTL ? "تعذّر تحديد الموقع." : "Could not determine location.",
          3: isRTL ? "انتهت مهلة تحديد الموقع." : "Location request timed out.",
        };
        setLocError(msgs[err.code] || (isRTL ? "خطأ غير معروف" : "Unknown error"));
      },
      { timeout: 10000, enableHighAccuracy: false }
    );
  }, [isRTL, reverseGeocode]);

  // Fetch prayer times
  useEffect(() => {
    if (!location) return;
    const fetchTimes = async () => {
      setPrayerLoading(true);
      setPrayerError(null);
      try {
        const dateStr = dateToStr(selectedDate);
        const url = `https://api.aladhan.com/v1/timings/${dateStr}?latitude=${location.lat}&longitude=${location.lng}&method=${method}&tune=0,0,0,0,0,0,0,0,0`;
        const res = await fetch(url);
        if (!res.ok) throw new Error("API error");
        const json: AladhanResponse = await res.json();
        setTimings(json.data.timings);
        setHijriDate({
          day: json.data.date.hijri.date.split("-")[0],
          month: json.data.date.hijri.month[language === "ar" ? "ar" : "en"],
          year: json.data.date.hijri.year,
        });
        setGregorianDate(json.data.date.readable);
        setTimezone(json.data.meta.timezone);
      } catch {
        setPrayerError(isRTL ? "فشل جلب مواقيت الصلاة. تحقق من الاتصال." : "Failed to fetch prayer times. Check your connection.");
      } finally {
        setPrayerLoading(false);
      }
    };
    fetchTimes();
  }, [location, selectedDate, method, language]);

  // Fetch Qibla
  useEffect(() => {
    if (!location) return;
    const fetchQibla = async () => {
      try {
        const res = await fetch(`https://api.aladhan.com/v1/qibla/${location.lat}/${location.lng}`);
        const json: QiblaResponse = await res.json();
        setQibla(json.data.direction);
      } catch { /* silent */ }
    };
    fetchQibla();
  }, [location]);

  // Auto-request on mount
  useEffect(() => { getLocation(); }, []);

  const saveMethod = (m: string) => {
    setMethod(m);
    localStorage.setItem("daleel-prayer-method", m);
  };

  const nextPrayer = timings ? getNextPrayer(timings) : null;
  const nextPrayerInfo = nextPrayer ? PRAYERS.find(p => p.key === nextPrayer.key) : null;

  const changeDate = (delta: number) => {
    setSelectedDate(prev => {
      const d = new Date(prev);
      d.setDate(d.getDate() + delta);
      return d;
    });
  };

  const isToday = selectedDate.toDateString() === new Date().toDateString();

  return (
    <div className="flex flex-col h-[calc(100vh-3.5rem)] overflow-y-auto">
      <div className="border-b bg-background px-4 py-4 sticky top-0 z-10">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Clock className="w-6 h-6 text-primary" />
              <div>
                <h1 className="text-xl font-semibold leading-none">
                  {isRTL ? "مواقيت الصلاة والقبلة" : "Prayer Times & Qibla"}
                </h1>
                {location?.city && (
                  <p className="text-xs text-muted-foreground mt-0.5 flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {location.city}{location.country ? `, ${location.country}` : ""}
                  </p>
                )}
              </div>
            </div>
            <div className="flex items-center gap-1">
              <Button
                variant="ghost" size="icon"
                onClick={toggleNotifications}
                data-testid="button-prayer-notif"
                title={notifEnabled ? (isRTL ? "إيقاف تنبيهات الصلاة" : "Disable prayer alerts") : (isRTL ? "تفعيل تنبيهات الصلاة" : "Enable prayer alerts")}
              >
                {notifEnabled
                  ? <Bell className="w-4 h-4 text-primary fill-primary/20" />
                  : <BellOff className="w-4 h-4 text-muted-foreground" />}
              </Button>
              <Button
                variant="ghost" size="icon" onClick={getLocation}
                disabled={locLoading} data-testid="button-refresh-location"
                title={isRTL ? "تحديث الموقع" : "Refresh location"}
              >
                {locLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 px-4 py-4">
        <div className="max-w-2xl mx-auto space-y-4">

          {/* Location Error */}
          {locError && (
            <Card className="border-orange-200 bg-orange-50 dark:bg-orange-950/20">
              <CardContent className="py-3 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-orange-500 mt-0.5 shrink-0" />
                <div className="space-y-2">
                  <p className="text-sm text-orange-700 dark:text-orange-300">{locError}</p>
                  <Button size="sm" onClick={getLocation} disabled={locLoading} className="gap-1.5 h-7 text-xs">
                    <MapPin className="w-3 h-3" />
                    {isRTL ? "السماح بالوصول للموقع" : "Allow Location Access"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* No location yet */}
          {!location && !locError && !locLoading && (
            <Card>
              <CardContent className="py-8 flex flex-col items-center gap-3 text-center">
                <MapPin className="w-10 h-10 text-primary/40" />
                <p className="text-sm text-muted-foreground">
                  {isRTL
                    ? "نحتاج إلى موقعك لعرض مواقيت الصلاة"
                    : "We need your location to show prayer times"}
                </p>
                <Button onClick={getLocation} className="gap-2">
                  <MapPin className="w-4 h-4" />
                  {isRTL ? "تحديد موقعي" : "Detect My Location"}
                </Button>
              </CardContent>
            </Card>
          )}

          {locLoading && (
            <Card>
              <CardContent className="py-8 flex flex-col items-center gap-3">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
                <p className="text-sm text-muted-foreground">
                  {isRTL ? "جاري تحديد موقعك..." : "Detecting your location..."}
                </p>
              </CardContent>
            </Card>
          )}

          {location && (
            <>
              {/* Tabs */}
              <div className="flex gap-2">
                <Button
                  variant={activeTab === "times" ? "default" : "outline"}
                  size="sm"
                  className="flex-1 gap-2"
                  onClick={() => setActiveTab("times")}
                  data-testid="tab-prayer-times"
                >
                  <Clock className="w-4 h-4" />
                  {isRTL ? "مواقيت الصلاة" : "Prayer Times"}
                </Button>
                <Button
                  variant={activeTab === "qibla" ? "default" : "outline"}
                  size="sm"
                  className="flex-1 gap-2"
                  onClick={() => setActiveTab("qibla")}
                  data-testid="tab-qibla"
                >
                  <Navigation className="w-4 h-4" />
                  {isRTL ? "اتجاه القبلة" : "Qibla Direction"}
                </Button>
              </div>

              {/* ── Prayer Times Tab ── */}
              {activeTab === "times" && (
                <div className="space-y-3">
                  {/* Date navigation */}
                  <div className="flex items-center justify-between">
                    <Button variant="ghost" size="icon" onClick={() => changeDate(-1)} data-testid="button-prev-day">
                      {isRTL ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
                    </Button>
                    <div className="text-center">
                      <p className="text-sm font-medium">
                        {isToday ? (isRTL ? "اليوم" : "Today") : selectedDate.toLocaleDateString(language === "ar" ? "ar-SA" : "en-US", { weekday: "long" })}
                      </p>
                      {gregorianDate && (
                        <p className="text-xs text-muted-foreground">{gregorianDate}</p>
                      )}
                      {hijriDate && (
                        <p className="text-xs text-primary/80">
                          {hijriDate.day} {hijriDate.month} {hijriDate.year} هـ
                        </p>
                      )}
                    </div>
                    <Button variant="ghost" size="icon" onClick={() => changeDate(1)} data-testid="button-next-day">
                      {isRTL ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                    </Button>
                  </div>

                  {/* Calculation method */}
                  <Select value={method} onValueChange={saveMethod}>
                    <SelectTrigger className="h-8 text-xs" data-testid="select-calc-method">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {CALC_METHODS.map(m => (
                        <SelectItem key={m.value} value={m.value} data-testid={`method-${m.value}`}>
                          {isRTL ? m.ar : m.en}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  {/* Next Prayer Banner */}
                  {isToday && nextPrayer && nextPrayerInfo && timings && (
                    <Card className="border-primary/30 bg-primary/5">
                      <CardContent className="py-3 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-2xl">{nextPrayerInfo.icon}</span>
                          <div>
                            <p className="text-xs text-muted-foreground">
                              {isRTL ? "الصلاة القادمة" : "Next Prayer"}
                            </p>
                            <p className="font-semibold">
                              {isRTL ? nextPrayerInfo.ar : nextPrayerInfo.en}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-primary text-lg tabular-nums">
                            {formatCountdown(nextPrayer.minutesLeft)}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {to12h(timings[nextPrayer.key as keyof PrayerTimes])}
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  {/* Prayer List */}
                  {prayerLoading ? (
                    <div className="flex justify-center py-8">
                      <Loader2 className="w-6 h-6 animate-spin text-primary" />
                    </div>
                  ) : prayerError ? (
                    <Card className="border-destructive/30 bg-destructive/5">
                      <CardContent className="py-3 text-sm text-destructive">{prayerError}</CardContent>
                    </Card>
                  ) : timings ? (
                    <Card>
                      <CardContent className="p-0">
                        {PRAYERS.map((prayer, i) => {
                          const time = timings[prayer.key as keyof PrayerTimes];
                          const isNext = isToday && nextPrayer?.key === prayer.key;
                          const isPast = isToday && timeToMinutes(time) < nowMinutes() && !isNext;
                          return (
                            <div
                              key={prayer.key}
                              data-testid={`prayer-row-${prayer.key.toLowerCase()}`}
                              className={`flex items-center justify-between px-4 py-3 ${
                                i < PRAYERS.length - 1 ? "border-b" : ""
                              } ${isNext ? "bg-primary/5" : ""}`}
                            >
                              <div className="flex items-center gap-3">
                                <span className="text-xl">{prayer.icon}</span>
                                <div>
                                  <p className={`font-medium ${isPast ? "text-muted-foreground/60" : ""} ${isNext ? "text-primary font-semibold" : ""}`}>
                                    {isRTL ? prayer.ar : prayer.en}
                                  </p>
                                  {prayer.key === "Sunrise" && (
                                    <p className="text-xs text-muted-foreground">{isRTL ? "ليست صلاة" : "Not a prayer"}</p>
                                  )}
                                </div>
                              </div>
                              <div className="text-right flex items-center gap-2">
                                {isNext && (
                                  <Badge variant="default" className="text-xs px-1.5">
                                    {isRTL ? "قادمة" : "Next"}
                                  </Badge>
                                )}
                                <div>
                                  <p className={`font-mono font-semibold tabular-nums ${isPast ? "text-muted-foreground/60" : ""} ${isNext ? "text-primary" : ""}`}>
                                    {to12h(time)}
                                  </p>
                                  <p className="text-xs text-muted-foreground tabular-nums">{time}</p>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </CardContent>
                    </Card>
                  ) : null}

                  {timezone && (
                    <p className="text-xs text-muted-foreground text-center">
                      {isRTL ? `المنطقة الزمنية: ${timezone}` : `Timezone: ${timezone}`}
                    </p>
                  )}

                  <p className="text-xs text-muted-foreground text-center pb-2">
                    {isRTL
                      ? "مواقيت الصلاة من Aladhan API — قد تختلف قليلاً عن التقاويم المحلية"
                      : "Prayer times via Aladhan API — may slightly differ from local calendars"}
                  </p>
                </div>
              )}

              {/* ── Qibla Tab ── */}
              {activeTab === "qibla" && (
                <div className="space-y-4">
                  <Card>
                    <CardContent className="py-6 flex flex-col items-center gap-4">
                      {qibla !== null ? (
                        <QiblaCompass direction={qibla} isRTL={isRTL} />
                      ) : (
                        <div className="flex flex-col items-center gap-2 py-8">
                          <Loader2 className="w-8 h-8 animate-spin text-primary" />
                          <p className="text-sm text-muted-foreground">
                            {isRTL ? "جاري حساب اتجاه القبلة..." : "Calculating Qibla direction..."}
                          </p>
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="pb-2 pt-3">
                      <CardTitle className="text-sm flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-primary" />
                        {isRTL ? "موقعك الحالي" : "Your Location"}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="pb-3 space-y-1">
                      {location.city && (
                        <p className="text-sm font-medium">{location.city}{location.country ? `, ${location.country}` : ""}</p>
                      )}
                      <p className="text-xs text-muted-foreground tabular-nums">
                        {location.lat.toFixed(4)}°N, {location.lng.toFixed(4)}°E
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="py-3 space-y-2">
                      <div className="flex items-center gap-2 text-sm">
                        <span className="text-xl">🕋</span>
                        <div>
                          <p className="font-medium">{isRTL ? "الكعبة المشرفة" : "The Holy Kaaba"}</p>
                          <p className="text-xs text-muted-foreground">21.4225° N, 39.8262° E — {isRTL ? "مكة المكرمة" : "Makkah al-Mukarramah"}</p>
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground border-t pt-2">
                        {isRTL
                          ? "الاتجاه محسوب بالزاوية الصحيحة (الاتجاه الأقصر على الكرة الأرضية) من موقعك نحو الكعبة المشرفة."
                          : "Direction calculated using the great-circle bearing (shortest path on Earth) from your location to the Kaaba."}
                      </p>
                    </CardContent>
                  </Card>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
