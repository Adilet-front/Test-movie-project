import { create } from "zustand";

export type SortOption =
  | "popularity.desc"
  | "popularity.asc"
  | "vote_average.desc"
  | "vote_average.asc"
  | "primary_release_date.desc"
  | "primary_release_date.asc";

export interface MoviesFilterState {
  genreIds: number[];
  yearFrom: string;
  yearTo: string;
  minRating: number;
  sortBy: SortOption;

  setGenreIds: (genreIds: number[]) => void;
  toggleGenreId: (genreId: number) => void;
  setYearFrom: (yearFrom: string) => void;
  setYearTo: (yearTo: string) => void;
  setMinRating: (rating: number) => void;
  setSortBy: (sortBy: SortOption) => void;
  reset: () => void;
}

const DEFAULT_STATE: Pick<
  MoviesFilterState,
  "genreIds" | "yearFrom" | "yearTo" | "minRating" | "sortBy"
> = {
  genreIds: [],
  yearFrom: "",
  yearTo: "",
  minRating: 0,
  sortBy: "popularity.desc",
};

export const useMoviesFilterStore = create<MoviesFilterState>((set) => ({
  ...DEFAULT_STATE,
  setGenreIds: (genreIds) => set({ genreIds }),
  toggleGenreId: (genreId) =>
    set((state) => ({
      genreIds: state.genreIds.includes(genreId)
        ? state.genreIds.filter((id) => id !== genreId)
        : [...state.genreIds, genreId],
    })),
  setYearFrom: (yearFrom) => set({ yearFrom }),
  setYearTo: (yearTo) => set({ yearTo }),
  setMinRating: (minRating) => set({ minRating }),
  setSortBy: (sortBy) => set({ sortBy }),
  reset: () => set({ ...DEFAULT_STATE }),
}));


