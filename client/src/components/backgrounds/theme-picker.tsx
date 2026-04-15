import { useBgTheme, BG_THEMES } from "@/components/background-theme-context";
import { useLanguage } from "@/components/language-context";
import { Palette } from "lucide-react";
import { Label } from "@/components/ui/label";

export function ThemePicker() {
  const { bgTheme, setBgTheme } = useBgTheme();
  const { language, t }         = useLanguage();

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <Palette className="w-4 h-4" />
        <Label>{t("backgroundTheme")}</Label>
      </div>
      <p className="text-xs text-muted-foreground">{t("backgroundThemeDesc")}</p>

      <div className="grid grid-cols-3 gap-2">
        {BG_THEMES.map((theme) => {
          const isSelected = bgTheme === theme.id;
          const gradientStyle =
            theme.colors.length >= 2
              ? `linear-gradient(135deg, ${theme.colors[0]} 0%, ${theme.colors[1]} 60%, ${theme.colors[2] || theme.colors[1]} 100%)`
              : theme.colors[0];

          return (
            <button
              key={theme.id}
              onClick={() => setBgTheme(theme.id)}
              data-testid={`bg-theme-${theme.id}`}
              className="group flex flex-col items-center gap-1 rounded-lg p-1 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label={language === "ar" ? theme.nameAr : theme.nameEn}
            >
              {/* Preview card */}
              <div
                className="w-full rounded-md overflow-hidden transition-all duration-200"
                style={{
                  height: "56px",
                  background: gradientStyle,
                  border: isSelected
                    ? "2px solid #c9a84c"
                    : "2px solid transparent",
                  boxShadow: isSelected
                    ? "0 0 0 1px rgba(201,168,76,0.4), 0 0 12px rgba(201,168,76,0.2)"
                    : "0 0 0 1px rgba(255,255,255,0.06)",
                  position: "relative",
                }}
              >
                {/* Tiny pattern overlay for visual identity */}
                <div
                  style={{
                    position: "absolute", inset: 0,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "22px",
                    opacity: 0.75,
                  }}
                >
                  {theme.emoji}
                </div>

                {/* Selected checkmark */}
                {isSelected && (
                  <div style={{
                    position: "absolute", top: "3px", right: "4px",
                    width: "10px", height: "10px",
                    borderRadius: "50%",
                    background: "#c9a84c",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    <svg width="6" height="6" viewBox="0 0 6 6">
                      <path d="M1 3 L2.5 4.5 L5 1.5" stroke="black" strokeWidth="1"
                            fill="none" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                )}
              </div>

              {/* Theme name */}
              <span className={`text-center leading-tight transition-colors ${
                isSelected ? "text-amber-400 font-medium" : "text-muted-foreground group-hover:text-foreground"
              }`}
                style={{ fontSize: "9px" }}
              >
                {language === "ar" ? theme.nameAr : theme.nameEn}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
