import { useState, useEffect } from "react";
import { WifiOff } from "lucide-react";
import { useLanguage } from "@/components/language-context";

export function OfflineBanner() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const { language } = useLanguage();

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  if (isOnline) return null;

  return (
    <div className="bg-amber-500 dark:bg-amber-600 text-white text-xs py-1.5 px-4 flex items-center justify-center gap-2 z-50">
      <WifiOff className="w-3.5 h-3.5 shrink-0" />
      <span>
        {language === "ar"
          ? "أنت غير متصل بالإنترنت — يمكنك الاستمرار في تصفح المحتوى المحفوظ"
          : "You are offline — cached content is still available"}
      </span>
    </div>
  );
}
