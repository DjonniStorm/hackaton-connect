import { create } from "zustand";
import { devtools } from "zustand/middleware";
import type { GameResponseDto } from "./types";

interface GameStore {
  games: GameResponseDto[];
  addRange: (gms: GameResponseDto[]) => void;
}

const useGameStore = create<GameStore>()(
  devtools((set, get) => ({
    games: [],
    addRange: (gms) => {
      const prev = get().games;
      set({ games: prev.concat(gms) });
    },
  }))
);

const addRange = useGameStore.getState().addRange;
