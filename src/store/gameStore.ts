import { create } from 'zustand';

interface GameState {
  tick: number;
  speed: number;
  paused: boolean;
  selectedAgentId: string | null;
  booted: boolean;
  setSpeed: (speed: number) => void;
  togglePause: () => void;
  selectAgent: (id: string | null) => void;
  incrementTick: () => void;
  setBoot: (booted: boolean) => void;
}

export const useGameStore = create<GameState>((set) => ({
  tick: 0,
  speed: 1,
  paused: false,
  selectedAgentId: null,
  booted: false,
  setSpeed: (speed) => set({ speed }),
  togglePause: () => set((s) => ({ paused: !s.paused })),
  selectAgent: (id) => set({ selectedAgentId: id }),
  incrementTick: () => set((s) => ({ tick: s.tick + 1 })),
  setBoot: (booted) => set({ booted }),
}));
