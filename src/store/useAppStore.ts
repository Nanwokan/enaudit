import { create } from 'zustand';

interface AppState {
  scroll: { y: number };
  preloaderDone: boolean;
  setScroll: (scroll: { y: number }) => void;
  setPreloaderDone: (done: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  scroll: { y: 0 },
  preloaderDone: false,
  setScroll: (scroll) => set({ scroll }),
  setPreloaderDone: (preloaderDone) => set({ preloaderDone }),
}));
