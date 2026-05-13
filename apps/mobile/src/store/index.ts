import { create } from 'zustand';
import type { Locale } from '@smi/types';

interface AppStore {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  favorites: number[];
  toggleFavorite: (articleId: number) => void;
  isFavorite: (articleId: number) => boolean;
}

export const useAppStore = create<AppStore>((set, get) => ({
  locale: 'fr',
  setLocale: (locale) => set({ locale }),

  favorites: [],
  toggleFavorite: (articleId) => {
    const { favorites } = get();
    set({
      favorites: favorites.includes(articleId)
        ? favorites.filter(id => id !== articleId)
        : [...favorites, articleId],
    });
  },
  isFavorite: (articleId) => get().favorites.includes(articleId),
}));
