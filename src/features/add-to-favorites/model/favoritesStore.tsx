import { create } from "zustand";
import type { Movie } from "@/entities/movies/api/moviesApi";

const STORAGE_KEY = "movies_favorites";

export interface FavoriteMovie extends Movie {}

interface FavoritesState {
  favorites: FavoriteMovie[];
  isFavorite: (id: number) => boolean;
  toggleFavorite: (movie: FavoriteMovie) => void;
}

const loadInitialState = (): FavoriteMovie[] => {
  if (typeof window === "undefined") return [];

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch {
    return [];
  }
};

const persistState = (favorites: FavoriteMovie[]) => {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  } catch {
    // ignore
  }
};

export const useFavoritesStore = create<FavoritesState>((set, get) => ({
  favorites: loadInitialState(),
  isFavorite: (id: number) => get().favorites.some((movie) => movie.id === id),
  toggleFavorite: (movie: FavoriteMovie) =>
    set((state) => {
      const exists = state.favorites.some((fav) => fav.id === movie.id);
      const favorites = exists
        ? state.favorites.filter((fav) => fav.id !== movie.id)
        : [...state.favorites, movie];

      persistState(favorites);
      return { favorites };
    }),
}));


