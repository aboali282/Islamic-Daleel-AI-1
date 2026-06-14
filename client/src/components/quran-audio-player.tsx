import { useState, useEffect, useRef, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { useLanguage } from "@/components/language-context";
import {
  Play, Pause, Square, Volume2, VolumeX, Mic2,
  Loader2, ChevronDown, ChevronUp, Users, SkipForward,
  BookText, Repeat, Repeat1,
} from "lucide-react";
import { RECITERS, getAudioUrl, type Reciter } from "@/data/reciters";

const STORAGE_KEY = "daleel-selected-reciter";
const CONTINUE_RECITER_KEY = "daleel-continue-reciter";
const AUTO_ADVANCE_KEY = "daleel-auto-advance";

function ReciterRow({
  r, selected, isRTL, onSelect, badgeVariant,
}: {
  r: Reciter;
  selected: boolean;
  isRTL: boolean;
  onSelect: (id: string) => void;
  badgeVariant: "outline" | "secondary";
}) {
  return (
    <button
      onClick={() => onSelect(r.id)}
      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-colors ${
        selected ? "bg-primary/10 border border-primary/20" : "hover:bg-muted"
      }`}
      data-testid={`reciter-${r.id}`}
    >
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate" dir="rtl">{r.nameAr}</p>
        <p className="text-xs text-muted-foreground truncate">
          {isRTL ? r.country : r.nameEn}
        </p>
      </div>
      <Badge variant={badgeVariant} className="text-xs shrink-0">
        {isRTL ? r.style : r.styleEn}
      </Badge>
      {selected && <span className="w-2 h-2 rounded-full bg-primary shrink-0" />}
    </button>
  );
}

function formatTime(sec: number): string {
  if (!isFinite(sec) || isNaN(sec)) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

async function resolveAudioUrl(reciter: Reciter, surahNumber: number): Promise<string> {
  const resp = await fetch(
    `/api/quran/audio-url?source=${reciter.source}&identifier=${encodeURIComponent(reciter.identifier)}&surah=${surahNumber}`
  );
  if (!resp.ok) throw new Error("audio_not_found");
  const json = await resp.json();
  if (!json.url) throw new Error("audio_not_found");
  return json.url;
}

interface VerseFile { verse_key: string; url: string; }

interface Props {
  surahNumber: number;
  surahNameAr: string;
  surahNameEn: string;
  onSurahEnd?: () => void;
  autoPlay?: boolean;
  onVerseChange?: (verseNum: number | null) => void;
  totalVerses?: number;
}

export function QuranAudioPlayer({
  surahNumber, surahNameAr, surahNameEn,
  onSurahEnd, autoPlay, onVerseChange, totalVerses,
}: Props) {
  const { language } = useLanguage();
  const isRTL = language === "ar";

  /* ── Reciter selection ── */
  const [selectedId, setSelectedId] = useState<string>(() => localStorage.getItem(STORAGE_KEY) ?? "afasy");
  const [continueId, setContinueId] = useState<string>(() =>
    localStorage.getItem(CONTINUE_RECITER_KEY) ?? localStorage.getItem(STORAGE_KEY) ?? "afasy"
  );
  const [autoAdvance, setAutoAdvance] = useState<boolean>(() => localStorage.getItem(AUTO_ADVANCE_KEY) === "true");

  /* ── Audio state ── */
  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [muted, setMuted] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [expanded, setExpanded] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);

  /* ── Verse mode state ── */
  const [verseMode, setVerseMode] = useState(false);
  const [verseRepeat, setVerseRepeat] = useState(1);   // 1, 3, 5, 0 = ∞
  const [verseFiles, setVerseFiles] = useState<VerseFile[]>([]);
  const [currentVerseIdx, setCurrentVerseIdx] = useState(0);
  const [currentVersePlayCount, setCurrentVersePlayCount] = useState(0);

  /* ── Refs ── */
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const resolvedUrl = useRef<string>("");
  const autoAdvanceRef = useRef(autoAdvance);
  const continueIdRef = useRef(continueId);
  const onSurahEndRef = useRef(onSurahEnd);
  const initAudioRef = useRef<(() => void) | null>(null);
  const autoPlayFiredRef = useRef(false);

  const verseModeRef = useRef(false);
  const verseFilesRef = useRef<VerseFile[]>([]);
  const currentVerseIdxRef = useRef(0);
  const currentVersePlayCountRef = useRef(0);
  const verseRepeatRef = useRef(1);
  const onVerseChangeRef = useRef(onVerseChange);
  const playVerseAtRef = useRef<((idx: number, playCount: number) => void) | null>(null);

  /* ── Sync refs ── */
  useEffect(() => { autoAdvanceRef.current = autoAdvance; }, [autoAdvance]);
  useEffect(() => { continueIdRef.current = continueId; }, [continueId]);
  useEffect(() => { onSurahEndRef.current = onSurahEnd; }, [onSurahEnd]);
  useEffect(() => { verseModeRef.current = verseMode; }, [verseMode]);
  useEffect(() => { verseFilesRef.current = verseFiles; }, [verseFiles]);
  useEffect(() => { currentVerseIdxRef.current = currentVerseIdx; }, [currentVerseIdx]);
  useEffect(() => { currentVersePlayCountRef.current = currentVersePlayCount; }, [currentVersePlayCount]);
  useEffect(() => { verseRepeatRef.current = verseRepeat; }, [verseRepeat]);
  useEffect(() => { onVerseChangeRef.current = onVerseChange; }, [onVerseChange]);

  const selectedReciter = RECITERS.find(r => r.id === selectedId) ?? RECITERS[0];
  const continueReciter = RECITERS.find(r => r.id === continueId) ?? RECITERS[0];
  const hasVerseMode = !!selectedReciter.verseRecitationId;

  /* ── Destroy audio ── */
  const destroyAudio = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = "";
      audioRef.current = null;
    }
    setPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    resolvedUrl.current = "";
  }, []);

  /* ── Reset on surah/reciter change ── */
  useEffect(() => {
    destroyAudio();
    setError(null);
    setVerseFiles([]);
    setCurrentVerseIdx(0);
    setCurrentVersePlayCount(0);
    currentVerseIdxRef.current = 0;
    currentVersePlayCountRef.current = 0;
    verseFilesRef.current = [];
    onVerseChangeRef.current?.(null);
    // If new reciter doesn't support verse mode, turn it off
    const newReciter = RECITERS.find(r => r.id === selectedId) ?? RECITERS[0];
    if (!newReciter.verseRecitationId && verseModeRef.current) {
      setVerseMode(false);
      verseModeRef.current = false;
    }
  }, [surahNumber, selectedId, destroyAudio]);

  /* ── Play a single verse (with repeat logic on 'ended') ── */
  const playVerseAt = useCallback((idx: number, playCount: number) => {
    const files = verseFilesRef.current;
    if (!files[idx]) {
      setPlaying(false);
      setLoading(false);
      onVerseChangeRef.current?.(null);
      return;
    }

    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = "";
      audioRef.current = null;
    }

    setCurrentVerseIdx(idx);
    setCurrentVersePlayCount(playCount);
    currentVerseIdxRef.current = idx;
    currentVersePlayCountRef.current = playCount;
    setCurrentTime(0);
    setDuration(0);

    const verseNum = parseInt(files[idx].verse_key.split(":")[1]);
    onVerseChangeRef.current?.(verseNum);

    setLoading(true);
    setError(null);

    const audio = new Audio(files[idx].url);
    audio.volume = muted ? 0 : volume;
    audio.playbackRate = speed;
    audioRef.current = audio;

    audio.addEventListener("loadedmetadata", () => setDuration(audio.duration));
    audio.addEventListener("timeupdate", () => setCurrentTime(audio.currentTime));
    audio.addEventListener("canplay", () => setLoading(false));

    audio.addEventListener("ended", () => {
      setCurrentTime(0);
      const repeat = verseRepeatRef.current;
      const currentCount = currentVersePlayCountRef.current;
      const nextPlayCount = currentCount + 1;

      if (repeat === 0 || nextPlayCount < repeat) {
        setTimeout(() => playVerseAtRef.current?.(currentVerseIdxRef.current, nextPlayCount), 200);
      } else {
        const nextIdx = currentVerseIdxRef.current + 1;
        if (nextIdx < verseFilesRef.current.length) {
          setTimeout(() => playVerseAtRef.current?.(nextIdx, 0), 200);
        } else {
          setPlaying(false);
          setCurrentTime(0);
          onVerseChangeRef.current?.(null);
          if (autoAdvanceRef.current && onSurahEndRef.current) {
            const nextId = continueIdRef.current;
            setSelectedId(nextId);
            localStorage.setItem(STORAGE_KEY, nextId);
            setTimeout(() => onSurahEndRef.current?.(), 150);
          }
        }
      }
    });

    audio.addEventListener("error", () => {
      setError(isRTL ? "تعذّر تشغيل الآية" : "Could not load verse audio");
      setLoading(false);
      setPlaying(false);
    });

    audio.play()
      .then(() => setPlaying(true))
      .catch(() => {
        setError(isRTL ? "تعذّر تشغيل الآية" : "Could not load verse audio");
        setLoading(false);
        setPlaying(false);
      });
  }, [muted, volume, speed, isRTL]);

  useEffect(() => { playVerseAtRef.current = playVerseAt; }, [playVerseAt]);

  /* ── Main initAudio ── */
  const initAudio = useCallback(async () => {
    /* ── Verse mode branch ── */
    if (verseMode && selectedReciter.verseRecitationId) {
      if (audioRef.current) {
        if (playing) { audioRef.current.pause(); setPlaying(false); }
        else { audioRef.current.play().then(() => setPlaying(true)).catch(() => {}); }
        return;
      }

      if (verseFilesRef.current.length === 0) {
        setLoading(true);
        setError(null);
        try {
          const resp = await fetch(
            `/api/quran/verse-audio/${selectedReciter.verseRecitationId}/${surahNumber}`
          );
          if (!resp.ok) throw new Error("fetch failed");
          const json = await resp.json();
          const files: VerseFile[] = json.audio_files ?? [];
          setVerseFiles(files);
          verseFilesRef.current = files;
          setLoading(false);
        } catch {
          setError(isRTL ? "تعذّر تحميل ملفات الآيات" : "Could not load verse files");
          setLoading(false);
          return;
        }
      }

      playVerseAtRef.current?.(currentVerseIdxRef.current, 0);
      return;
    }

    /* ── Normal surah mode ── */
    if (audioRef.current) {
      if (playing) { audioRef.current.pause(); setPlaying(false); }
      else { audioRef.current.play(); setPlaying(true); }
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const url = await resolveAudioUrl(selectedReciter, surahNumber);
      if (!url) throw new Error("no url");
      resolvedUrl.current = url;

      const audio = new Audio(url);
      audio.volume = muted ? 0 : volume;
      audio.playbackRate = speed;
      audioRef.current = audio;

      audio.addEventListener("loadedmetadata", () => setDuration(audio.duration));
      audio.addEventListener("timeupdate", () => setCurrentTime(audio.currentTime));
      audio.addEventListener("ended", () => {
        setPlaying(false);
        setCurrentTime(0);
        if (autoAdvanceRef.current && onSurahEndRef.current) {
          const nextReciterId = continueIdRef.current;
          setSelectedId(nextReciterId);
          localStorage.setItem(STORAGE_KEY, nextReciterId);
          setTimeout(() => onSurahEndRef.current?.(), 150);
        }
      });
      audio.addEventListener("error", () => {
        setError(isRTL ? "تعذّر تشغيل الملف" : "Could not load audio");
        setLoading(false);
        setPlaying(false);
        audioRef.current = null;
      });
      audio.addEventListener("canplay", () => setLoading(false));

      await audio.play();
      setPlaying(true);
    } catch {
      setError(isRTL ? "تعذّر تشغيل الملف" : "Could not load audio");
      setLoading(false);
    }
  }, [selectedReciter, surahNumber, playing, volume, muted, speed, isRTL, verseMode]);

  useEffect(() => { initAudioRef.current = initAudio; }, [initAudio]);

  useEffect(() => {
    if (autoPlay && !autoPlayFiredRef.current) {
      autoPlayFiredRef.current = true;
      const t = setTimeout(() => initAudioRef.current?.(), 600);
      return () => clearTimeout(t);
    }
  }, [autoPlay]);

  /* ── Controls ── */
  const handleStop = () => {
    destroyAudio();
    setError(null);
    onVerseChangeRef.current?.(null);
  };

  const handleSeek = (val: number[]) => {
    const t = val[0];
    setCurrentTime(t);
    if (audioRef.current) audioRef.current.currentTime = t;
  };

  const handleVolume = (val: number[]) => {
    const v = val[0];
    setVolume(v);
    setMuted(v === 0);
    if (audioRef.current) audioRef.current.volume = v;
  };

  const handleMute = () => {
    const next = !muted;
    setMuted(next);
    if (audioRef.current) audioRef.current.volume = next ? 0 : volume;
  };

  const handleSpeed = () => {
    const speeds = [0.75, 1, 1.25, 1.5];
    const next = speeds[(speeds.indexOf(speed) + 1) % speeds.length];
    setSpeed(next);
    if (audioRef.current) audioRef.current.playbackRate = next;
  };

  const handleSelectReciter = (id: string) => {
    setSelectedId(id);
    localStorage.setItem(STORAGE_KEY, id);
    setSheetOpen(false);
  };

  const handleAutoAdvanceToggle = (val: boolean) => {
    setAutoAdvance(val);
    localStorage.setItem(AUTO_ADVANCE_KEY, String(val));
  };

  const handleContinueReciter = (id: string) => {
    setContinueId(id);
    localStorage.setItem(CONTINUE_RECITER_KEY, id);
  };

  const handleVerseRepeat = () => {
    const steps = [1, 3, 5, 0]; // 0 = ∞
    const next = steps[(steps.indexOf(verseRepeat) + 1) % steps.length];
    setVerseRepeat(next);
    verseRepeatRef.current = next;
  };

  const handleVerseModeToggle = () => {
    if (!hasVerseMode) return;
    const next = !verseMode;
    setVerseMode(next);
    verseModeRef.current = next;
    destroyAudio();
    setError(null);
    setCurrentVerseIdx(0);
    setCurrentVersePlayCount(0);
    currentVerseIdxRef.current = 0;
    currentVersePlayCountRef.current = 0;
    onVerseChangeRef.current?.(null);
    if (!next) setVerseFiles([]);
  };

  const repeatLabel = verseRepeat === 0 ? "∞" : `${verseRepeat}×`;

  const currentVerseNum = verseMode && verseFiles[currentVerseIdx]
    ? parseInt(verseFiles[currentVerseIdx].verse_key.split(":")[1])
    : null;

  const livingReciters = RECITERS.filter(r => r.isAlive && !r.isQiraat);
  const deceasedReciters = RECITERS.filter(r => !r.isAlive && !r.isQiraat);
  const qiraatReciters = RECITERS.filter(r => r.isQiraat);

  const qiraatByImam = qiraatReciters.reduce<Record<string, typeof qiraatReciters>>((acc, r) => {
    const imam = r.qiraatImam ?? "أخرى";
    if (!acc[imam]) acc[imam] = [];
    acc[imam].push(r);
    return acc;
  }, {});

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-40 border-t bg-background/95 backdrop-blur-md shadow-2xl transition-all duration-300 ${expanded ? "pb-2" : ""}`}
      data-testid="quran-audio-player"
    >
      <div className="max-w-3xl mx-auto px-3 py-2">
        <div className="flex items-center gap-2">
          {/* Play/Pause */}
          <Button
            variant="default"
            size="icon"
            className="w-9 h-9 rounded-full shrink-0"
            onClick={initAudio}
            disabled={loading}
            data-testid="button-play-audio"
          >
            {loading
              ? <Loader2 className="w-4 h-4 animate-spin" />
              : playing
              ? <Pause className="w-4 h-4" />
              : <Play className="w-4 h-4" />}
          </Button>

          {/* Reciter selector */}
          <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="flex-1 min-w-0 justify-start gap-1.5 h-8"
                data-testid="button-select-reciter"
              >
                <Mic2 className="w-3.5 h-3.5 text-primary shrink-0" />
                <div className="flex-1 min-w-0 text-left">
                  <p className="text-xs font-medium truncate leading-tight" dir="rtl">
                    {selectedReciter.riwaya ?? selectedReciter.nameAr}
                  </p>
                  <p className="text-[10px] text-muted-foreground leading-tight truncate">
                    {verseMode && currentVerseNum
                      ? (isRTL ? `آية ${currentVerseNum}` : `Verse ${currentVerseNum}`) + (totalVerses ? `/${totalVerses}` : "")
                      : isRTL ? selectedReciter.style : selectedReciter.styleEn}
                  </p>
                </div>
                <ChevronDown className="w-3 h-3 text-muted-foreground shrink-0" />
              </Button>
            </SheetTrigger>
            <SheetContent side="bottom" className="max-h-[85vh] p-0">
              <SheetHeader className="px-4 pt-4 pb-2 border-b">
                <SheetTitle className="flex items-center gap-2 text-base">
                  <Users className="w-4 h-4 text-primary" />
                  {isRTL ? "اختر الشيخ أو الرواية" : "Select Reciter or Riwayah"}
                  <Badge variant="secondary" className="text-xs">{RECITERS.length}</Badge>
                </SheetTitle>
              </SheetHeader>
              <ScrollArea className="h-[calc(85vh-70px)]">
                <div className="p-3 space-y-5">
                  {/* Auto-advance setting */}
                  <div className="bg-muted/50 rounded-xl p-3 space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2 min-w-0">
                        <SkipForward className="w-4 h-4 text-primary shrink-0" />
                        <div className="min-w-0">
                          <p className="text-sm font-semibold leading-tight">{isRTL ? "الانتقال التلقائي" : "Auto-advance"}</p>
                          <p className="text-xs text-muted-foreground leading-tight">
                            {isRTL ? "تشغيل السورة التالية تلقائياً عند الانتهاء" : "Play next surah automatically when done"}
                          </p>
                        </div>
                      </div>
                      <Switch checked={autoAdvance} onCheckedChange={handleAutoAdvanceToggle} data-testid="switch-auto-advance" />
                    </div>
                    {autoAdvance && (
                      <div className="space-y-1.5 pt-1 border-t border-border/50">
                        <p className="text-xs font-medium text-muted-foreground px-0.5">
                          {isRTL ? "شيخ السورة التالية:" : "Reciter for next surah:"}
                        </p>
                        <Select value={continueId} onValueChange={handleContinueReciter}>
                          <SelectTrigger className="h-9 text-sm" data-testid="select-continue-reciter">
                            <SelectValue>
                              <span dir="rtl" className="truncate">{continueReciter.riwaya ?? continueReciter.nameAr}</span>
                            </SelectValue>
                          </SelectTrigger>
                          <SelectContent>
                            <SelectGroup>
                              <SelectLabel className="text-emerald-600 dark:text-emerald-400">{isRTL ? "مشايخ أحياء" : "Living Reciters"}</SelectLabel>
                              {livingReciters.map(r => <SelectItem key={r.id} value={r.id}><span dir="rtl">{r.nameAr}</span></SelectItem>)}
                            </SelectGroup>
                            <SelectGroup>
                              <SelectLabel className="text-muted-foreground">{isRTL ? "متوفون — رحمهم الله" : "Deceased Reciters"}</SelectLabel>
                              {deceasedReciters.map(r => <SelectItem key={r.id} value={r.id}><span dir="rtl">{r.nameAr}</span></SelectItem>)}
                            </SelectGroup>
                            <SelectGroup>
                              <SelectLabel className="text-amber-600 dark:text-amber-400">{isRTL ? "القراءات العشر" : "Ten Qira'at"}</SelectLabel>
                              {qiraatReciters.map(r => <SelectItem key={r.id} value={r.id}><span dir="rtl">{r.riwaya ?? r.nameAr}</span></SelectItem>)}
                            </SelectGroup>
                          </SelectContent>
                        </Select>
                        <p className="text-[10px] text-muted-foreground px-0.5">
                          {isRTL
                            ? `بعد انتهاء هذه السورة، ستُشغَّل التالية بصوت: ${continueReciter.nameAr}`
                            : `After this surah ends, the next will play with: ${continueReciter.nameEn}`}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Living */}
                  <div>
                    <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider px-2 mb-2 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
                      {isRTL ? "مشايخ أحياء" : "Living Reciters"} ({livingReciters.length})
                    </p>
                    <div className="space-y-1">
                      {livingReciters.map(r => (
                        <ReciterRow key={r.id} r={r} selected={selectedId === r.id} isRTL={isRTL} onSelect={handleSelectReciter} badgeVariant="outline" />
                      ))}
                    </div>
                  </div>

                  {/* Deceased */}
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-2 mb-2 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground inline-block" />
                      {isRTL ? "مشايخ رحلوا — رحمهم الله" : "Deceased Reciters"} ({deceasedReciters.length})
                    </p>
                    <div className="space-y-1">
                      {deceasedReciters.map(r => (
                        <ReciterRow key={r.id} r={r} selected={selectedId === r.id} isRTL={isRTL} onSelect={handleSelectReciter} badgeVariant="secondary" />
                      ))}
                    </div>
                  </div>

                  {/* Qiraat */}
                  <div>
                    <p className="text-xs font-semibold text-amber-600 dark:text-amber-400 uppercase tracking-wider px-2 mb-1 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500 inline-block" />
                      {isRTL ? "القراءات العشر" : "Ten Qira'at"} ({qiraatReciters.length})
                    </p>
                    <p className="text-[10px] text-muted-foreground px-2 mb-3">
                      {isRTL ? "القراءات المتواترة الثابتة عن الأئمة العشرة" : "Mutawatir recitation traditions of the Ten Imams"}
                    </p>
                    <div className="space-y-3">
                      {Object.entries(qiraatByImam).map(([imam, reciters]) => (
                        <div key={imam}>
                          <p className="text-[10px] font-bold text-amber-700 dark:text-amber-300 px-2 mb-1 flex items-center gap-1" dir="rtl">
                            📚 {imam}
                          </p>
                          <div className="space-y-1 pl-2">
                            {reciters.map(r => (
                              <button
                                key={r.id}
                                onClick={() => handleSelectReciter(r.id)}
                                className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-left transition-colors ${
                                  selectedId === r.id ? "bg-amber-500/10 border border-amber-500/30" : "hover:bg-muted"
                                }`}
                                data-testid={`reciter-${r.id}`}
                              >
                                <span className="text-base shrink-0">📖</span>
                                <div className="flex-1 min-w-0">
                                  <p className="text-xs font-medium truncate" dir="rtl">{r.riwaya ?? r.nameAr}</p>
                                  <p className="text-[10px] text-muted-foreground truncate">{r.riwayaEn}</p>
                                </div>
                                {selectedId === r.id && <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0" />}
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollArea>
            </SheetContent>
          </Sheet>

          {/* Auto-advance indicator */}
          {autoAdvance && onSurahEnd && (
            <div className="shrink-0 flex items-center gap-1 bg-primary/10 rounded-full px-2 py-0.5">
              <SkipForward className="w-3 h-3 text-primary" />
              <span className="text-[10px] text-primary font-medium hidden sm:inline">
                {isRTL ? "تلقائي" : "Auto"}
              </span>
            </div>
          )}

          {/* Right controls */}
          <div className="flex items-center gap-1 shrink-0">
            {/* Verse mode toggle */}
            {hasVerseMode && (
              <button
                onClick={handleVerseModeToggle}
                title={isRTL ? "تشغيل آية بآية" : "Verse-by-verse"}
                className={`w-7 h-7 flex items-center justify-center rounded transition-colors ${
                  verseMode ? "text-primary bg-primary/10" : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
                data-testid="button-verse-mode"
              >
                <BookText className="w-3.5 h-3.5" />
              </button>
            )}

            {/* Verse repeat (only in verse mode) */}
            {verseMode && hasVerseMode && (
              <button
                onClick={handleVerseRepeat}
                title={isRTL ? "تكرار الآية" : "Repeat verse"}
                className="text-xs font-bold text-primary bg-primary/10 hover:bg-primary/20 px-1.5 py-1 rounded transition-colors"
                data-testid="button-verse-repeat"
              >
                {verseRepeat === 0
                  ? <Repeat className="w-3.5 h-3.5" />
                  : verseRepeat === 1
                  ? <span className="text-[11px] font-mono">1×</span>
                  : <span className="text-[11px] font-mono">{verseRepeat}×</span>}
              </button>
            )}

            {/* Stop */}
            {(playing || currentTime > 0) && (
              <Button variant="ghost" size="icon" className="w-7 h-7" onClick={handleStop} data-testid="button-stop-audio">
                <Square className="w-3.5 h-3.5" />
              </Button>
            )}

            {/* Speed */}
            <button
              onClick={handleSpeed}
              className="text-xs text-muted-foreground hover:text-foreground px-1.5 py-1 rounded font-mono hover:bg-muted transition-colors"
              data-testid="button-speed"
            >
              {speed}×
            </button>

            {/* Expand */}
            <Button variant="ghost" size="icon" className="w-7 h-7" onClick={() => setExpanded(e => !e)}>
              {expanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
            </Button>
          </div>
        </div>

        {/* Progress bar */}
        {duration > 0 && (
          <div className="flex items-center gap-2 mt-1.5">
            <span className="text-xs text-muted-foreground w-8 text-right tabular-nums">{formatTime(currentTime)}</span>
            <Slider value={[currentTime]} max={duration} step={1} onValueChange={handleSeek} className="flex-1 h-1" data-testid="slider-progress" />
            <span className="text-xs text-muted-foreground w-8 tabular-nums">{formatTime(duration)}</span>
          </div>
        )}

        {/* Error */}
        {error && <p className="text-xs text-destructive mt-1 text-center">{error}</p>}

        {/* Verse mode hint */}
        {verseMode && !playing && !loading && !error && verseFiles.length === 0 && (
          <p className="text-xs text-primary mt-1 text-center flex items-center justify-center gap-1">
            <BookText className="w-3 h-3" />
            {isRTL ? "وضع الآية بآية — اضغط تشغيل" : "Verse-by-verse mode — press play"}
          </p>
        )}

        {/* Expanded controls */}
        {expanded && (
          <div className="flex items-center gap-2 mt-2 pt-2 border-t flex-wrap">
            <button onClick={handleMute} className="shrink-0">
              {muted || volume === 0
                ? <VolumeX className="w-4 h-4 text-muted-foreground" />
                : <Volume2 className="w-4 h-4 text-muted-foreground" />}
            </button>
            <Slider value={[muted ? 0 : volume]} max={1} step={0.05} onValueChange={handleVolume} className="w-24 h-1" data-testid="slider-volume" />
            <div className="flex-1" />
            {verseMode && verseFiles.length > 0 && (
              <div className="flex items-center gap-1 text-[10px] text-primary bg-primary/10 rounded-full px-2 py-0.5">
                <BookText className="w-3 h-3" />
                {isRTL
                  ? `آية ${currentVerseIdx + 1}/${verseFiles.length} • تكرار ${verseRepeat === 0 ? "∞" : verseRepeat + "×"}`
                  : `Verse ${currentVerseIdx + 1}/${verseFiles.length} • Repeat ${repeatLabel}`}
              </div>
            )}
            {autoAdvance && onSurahEnd && (
              <p className="text-[10px] text-primary flex items-center gap-1">
                <SkipForward className="w-3 h-3" />
                {isRTL ? continueReciter.nameAr : continueReciter.nameEn}
              </p>
            )}
            <p className="text-xs text-muted-foreground">{isRTL ? surahNameAr : surahNameEn}</p>
          </div>
        )}
      </div>
    </div>
  );
}
