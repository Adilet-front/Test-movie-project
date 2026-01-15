import { create } from "zustand";

interface DonateSiteState {
  presetAmount: number | null;
  customAmount: string;
  anonymous: boolean;
  setPresetAmount: (amount: number) => void;
  setCustomAmount: (value: string) => void;
  toggleAnonymous: () => void;
  reset: () => void;
}

export const useDonateSiteStore = create<DonateSiteState>((set) => ({
  presetAmount: 300,
  customAmount: "",
  anonymous: false,
  setPresetAmount: (amount) =>
    set({ presetAmount: amount, customAmount: "" }),
  setCustomAmount: (value) =>
    set({ customAmount: value, presetAmount: null }),
  toggleAnonymous: () => set((state) => ({ anonymous: !state.anonymous })),
  reset: () => set({ presetAmount: 300, customAmount: "", anonymous: false }),
}));
