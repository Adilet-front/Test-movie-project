import { create } from "zustand";
import { Theme, DEFAULT_THEME } from "@/shared/config/theme";

interface UserState {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

export const useUserStore = create<UserState>((set) => ({
  theme: DEFAULT_THEME,
  setTheme: (theme) => set({ theme }),
  toggleTheme: () =>
    set((state) => ({
      theme: state.theme === "dark" ? "light" : "dark",
    })),
}));
