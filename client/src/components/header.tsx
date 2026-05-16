import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { useTheme } from "@/components/theme-provider";
import { useLanguage } from "@/components/language-context";
import { useSettings, type Madhhab, type ChatHistoryMode, type UserMode } from "@/components/settings-context";
import { Moon, Sun, MessageCircle, BookOpen, Languages, Heart, Settings, Type, Scale, HelpCircle, FileText, History, GraduationCap, User, Wind, Clock, MoreHorizontal, CalendarDays, Search, Bell, BellOff, CheckSquare, Compass, Circle, BookMarked, BarChart2, Brain, Shield, Smile } from "lucide-react";
import { ThemePicker } from "@/components/backgrounds/theme-picker";
import daleelLogo from "@/assets/daleel-logo-latest.jpg";
import { useEffect } from "react";

type FontSize = "small" | "medium" | "large" | "xl";

export function Header() {
  const [location] = useLocation();
  const { theme, setTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const {
    newMuslimMode, setNewMuslimMode,
    fontSize, setFontSize,
    madhhab, setMadhhab,
    chatHistoryMode, setChatHistoryMode,
    userMode, setUserMode,
    notificationsEnabled, setNotificationsEnabled,
  } = useSettings();

  const fontSizes: FontSize[] = ["small", "medium", "large", "xl"];

  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");
  const toggleLanguage = () => setLanguage(language === "en" ? "ar" : "en");

  const madhhabOptions: { value: Madhhab; label: string }[] = [
    { value: "none", label: t("noPreference") },
    { value: "hanafi", label: t("hanafi") },
    { value: "shafii", label: t("shafii") },
    { value: "maliki", label: t("maliki") },
    { value: "hanbali", label: t("hanbali") },
  ];

  const handleNotificationsToggle = async (enabled: boolean) => {
    if (enabled && "Notification" in window) {
      const permission = await Notification.requestPermission();
      if (permission !== "granted") return;
    }
    setNotificationsEnabled(enabled);
  };

  useEffect(() => {
    if (!notificationsEnabled || !("Notification" in window) || Notification.permission !== "granted") return;
    const isAr = language === "ar";
    const check = () => {
      const now = new Date();
      const h = now.getHours();
      const m = now.getMinutes();
      if (h === 6 && m === 0) {
        new Notification(isAr ? "دليل ● أذكار الصباح 🌅" : "Daleel ● Morning Adhkar 🌅", {
          body: isAr ? "حان وقت أذكار الصباح" : "Time for your morning adhkar",
          icon: "/icon-512.png",
          tag: "morning-adhkar",
        });
      }
      if (h === 18 && m === 0) {
        new Notification(isAr ? "دليل ● أذكار المساء 🌙" : "Daleel ● Evening Adhkar 🌙", {
          body: isAr ? "حان وقت أذكار المساء" : "Time for your evening adhkar",
          icon: "/icon-512.png",
          tag: "evening-adhkar",
        });
      }
    };
    const interval = setInterval(check, 60000);
    return () => clearInterval(interval);
  }, [notificationsEnabled, language]);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-14 items-center justify-between gap-4 px-4 md:px-6">
        <div className="flex items-center gap-2">
          <Link href="/">
            <div
              className="flex items-center gap-3 cursor-pointer hover-elevate px-2 py-1 rounded-md"
              data-testid="link-home"
            >
              <img src={daleelLogo} alt="Daleel Logo" className="h-10 w-auto object-contain" />
            </div>
          </Link>
        </div>

        <nav className="flex items-center gap-1">
          <Link href="/">
            <Button variant={location === "/" ? "default" : "ghost"} size="sm" className="gap-2" data-testid="nav-chat">
              <MessageCircle className="h-4 w-4" />
              <span className="hidden sm:inline">{t("chat")}</span>
            </Button>
          </Link>
          <Link href="/quran">
            <Button variant={location.startsWith("/quran") || location.startsWith("/mushaf") ? "default" : "ghost"} size="sm" className="gap-2" data-testid="nav-quran">
              <BookOpen className="h-4 w-4" />
              <span className="hidden sm:inline">{t("quran")}</span>
            </Button>
          </Link>
          <Link href="/adhkar">
            <Button variant={location === "/adhkar" ? "default" : "ghost"} size="sm" className="gap-2" data-testid="nav-adhkar">
              <Wind className="h-4 w-4" />
              <span className="hidden sm:inline">{t("adhkar")}</span>
            </Button>
          </Link>
          <Link href="/prayer-times">
            <Button variant={location === "/prayer-times" ? "default" : "ghost"} size="sm" className="gap-2" data-testid="nav-prayer-times">
              <Clock className="h-4 w-4" />
              <span className="hidden sm:inline">{t("prayerTimes")}</span>
            </Button>
          </Link>
          <Link href="/search">
            <Button variant={location === "/search" ? "default" : "ghost"} size="sm" className="gap-2" data-testid="nav-search">
              <Search className="h-4 w-4" />
              <span className="hidden md:inline">{language === "ar" ? "بحث" : "Search"}</span>
            </Button>
          </Link>

          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant={["/favorites", "/faq", "/learning", "/islamic-days", "/today", "/challenge", "/hisnul", "/my-duas", "/nafl", "/kids"].includes(location) ? "default" : "ghost"}
                size="sm"
                className="gap-1"
                data-testid="nav-more"
              >
                <MoreHorizontal className="h-4 w-4" />
                <span className="hidden sm:inline text-xs">{t("more")}</span>
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-52 p-1" align="center">
              <div className="flex flex-col gap-0.5">
                <Link href="/today">
                  <Button variant={location === "/today" ? "secondary" : "ghost"} size="sm" className="w-full justify-start gap-2" data-testid="nav-today">
                    <CheckSquare className="h-4 w-4 text-emerald-600" />
                    <span>{language === "ar" ? "ورد اليوم" : "Today's Adhkar"}</span>
                  </Button>
                </Link>
                <Link href="/tasbih">
                  <Button variant={location === "/tasbih" ? "secondary" : "ghost"} size="sm" className="w-full justify-start gap-2" data-testid="nav-tasbih">
                    <Circle className="h-4 w-4 text-emerald-600" />
                    <span>{language === "ar" ? "عداد التسبيح" : "Tasbih Counter"}</span>
                  </Button>
                </Link>
                <Link href="/khatm">
                  <Button variant={location === "/khatm" ? "secondary" : "ghost"} size="sm" className="w-full justify-start gap-2" data-testid="nav-khatm">
                    <BookMarked className="h-4 w-4 text-primary" />
                    <span>{language === "ar" ? "ختمة القرآن" : "Quran Khatm"}</span>
                  </Button>
                </Link>
                <Link href="/qibla">
                  <Button variant={location === "/qibla" ? "secondary" : "ghost"} size="sm" className="w-full justify-start gap-2" data-testid="nav-qibla">
                    <Compass className="h-4 w-4 text-primary" />
                    <span>{language === "ar" ? "اتجاه القبلة" : "Qibla Direction"}</span>
                  </Button>
                </Link>
                <Link href="/islamic-days">
                  <Button variant={location === "/islamic-days" ? "secondary" : "ghost"} size="sm" className="w-full justify-start gap-2" data-testid="nav-islamic-days">
                    <CalendarDays className="h-4 w-4 text-emerald-600" />
                    <span>{language === "ar" ? "أهم أيام الإسلام" : "Islamic Days"}</span>
                  </Button>
                </Link>
                <Link href="/favorites">
                  <Button variant={location === "/favorites" ? "secondary" : "ghost"} size="sm" className="w-full justify-start gap-2" data-testid="nav-favorites">
                    <Heart className="h-4 w-4" />{t("favorites")}
                  </Button>
                </Link>
                <Link href="/faq">
                  <Button variant={location === "/faq" ? "secondary" : "ghost"} size="sm" className="w-full justify-start gap-2" data-testid="nav-faq">
                    <HelpCircle className="h-4 w-4" />{t("faq")}
                  </Button>
                </Link>
                <Link href="/learning">
                  <Button variant={location === "/learning" ? "secondary" : "ghost"} size="sm" className="w-full justify-start gap-2" data-testid="nav-learning">
                    <GraduationCap className="h-4 w-4" />{t("learningTrack")}
                  </Button>
                </Link>
                <Link href="/stats">
                  <Button variant={location === "/stats" ? "secondary" : "ghost"} size="sm" className="w-full justify-start gap-2" data-testid="nav-stats">
                    <BarChart2 className="h-4 w-4 text-primary" />
                    <span>{language === "ar" ? "إحصائياتي" : "My Stats"}</span>
                  </Button>
                </Link>
                <Separator className="my-0.5" />
                <Link href="/challenge">
                  <Button variant={location === "/challenge" ? "secondary" : "ghost"} size="sm" className="w-full justify-start gap-2" data-testid="nav-challenge">
                    <Brain className="h-4 w-4 text-violet-500" />
                    <span>{language === "ar" ? "تحدي القرآن" : "Quran Challenge"}</span>
                  </Button>
                </Link>
                <Link href="/hisnul">
                  <Button variant={location === "/hisnul" ? "secondary" : "ghost"} size="sm" className="w-full justify-start gap-2" data-testid="nav-hisnul">
                    <Shield className="h-4 w-4 text-emerald-600" />
                    <span>{language === "ar" ? "حصن المسلم" : "Hisnul Muslim"}</span>
                  </Button>
                </Link>
                <Link href="/my-duas">
                  <Button variant={location === "/my-duas" ? "secondary" : "ghost"} size="sm" className="w-full justify-start gap-2" data-testid="nav-my-duas">
                    <Heart className="h-4 w-4 text-rose-500" />
                    <span>{language === "ar" ? "أدعيتي الشخصية" : "My Duas"}</span>
                  </Button>
                </Link>
                <Link href="/nafl">
                  <Button variant={location === "/nafl" ? "secondary" : "ghost"} size="sm" className="w-full justify-start gap-2" data-testid="nav-nafl">
                    <Moon className="h-4 w-4 text-indigo-500" />
                    <span>{language === "ar" ? "تتبع النوافل" : "Nafl Tracker"}</span>
                  </Button>
                </Link>
                <Link href="/kids">
                  <Button variant={location === "/kids" ? "secondary" : "ghost"} size="sm" className="w-full justify-start gap-2" data-testid="nav-kids">
                    <Smile className="h-4 w-4 text-amber-500" />
                    <span>{language === "ar" ? "ركن الأطفال" : "Kids Corner"}</span>
                  </Button>
                </Link>
              </div>
            </PopoverContent>
          </Popover>
        </nav>

        <div className="flex items-center gap-1">
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Settings" data-testid="button-settings">
                <Settings className="h-4 w-4" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80" align="end">
              <div className="space-y-4 max-h-[82vh] overflow-y-auto pr-0.5">
                <h4 className="font-medium">{t("settings")}</h4>

                <div className="flex items-center justify-between gap-2">
                  <div className="space-y-0.5">
                    <Label htmlFor="new-muslim-mode">{t("newMuslimMode")}</Label>
                    <p className="text-xs text-muted-foreground">{t("newMuslimModeDesc")}</p>
                  </div>
                  <Switch id="new-muslim-mode" checked={newMuslimMode} onCheckedChange={setNewMuslimMode} data-testid="switch-new-muslim-mode" />
                </div>

                <Separator />

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Scale className="w-4 h-4" />
                    <Label>{t("madhhab")}</Label>
                  </div>
                  <p className="text-xs text-muted-foreground">{t("madhhabDesc")}</p>
                  <Select value={madhhab} onValueChange={(v) => setMadhhab(v as Madhhab)}>
                    <SelectTrigger data-testid="select-madhhab"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {madhhabOptions.map((opt) => (
                        <SelectItem key={opt.value} value={opt.value} data-testid={`madhhab-${opt.value}`}>{opt.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <Separator />

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <GraduationCap className="w-4 h-4" />
                    <Label>{t("userMode")}</Label>
                  </div>
                  <p className="text-xs text-muted-foreground">{t("userModeDesc")}</p>
                  <Select value={userMode} onValueChange={(v) => setUserMode(v as UserMode)}>
                    <SelectTrigger data-testid="select-user-mode"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="general" data-testid="user-mode-general">
                        <div className="flex items-center gap-2"><User className="w-3 h-3" />{t("generalMode")}</div>
                      </SelectItem>
                      <SelectItem value="student" data-testid="user-mode-student">
                        <div className="flex items-center gap-2"><GraduationCap className="w-3 h-3" />{t("studentMode")}</div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Separator />

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <History className="w-4 h-4" />
                    <Label>{t("chatHistory")}</Label>
                  </div>
                  <p className="text-xs text-muted-foreground">{t("chatHistoryDesc")}</p>
                  <Select value={chatHistoryMode} onValueChange={(v) => setChatHistoryMode(v as ChatHistoryMode)}>
                    <SelectTrigger data-testid="select-chat-history"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="save" data-testid="chat-history-save">{t("saveLocally")}</SelectItem>
                      <SelectItem value="dont-save" data-testid="chat-history-dont-save">{t("dontSave")}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Separator />

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Type className="w-4 h-4" />
                    <Label>{t("fontSize")}</Label>
                  </div>
                  <div className="flex gap-1">
                    {fontSizes.map((fs, idx) => (
                      <Button
                        key={fs}
                        variant={fontSize === fs ? "default" : "outline"}
                        size="sm"
                        className="flex-1"
                        onClick={() => setFontSize(fs)}
                        data-testid={`button-font-${fs}`}
                      >
                        <span style={{ fontSize: `${0.75 + idx * 0.15}rem` }}>A</span>
                      </Button>
                    ))}
                  </div>
                </div>

                <Separator />

                <div className="flex items-center justify-between gap-2">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      {notificationsEnabled ? <Bell className="w-4 h-4" /> : <BellOff className="w-4 h-4" />}
                      <Label htmlFor="notifications-mode">
                        {language === "ar" ? "تذكيرات الأذكار" : "Adhkar Reminders"}
                      </Label>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {language === "ar" ? "تنبيه بالصباح (6ص) والمساء (6م)" : "Morning 6am & evening 6pm alerts"}
                    </p>
                  </div>
                  <Switch
                    id="notifications-mode"
                    checked={notificationsEnabled}
                    onCheckedChange={handleNotificationsToggle}
                    data-testid="switch-notifications"
                  />
                </div>

                <Separator />

                <ThemePicker />

                <Separator />

                <Link href="/sources">
                  <Button variant="outline" className="w-full gap-2" data-testid="link-sources">
                    <FileText className="w-4 h-4" />
                    {t("sourcesAndMethodology")}
                  </Button>
                </Link>
              </div>
            </PopoverContent>
          </Popover>
          <Button variant="ghost" size="icon" onClick={toggleLanguage} aria-label="Toggle language" data-testid="button-language-toggle">
            <Languages className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label="Toggle theme" data-testid="button-theme-toggle">
            <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          </Button>
        </div>
      </div>
    </header>
  );
}
