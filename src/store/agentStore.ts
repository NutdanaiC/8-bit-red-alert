import { create } from 'zustand';
import { type Agent, type AgentState, type Position, type Rank, RANK_ORDER } from '../types/agent';
import { INITIAL_AGENTS } from '../data/agents';

interface AgentStore {
  agents: Agent[];
  getAgent: (id: string) => Agent | undefined;
  updateAgent: (id: string, updates: Partial<Agent>) => void;
  setAgentState: (id: string, state: AgentState) => void;
  setAgentPosition: (id: string, position: Position) => void;
  setAgentTarget: (id: string, target: Position | undefined) => void;
  addExperience: (id: string, amount: number) => void;
  promoteAgent: (id: string) => void;
}

export const useAgentStore = create<AgentStore>((set, get) => ({
  agents: [...INITIAL_AGENTS],

  getAgent: (id) => get().agents.find((a) => a.id === id),

  updateAgent: (id, updates) =>
    set((s) => ({
      agents: s.agents.map((a) => (a.id === id ? { ...a, ...updates } : a)),
    })),

  setAgentState: (id, state) =>
    set((s) => ({
      agents: s.agents.map((a) => (a.id === id ? { ...a, state, animFrame: 0, animTimer: 0 } : a)),
    })),

  setAgentPosition: (id, position) =>
    set((s) => ({
      agents: s.agents.map((a) => (a.id === id ? { ...a, position } : a)),
    })),

  setAgentTarget: (id, target) =>
    set((s) => ({
      agents: s.agents.map((a) => (a.id === id ? { ...a, targetPosition: target } : a)),
    })),

  addExperience: (id, amount) =>
    set((s) => ({
      agents: s.agents.map((a) => (a.id === id ? { ...a, experience: a.experience + amount } : a)),
    })),

  promoteAgent: (id) =>
    set((s) => ({
      agents: s.agents.map((a) => {
        if (a.id !== id) return a;
        const currentIdx = RANK_ORDER.indexOf(a.rank);
        if (currentIdx < RANK_ORDER.length - 1) {
          return { ...a, rank: RANK_ORDER[currentIdx + 1] as Rank };
        }
        return a;
      }),
    })),
}));
