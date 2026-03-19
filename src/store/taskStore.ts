import { create } from 'zustand';
import type { Task } from '../types/task';

interface TaskStore {
  tasks: Task[];
  addTask: (task: Task) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  removeTask: (id: string) => void;
  getAgentTasks: (agentId: string) => Task[];
  getActiveTasks: () => Task[];
  getCompletedTasks: () => Task[];
}

export const useTaskStore = create<TaskStore>((set, get) => ({
  tasks: [],

  addTask: (task) => set((s) => ({ tasks: [...s.tasks, task] })),

  updateTask: (id, updates) =>
    set((s) => ({
      tasks: s.tasks.map((t) => (t.id === id ? { ...t, ...updates } : t)),
    })),

  removeTask: (id) => set((s) => ({ tasks: s.tasks.filter((t) => t.id !== id) })),

  getAgentTasks: (agentId) => get().tasks.filter((t) => t.agentId === agentId),

  getActiveTasks: () => get().tasks.filter((t) => t.status === 'active'),

  getCompletedTasks: () => get().tasks.filter((t) => t.status === 'complete'),
}));
