import { createContext, useContext, useState, useEffect } from "react";

type SettingsContextType = {
  newMuslimMode: boolean;
  setNewMuslimMode: (enabled: boolean) => void;
};

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [newMuslimMode, setNewMuslimModeState] = useState<boolean>(() => {
    const saved = localStorage.getItem("daleel-new-muslim-mode");
    return saved === "true";
  });

  const setNewMuslimMode = (enabled: boolean) => {
    localStorage.setItem("daleel-new-muslim-mode", enabled.toString());
    setNewMuslimModeState(enabled);
  };

  return (
    <SettingsContext.Provider value={{ newMuslimMode, setNewMuslimMode }}>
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
