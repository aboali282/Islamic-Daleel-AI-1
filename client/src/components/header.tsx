import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/components/theme-provider";
import { useLanguage } from "@/components/language-context";
import { Moon, Sun, MessageCircle, BookOpen, Languages } from "lucide-react";

export function Header() {
  const [location] = useLocation();
  const { theme, setTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "ar" : "en");
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-14 items-center justify-between gap-4 px-4 md:px-6">
        <div className="flex items-center gap-2">
          <Link href="/">
            <span 
              className="text-xl font-semibold text-primary cursor-pointer hover-elevate px-2 py-1 rounded-md"
              data-testid="link-home"
            >
              <span className="font-arabic">دليل</span>
              <span className="mx-2 text-muted-foreground">|</span>
              <span>Daleel</span>
            </span>
          </Link>
        </div>

        <nav className="flex items-center gap-1">
          <Link href="/">
            <Button
              variant={location === "/" ? "default" : "ghost"}
              size="sm"
              className="gap-2"
              data-testid="nav-chat"
            >
              <MessageCircle className="h-4 w-4" />
              <span className="hidden sm:inline">{t("chat")}</span>
            </Button>
          </Link>
          <Link href="/quran">
            <Button
              variant={location.startsWith("/quran") ? "default" : "ghost"}
              size="sm"
              className="gap-2"
              data-testid="nav-quran"
            >
              <BookOpen className="h-4 w-4" />
              <span className="hidden sm:inline">{t("quran")}</span>
            </Button>
          </Link>
        </nav>

        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleLanguage}
            aria-label="Toggle language"
            data-testid="button-language-toggle"
          >
            <Languages className="h-4 w-4" />
            <span className="sr-only">Toggle language</span>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            data-testid="button-theme-toggle"
          >
            <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
