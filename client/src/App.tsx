import { useState, useEffect } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import { LanguageProvider } from "@/components/language-context";
import { SettingsProvider } from "@/components/settings-context";
import { FavoritesProvider } from "@/components/favorites-context";
import { BgThemeProvider, useBgTheme } from "@/components/background-theme-context";
import { Header } from "@/components/header";
import { LoadingScreen } from "@/components/loading-screen";
import { BackgroundSwitcher } from "@/components/backgrounds/background-switcher";
import ChatPage from "@/pages/chat";
import QuranPage from "@/pages/quran";
import SurahPage from "@/pages/surah";
import MushafPage from "@/pages/mushaf";
import FavoritesPage from "@/pages/favorites";
import SourcesPage from "@/pages/sources";
import FAQPage from "@/pages/faq";
import LearningTrackPage from "@/pages/learning-track";
import AdhkarPage from "@/pages/adhkar";
import PrayerTimesPage from "@/pages/prayer-times";
import IslamicDaysPage from "@/pages/islamic-days";
import SearchPage from "@/pages/search";
import TodayAdhkarPage from "@/pages/today-adhkar";
import QiblaPage from "@/pages/qibla";
import TasbihPage from "@/pages/tasbih";
import KhatmPage from "@/pages/khatm";
import StatsPage from "@/pages/stats";
import ChallengePage from "@/pages/challenge";
import HisnulPage from "@/pages/hisnul";
import MyDuasPage from "@/pages/my-duas";
import NaflPage from "@/pages/nafl";
import KidsPage from "@/pages/kids";
import NotFound from "@/pages/not-found";
import { OfflineBanner } from "@/components/offline-banner";

function Router() {
  return (
    <Switch>
      <Route path="/" component={ChatPage} />
      <Route path="/quran" component={QuranPage} />
      <Route path="/quran/:surahNumber" component={SurahPage} />
      <Route path="/mushaf" component={MushafPage} />
      <Route path="/favorites" component={FavoritesPage} />
      <Route path="/sources" component={SourcesPage} />
      <Route path="/faq" component={FAQPage} />
      <Route path="/learning" component={LearningTrackPage} />
      <Route path="/adhkar" component={AdhkarPage} />
      <Route path="/prayer-times" component={PrayerTimesPage} />
      <Route path="/islamic-days" component={IslamicDaysPage} />
      <Route path="/search" component={SearchPage} />
      <Route path="/today" component={TodayAdhkarPage} />
      <Route path="/qibla" component={QiblaPage} />
      <Route path="/tasbih" component={TasbihPage} />
      <Route path="/khatm" component={KhatmPage} />
      <Route path="/stats" component={StatsPage} />
      <Route path="/challenge" component={ChallengePage} />
      <Route path="/hisnul" component={HisnulPage} />
      <Route path="/my-duas" component={MyDuasPage} />
      <Route path="/nafl" component={NaflPage} />
      <Route path="/kids" component={KidsPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

// Inner app that can access both ThemeProvider and BgThemeProvider contexts
function AppInner() {
  const { bgTheme } = useBgTheme();
  const hasBgTheme  = bgTheme !== "none";

  // Make <body> transparent when a theme is active so the fixed bg (z-index:0) shows through
  useEffect(() => {
    if (hasBgTheme) {
      document.body.classList.add("has-bg-theme");
    } else {
      document.body.classList.remove("has-bg-theme");
    }
    return () => { document.body.classList.remove("has-bg-theme"); };
  }, [hasBgTheme]);

  return (
    <TooltipProvider>
      {/* Animated background layer — fixed, z-index: 0, works in any colour mode */}
      <BackgroundSwitcher />

      {/* Content wrapper at z-index: 1 so it floats above the themed background */}
      <div
        className={`min-h-screen text-foreground transition-colors duration-500 overflow-x-hidden ${!hasBgTheme ? "bg-background" : ""}`}
        style={hasBgTheme ? { position: "relative", zIndex: 1 } : undefined}
      >
        <Header />
        <OfflineBanner />
        <Router />
      </div>

      <Toaster />
    </TooltipProvider>
  );
}

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <ThemeProvider defaultTheme="light" storageKey="daleel-ui-theme">
        <LoadingScreen />
      </ThemeProvider>
    );
  }

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="light" storageKey="daleel-ui-theme">
        <BgThemeProvider>
          <LanguageProvider>
            <SettingsProvider>
              <FavoritesProvider>
                <AppInner />
              </FavoritesProvider>
            </SettingsProvider>
          </LanguageProvider>
        </BgThemeProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
