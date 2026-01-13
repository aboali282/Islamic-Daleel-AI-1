import { useState, useEffect, useCallback } from "react";
import type { Verse, Surah } from "@shared/schema";

const DB_NAME = "daleel-quran-cache";
const DB_VERSION = 1;
const VERSES_STORE = "verses";
const SURAHS_STORE = "surahs";

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    
    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);
    
    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      
      if (!db.objectStoreNames.contains(VERSES_STORE)) {
        const versesStore = db.createObjectStore(VERSES_STORE, { keyPath: "id" });
        versesStore.createIndex("surahNumber", "surahNumber", { unique: false });
      }
      
      if (!db.objectStoreNames.contains(SURAHS_STORE)) {
        db.createObjectStore(SURAHS_STORE, { keyPath: "number" });
      }
    };
  });
}

async function getCachedSurahs(): Promise<Surah[] | null> {
  try {
    const db = await openDatabase();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction([SURAHS_STORE], "readonly");
      const store = transaction.objectStore(SURAHS_STORE);
      const request = store.getAll();
      
      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        const result = request.result;
        resolve(result.length > 0 ? result : null);
      };
    });
  } catch {
    return null;
  }
}

async function cacheSurahs(surahs: Surah[]): Promise<void> {
  try {
    const db = await openDatabase();
    const transaction = db.transaction([SURAHS_STORE], "readwrite");
    const store = transaction.objectStore(SURAHS_STORE);
    
    for (const surah of surahs) {
      store.put(surah);
    }
    
    await new Promise<void>((resolve, reject) => {
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(transaction.error);
    });
  } catch (error) {
    console.error("Failed to cache surahs:", error);
  }
}

async function getCachedVerses(surahNumber: number): Promise<Verse[] | null> {
  try {
    const db = await openDatabase();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction([VERSES_STORE], "readonly");
      const store = transaction.objectStore(VERSES_STORE);
      const index = store.index("surahNumber");
      const request = index.getAll(surahNumber);
      
      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        const result = request.result;
        resolve(result.length > 0 ? result : null);
      };
    });
  } catch {
    return null;
  }
}

async function cacheVerses(surahNumber: number, verses: Verse[]): Promise<void> {
  try {
    const db = await openDatabase();
    const transaction = db.transaction([VERSES_STORE], "readwrite");
    const store = transaction.objectStore(VERSES_STORE);
    
    for (const verse of verses) {
      store.put({ ...verse, id: `${surahNumber}:${verse.numberInSurah}`, surahNumber });
    }
    
    await new Promise<void>((resolve, reject) => {
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(transaction.error);
    });
  } catch (error) {
    console.error("Failed to cache verses:", error);
  }
}

export function useOfflineQuran() {
  const [isOfflineReady, setIsOfflineReady] = useState(false);
  const [isCaching, setIsCaching] = useState(false);

  useEffect(() => {
    const checkOfflineStatus = async () => {
      try {
        const surahs = await getCachedSurahs();
        setIsOfflineReady(surahs !== null && surahs.length === 114);
      } catch {
        setIsOfflineReady(false);
      }
    };
    checkOfflineStatus();
  }, []);

  const getSurahs = useCallback(async (): Promise<Surah[] | null> => {
    const cached = await getCachedSurahs();
    if (cached && cached.length === 114) {
      return cached;
    }
    
    try {
      const response = await fetch("/api/quran/surahs");
      const surahs = await response.json();
      await cacheSurahs(surahs);
      setIsOfflineReady(true);
      return surahs;
    } catch {
      return cached;
    }
  }, []);

  const getVerses = useCallback(async (surahNumber: number): Promise<Verse[] | null> => {
    const cached = await getCachedVerses(surahNumber);
    if (cached && cached.length > 0) {
      return cached;
    }
    
    try {
      const response = await fetch(`/api/quran/surah/${surahNumber}`);
      const data = await response.json();
      if (data.verses) {
        await cacheVerses(surahNumber, data.verses);
        return data.verses;
      }
      return null;
    } catch {
      return cached;
    }
  }, []);

  const cacheAllSurahs = useCallback(async () => {
    setIsCaching(true);
    try {
      const surahs = await getSurahs();
      if (surahs) {
        for (let i = 1; i <= 114; i++) {
          await getVerses(i);
          await new Promise(resolve => setTimeout(resolve, 100));
        }
        setIsOfflineReady(true);
      }
    } finally {
      setIsCaching(false);
    }
  }, [getSurahs, getVerses]);

  return {
    isOfflineReady,
    isCaching,
    getSurahs,
    getVerses,
    cacheAllSurahs,
  };
}
