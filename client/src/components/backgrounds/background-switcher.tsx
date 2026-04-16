import { useState, useEffect, useRef } from "react";
import { useBgTheme, type BgThemeId } from "@/components/background-theme-context";
import { ArabesqueGold }   from "./arabesque-gold";
import { NightSkyMosque }  from "./night-sky-mosque";
import { AuroraHaram }     from "./aurora-haram";
import { DesertDusk }      from "./desert-dusk";
import { KaabaMinimal }    from "./kaaba-minimal";
import { GreenDome }       from "./green-dome";

function ThemeLayer({ themeId }: { themeId: BgThemeId }) {
  if (themeId === "arabesque-gold")  return <ArabesqueGold />;
  if (themeId === "night-sky")       return <NightSkyMosque />;
  if (themeId === "aurora-haram")    return <AuroraHaram />;
  if (themeId === "desert-dusk")     return <DesertDusk />;
  if (themeId === "kaaba-minimal")   return <KaabaMinimal />;
  if (themeId === "green-dome")      return <GreenDome />;
  return null;
}

export function BackgroundSwitcher() {
  const { bgTheme } = useBgTheme();

  // Crossfade state machine
  const [activeTheme, setActiveTheme] = useState<BgThemeId>(bgTheme);
  const [opacity, setOpacity]         = useState(1);
  const prevRef  = useRef<BgThemeId>(bgTheme);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (prevRef.current === bgTheme) return;
    if (timerRef.current) clearTimeout(timerRef.current);

    setOpacity(0);
    timerRef.current = setTimeout(() => {
      setActiveTheme(bgTheme);
      prevRef.current = bgTheme;
      timerRef.current = setTimeout(() => setOpacity(1), 20);
    }, 420);

    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [bgTheme]);

  // Hide when no theme is selected
  if (activeTheme === "none") return null;

  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,           // sits at 0; content wrapper goes to z-index: 1
        pointerEvents: "none",
        overflow: "hidden",
        opacity,
        transition: "opacity 0.42s ease-in-out",
        willChange: "opacity",
      }}
    >
      <ThemeLayer themeId={activeTheme} />
    </div>
  );
}
