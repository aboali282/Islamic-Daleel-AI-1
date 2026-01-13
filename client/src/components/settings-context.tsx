import { createContext, useContext, useState, useEffect } from "react";

type FontSize = "small" | "medium" | "large" | "xl";

type SettingsContextType = {
  newMuslimMode: boolean;
  setNewMuslimMode: (enabled: boolean) => void;
  fontSize: FontSize;
  setFontSize: (size: FontSize) => void;
};

const fontSizeClasses: Record<FontSize, string> = {
  small: "text-sm",
  medium: "text-base",
  large: "text-lg",
  xl: "text-xl",
};

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [newMuslimMode, setNewMuslimModeState] = useState<boolean>(() => {
    const saved = localStorage.getItem("daleel-new-muslim-mode");
    return saved === "true";
  });

  const [fontSize, setFontSizeState] = useState<FontSize>(() => {
    const saved = localStorage.getItem("daleel-font-size");
    return (saved as FontSize) || "medium";
  });

  const setNewMuslimMode = (enabled: boolean) => {
    localStorage.setItem("daleel-new-muslim-mode", enabled.toString());
    setNewMuslimModeState(enabled);
  };

  const setFontSize = (size: FontSize) => {
    localStorage.setItem("daleel-font-size", size);
    setFontSizeState(size);
  };

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("font-small", "font-medium", "font-large", "font-xl");
    root.classList.add(`font-${fontSize}`);
  }, [fontSize]);

  return (
    <SettingsContext.Provider value={{ newMuslimMode, setNewMuslimMode, fontSize, setFontSize }}>
      {children}
    </SettingsContext.Provider>
  );
}

export const fontSizeOptions: { value: FontSize; label: string }[] = [
  { value: "small", label: "A" },
  { value: "medium", label: "A" },
  { value: "large", label: "A" },
  { value: "xl", label: "A" },
];

export function useSettings() {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error("useSettings must be used within a SettingsProvider");
  }
  return context;
}
