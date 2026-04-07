import { useState, useEffect, Suspense, lazy } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import { LanguageProvider } from "@/components/language-context";
import { SettingsProvider } from "@/components/settings-context";
import { FavoritesProvider } from "@/components/favorites-context";
import { Header } from "@/components/header";
import { LoadingScreen } from "@/components/loading-screen";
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
import NotFound from "@/pages/not-found";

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
      <Route component={NotFound} />
    </Switch>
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
        <LanguageProvider>
          <SettingsProvider>
            <FavoritesProvider>
              <TooltipProvider>
                <div className="min-h-screen bg-background text-foreground">
                  <Header />
                  <Router />
                </div>
                <Toaster />
              </TooltipProvider>
            </FavoritesProvider>
          </SettingsProvider>
        </LanguageProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
