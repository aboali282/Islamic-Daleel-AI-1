import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react";

export interface FavoriteItem {
  id: string;
  type: "quran" | "hadith" | "chat" | "adhkar";
  reference: string;
  textArabic?: string;
  textEnglish?: string;
  note?: string;
  createdAt: number;
}

interface FavoritesContextType {
  favorites: FavoriteItem[];
  addFavorite: (item: Omit<FavoriteItem, "id" | "createdAt">) => void;
  removeFavorite: (id: string) => void;
  updateNote: (id: string, note: string) => void;
  isFavorite: (type: string, reference: string) => boolean;
  getFavoriteId: (type: string, reference: string) => string | null;
}

const FavoritesContext = createContext<FavoritesContextType | null>(null);

const FAVORITES_KEY = "daleel-favorites";

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(FAVORITES_KEY);
      if (stored) {
        setFavorites(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Failed to load favorites:", e);
    }
  }, []);

  const saveFavorites = useCallback((items: FavoriteItem[]) => {
    setFavorites(items);
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(items));
    } catch (e) {
      console.error("Failed to save favorites:", e);
    }
  }, []);

  const addFavorite = useCallback((item: Omit<FavoriteItem, "id" | "createdAt">) => {
    const exists = favorites.some(f => f.type === item.type && f.reference === item.reference);
    if (exists) return;
    
    const newFavorite: FavoriteItem = {
      ...item,
      id: `${item.type}-${item.reference}-${Date.now()}`,
      createdAt: Date.now(),
    };
    saveFavorites([newFavorite, ...favorites]);
  }, [favorites, saveFavorites]);

  const removeFavorite = useCallback((id: string) => {
    saveFavorites(favorites.filter(f => f.id !== id));
  }, [favorites, saveFavorites]);

  const updateNote = useCallback((id: string, note: string) => {
    saveFavorites(favorites.map(f => f.id === id ? { ...f, note } : f));
  }, [favorites, saveFavorites]);

  const isFavorite = useCallback((type: string, reference: string) => {
    return favorites.some(f => f.type === type && f.reference === reference);
  }, [favorites]);

  const getFavoriteId = useCallback((type: string, reference: string) => {
    const fav = favorites.find(f => f.type === type && f.reference === reference);
    return fav ? fav.id : null;
  }, [favorites]);

  return (
    <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite, updateNote, isFavorite, getFavoriteId }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error("useFavorites must be used within a FavoritesProvider");
  }
  return context;
}
