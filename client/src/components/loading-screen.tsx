export function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background">
      <div className="animate-pulse flex flex-col items-center">
        <div className="w-24 h-24 rounded-2xl overflow-hidden shadow-lg bg-white dark:bg-gray-800 flex items-center justify-center">
          <img 
            src="/icon-512.png" 
            alt="Daleel" 
            className="w-20 h-20 object-contain"
          />
        </div>
        <h1 className="mt-4 text-2xl font-bold text-primary">Daleel</h1>
        <p className="text-sm text-muted-foreground">دليل</p>
      </div>
      <div className="mt-8 flex gap-1.5">
        <span className="w-2.5 h-2.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
        <span className="w-2.5 h-2.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
        <span className="w-2.5 h-2.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
      </div>
    </div>
  );
}
