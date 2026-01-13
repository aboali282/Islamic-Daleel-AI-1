import { createContext, useContext, useState, useEffect } from "react";

type FontSize = "small" | "medium" | "large" | "xl";
type Madhhab = "hanafi" | "shafii" | "maliki" | "hanbali" | "none";
type ChatHistoryMode = "save" | "dont-save";

type SettingsContextType = {
  newMuslimMode: boolean;
  setNewMuslimMode: (enabled: boolean) => void;
  fontSize: FontSize;
  setFontSize: (size: FontSize) => void;
  madhhab: Madhhab;
  setMadhhab: (madhhab: Madhhab) => void;
  chatHistoryMode: ChatHistoryMode;
  setChatHistoryMode: (mode: ChatHistoryMode) => void;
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

  const [madhhab, setMadhhabState] = useState<Madhhab>(() => {
    const saved = localStorage.getItem("daleel-madhhab");
    return (saved as Madhhab) || "none";
  });

  const [chatHistoryMode, setChatHistoryModeState] = useState<ChatHistoryMode>(() => {
    const saved = localStorage.getItem("daleel-chat-history");
    return (saved as ChatHistoryMode) || "dont-save";
  });

  const setNewMuslimMode = (enabled: boolean) => {
    localStorage.setItem("daleel-new-muslim-mode", enabled.toString());
    setNewMuslimModeState(enabled);
  };

  const setFontSize = (size: FontSize) => {
    localStorage.setItem("daleel-font-size", size);
    setFontSizeState(size);
  };

  const setMadhhab = (m: Madhhab) => {
    localStorage.setItem("daleel-madhhab", m);
    setMadhhabState(m);
  };

  const setChatHistoryMode = (mode: ChatHistoryMode) => {
    localStorage.setItem("daleel-chat-history", mode);
    setChatHistoryModeState(mode);
  };

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("font-small", "font-medium", "font-large", "font-xl");
    root.classList.add(`font-${fontSize}`);
    
    return () => {
      root.classList.remove("font-small", "font-medium", "font-large", "font-xl");
    };
  }, [fontSize]);

  return (
    <SettingsContext.Provider
      value={{
        newMuslimMode,
        setNewMuslimMode,
        fontSize,
        setFontSize,
        madhhab,
        setMadhhab,
        chatHistoryMode,
        setChatHistoryMode,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error("useSettings must be used within a SettingsProvider");
  }
  return context;
}

export type { FontSize, Madhhab, ChatHistoryMode };
