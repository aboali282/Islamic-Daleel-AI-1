import { createContext, useContext, useState } from "react";

export type BgThemeId =
  | "none"
  | "arabesque-gold"
  | "night-sky"
  | "aurora-haram"
  | "desert-dusk"
  | "kaaba-minimal"
  | "green-dome";

type BgThemeContextType = {
  bgTheme: BgThemeId;
  setBgTheme: (theme: BgThemeId) => void;
};

const BgThemeContext = createContext<BgThemeContextType | undefined>(undefined);

export const BG_THEMES: Array<{
  id: BgThemeId;
  nameEn: string;
  nameAr: string;
  colors: string[];   // gradient stops for preview card
  emoji: string;
}> = [
  {
    id: "none",
    nameEn: "None",
    nameAr: "بلا خلفية",
    colors: ["#1a1a2e", "#16213e"],
    emoji: "✕",
  },
  {
    id: "arabesque-gold",
    nameEn: "Arabesque Gold",
    nameAr: "زخرفة ذهبية",
    colors: ["#0a1628", "#1a2c44", "#c9a84c"],
    emoji: "✦",
  },
  {
    id: "night-sky",
    nameEn: "Night Sky",
    nameAr: "سماء الليل",
    colors: ["#050d1a", "#0a1628", "#f0d080"],
    emoji: "🌙",
  },
  {
    id: "aurora-haram",
    nameEn: "Aurora Haram",
    nameAr: "أورورا الحرم",
    colors: ["#0d3b4f", "#1a0933", "#0a1e3d"],
    emoji: "✦",
  },
  {
    id: "desert-dusk",
    nameEn: "Desert Dusk",
    nameAr: "غسق الصحراء",
    colors: ["#1a0a00", "#3d1c00", "#c47c2b"],
    emoji: "🌅",
  },
  {
    id: "kaaba-minimal",
    nameEn: "Kaaba Minimal",
    nameAr: "الكعبة البسيطة",
    colors: ["#000000", "#111111", "#8a6a00"],
    emoji: "⬛",
  },
  {
    id: "green-dome",
    nameEn: "Green Dome",
    nameAr: "القبة الخضراء",
    colors: ["#0a1f0d", "#0d2e12", "#2e7d32"],
    emoji: "🟢",
  },
];

export function BgThemeProvider({ children }: { children: React.ReactNode }) {
  const [bgTheme, setBgThemeState] = useState<BgThemeId>(() => {
    const saved = localStorage.getItem("daleel-bg-theme");
    if (saved && BG_THEMES.some((t) => t.id === saved)) return saved as BgThemeId;
    return "night-sky";
  });

  const setBgTheme = (theme: BgThemeId) => {
    localStorage.setItem("daleel-bg-theme", theme);
    setBgThemeState(theme);
  };

  return (
    <BgThemeContext.Provider value={{ bgTheme, setBgTheme }}>
      {children}
    </BgThemeContext.Provider>
  );
}

export function useBgTheme() {
  const ctx = useContext(BgThemeContext);
  if (!ctx) throw new Error("useBgTheme must be used within BgThemeProvider");
  return ctx;
}
