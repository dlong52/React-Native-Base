import { create } from "zustand";

import cachedKeys from "@/consts/cachedKeys";

type AllQueryKeys = keyof typeof cachedKeys;
type StoreState = Record<string, unknown>;

interface AppStore {
  state: StoreState;
  save: (key: AllQueryKeys, value: unknown) => void;
  reset: () => void;
}

const useStore = create<AppStore>()((set) => ({
  state: {},
  save: (key, value) => {
    return set((rootState) => ({
      state: {
        ...rootState.state,
        [key]: value,
      },
    }));
  },
  reset: () => set({ state: {} }),
}));

export const useSave = () => useStore((rootState) => rootState.save);
export const useGet = <T = unknown>(key: AllQueryKeys): T | undefined =>
  useStore((rootState) => rootState.state[key] as T | undefined);
export const useResetStore = () => useStore((rootState) => rootState.reset);

export default useStore;
