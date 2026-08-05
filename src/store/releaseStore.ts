// store/releaseStore.ts

import { create } from "zustand";

interface ReleaseStore {
  releaseId: string | null;
  setReleaseId: (releaseId: string) => void;
}

export const useReleaseStore = create<ReleaseStore>((set) => ({
  releaseId: null,
  setReleaseId: (releaseId) => set({ releaseId }),
}));