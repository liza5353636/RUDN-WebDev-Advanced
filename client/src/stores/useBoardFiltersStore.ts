import { create } from "zustand";

type BoardFilters = {
  hideDone: boolean;
  setHideDone: (value: boolean) => void;
};

export const useBoardFiltersStore = create<BoardFilters>((set) => ({
  hideDone: false,
  setHideDone: (hideDone) => set({ hideDone }),
}));
