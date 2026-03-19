import { create } from 'zustand';
import type { Resources } from '../types/resources';

interface ResourceStore extends Resources {
  addCredits: (amount: number) => void;
  addGems: (amount: number) => void;
  addEnergy: (amount: number) => void;
  spendCredits: (amount: number) => boolean;
}

export const useResourceStore = create<ResourceStore>((set, get) => ({
  credits: 5000,
  gems: 10,
  energy: 100,
  maxEnergy: 200,

  addCredits: (amount) => set((s) => ({ credits: s.credits + amount })),
  addGems: (amount) => set((s) => ({ gems: s.gems + amount })),
  addEnergy: (amount) => set((s) => ({ energy: Math.min(s.energy + amount, s.maxEnergy) })),
  spendCredits: (amount) => {
    const { credits } = get();
    if (credits >= amount) {
      set({ credits: credits - amount });
      return true;
    }
    return false;
  },
}));
