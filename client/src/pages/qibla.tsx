import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/language-context";
import { Compass, MapPin, AlertCircle, Navigation } from "lucide-react";

const MECCA_LAT = 21.3891;
const MECCA_LNG = 39.8579;

function calculateQibla(lat: number, lng: number): number {
  const φ1 = (lat * Math.PI) / 180;
  const φ2 = (MECCA_LAT * Math.PI) / 180;
  const Δλ = ((MECCA_LNG - lng) * Math.PI) / 180;
  const y = Math.sin(Δλ) * Math.cos(φ2);
  const x =
    Math.cos(φ1) * Math.sin(φ2) -
    Math.sin(φ1) * Math.cos(φ2) * Math.cos(Δλ);
  const θ = Math.atan2(y, x);
  return ((θ * 180) / Math.PI + 360) % 360;
}

function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const φ1 = (lat1 * Math.PI) / 180;
  const φ2 = (lat2 * Math.PI) / 180;
  const Δφ = ((lat2 - lat1) * Math.PI) / 180;
  const Δλ = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(Δφ / 2) ** 2 +
    Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) ** 2;
  return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

export default function QiblaPage() {
  const { language } = useLanguage();
  const isRTL = language === "ar";

  const [qiblaAngle, setQiblaAngle] = useState<number | null>(null);
  const [compassHeading, setCompassHeading] = useState(0);
  const [distance, setDistance] = useState<number | null>(null);
  const [hasCompass, setHasCompass] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const handler = (e: DeviceOrientationEvent) => {
      const alpha = (e as DeviceOrientationEvent & { webkitCompassHeading?: number })
        .webkitCompassHeading ?? e.alpha ?? 0;
      setCompassHeading(alpha);
      setHasCompass(true);
    };
    window.addEventListener("deviceorientation", handler, true);
    return () => window.removeEventListener("deviceorientation", handler, true);
  }, []);

  const getLocation = () => {
    setStatus("loading");
    setError(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setQiblaAngle(calculateQibla(latitude, longitude));
        setDistance(haversineKm(latitude, longitude, MECCA_LAT, MECCA_LNG));
        setStatus("done");
      },
      () => {
        setError(
          isRTL
            ? "تعذّر الوصول إلى موقعك. يرجى السماح بالوصول."
            : "Could not access your location. Please allow location access."
        );
        setStatus("idle");
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const needleRotation =
    qiblaAngle !== null ? (qiblaAngle - compassHeading + 360) % 360 : 0;

  const compassPoints = [
    { label: "N", angle: 0 }, { label: "E", angle: 90 },
    { label: "S", angle: 180 }, { label: "W", angle: 270 },
  ];

  return (
    <div className="flex flex-col h-[calc(100vh-3.5rem)]">
      <div className="border-b bg-background px-4 py-4">
        <div className="max-w-xl mx-auto">
          <div className="flex items-center gap-3">
            <Compass className="w-6 h-6 text-primary" />
            <h1 className="text-xl font-semibold">
              {isRTL ? "اتجاه القبلة" : "Qibla Direction"}
            </h1>
          </div>
          <p className="text-sm text-muted-foreground mt-0.5">
            {isRTL
              ? "اعرف اتجاه الكعبة المشرفة من موقعك"
              : "Find the direction of the Ka'bah from your location"}
          </p>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-4 py-8 gap-6">
        <div className="max-w-sm w-full space-y-6">
          {/* Compass */}
          <div className="flex flex-col items-center gap-4">
            <div className="relative w-64 h-64">
              <div className="w-full h-full rounded-full border-4 border-border bg-card/80 dark:bg-card/60 shadow-xl flex items-center justify-center">
                {compassPoints.map(({ label, angle }) => {
                  const rad = ((angle - 90) * Math.PI) / 180;
                  const r = 108;
                  const x = 128 + r * Math.cos(rad);
                  const y = 128 + r * Math.sin(rad);
                  return (
                    <span
                      key={label}
                      className="absolute text-xs font-bold text-muted-foreground"
                      style={{ left: x, top: y, transform: "translate(-50%,-50%)" }}
                    >
                      {label}
                    </span>
                  );
                })}

                {qiblaAngle !== null ? (
                  <div
                    className="absolute inset-0 flex items-center justify-center transition-transform duration-300"
                    style={{ transform: `rotate(${needleRotation}deg)` }}
                  >
                    <div className="relative flex flex-col items-center" style={{ height: 220 }}>
                      <div
                        className="w-1.5 rounded-t-full bg-emerald-500"
                        style={{ height: 90, marginTop: 14 }}
                      />
                      <div className="text-xl leading-none">🕋</div>
                      <div
                        className="w-1.5 rounded-b-full bg-rose-400"
                        style={{ height: 60 }}
                      />
                    </div>
                  </div>
                ) : (
                  <Compass className="w-16 h-16 text-muted-foreground/20" />
                )}

                <div className="absolute inset-0 rounded-full border-2 border-primary/10" />
              </div>
            </div>

            {qiblaAngle !== null && (
              <div className="text-center space-y-1">
                <div className="text-3xl font-bold text-primary">
                  {Math.round(qiblaAngle)}°
                </div>
                <p className="text-sm text-muted-foreground">
                  {isRTL ? "من الشمال" : "from North"}
                </p>
                {distance !== null && (
                  <p className="text-xs text-muted-foreground">
                    {isRTL
                      ? `المسافة إلى مكة المكرمة: ~${distance.toLocaleString()} كم`
                      : `Distance to Mecca: ~${distance.toLocaleString()} km`}
                  </p>
                )}
                {!hasCompass && (
                  <p className="text-xs text-amber-600 dark:text-amber-400 mt-1">
                    {isRTL
                      ? "⚠ لا توجد بوصلة — ضع الزاوية المعروضة أمامك شمالاً"
                      : "⚠ No compass — align the shown angle manually with North"}
                  </p>
                )}
                {hasCompass && (
                  <p className="text-xs text-emerald-600 dark:text-emerald-400">
                    {isRTL ? "✓ بوصلة الجهاز نشطة" : "✓ Device compass active"}
                  </p>
                )}
              </div>
            )}
          </div>

          {error && (
            <Card className="border-destructive/30 bg-destructive/5">
              <CardContent className="pt-3 pb-3">
                <div className="flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-destructive mt-0.5 shrink-0" />
                  <p className="text-sm text-destructive">{error}</p>
                </div>
              </CardContent>
            </Card>
          )}

          <Button
            onClick={getLocation}
            disabled={status === "loading"}
            className="w-full gap-2"
            size="lg"
            data-testid="button-get-qibla"
          >
            <Navigation className="w-4 h-4" />
            {status === "loading"
              ? isRTL ? "جاري تحديد موقعك..." : "Getting your location..."
              : isRTL ? "تحديد اتجاه القبلة" : "Find Qibla Direction"}
          </Button>

          <Card className="bg-muted/30">
            <CardContent className="pt-3 pb-3">
              <div className="flex items-center justify-center gap-2">
                <MapPin className="w-4 h-4 text-emerald-600 shrink-0" />
                <div className="text-center">
                  <p className="text-sm font-medium">
                    {isRTL ? "مكة المكرمة — الكعبة المشرفة" : "Mecca — The Holy Ka'bah"}
                  </p>
                  <p className="text-xs text-muted-foreground">21.3891° N, 39.8579° E</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
