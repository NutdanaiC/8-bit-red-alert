import { create } from 'zustand';

export interface GameEvent {
  id: string;
  timestamp: number;
  message: string;
  agentId?: string;
  type: 'info' | 'build' | 'harvest' | 'attack' | 'upgrade' | 'scout' | 'repair';
}

interface EventStore {
  events: GameEvent[];
  addEvent: (event: GameEvent) => void;
  clearEvents: () => void;
}

export const useEventStore = create<EventStore>((set) => ({
  events: [],
  addEvent: (event) =>
    set((s) => ({
      events: [event, ...s.events].slice(0, 100),
    })),
  clearEvents: () => set({ events: [] }),
}));
