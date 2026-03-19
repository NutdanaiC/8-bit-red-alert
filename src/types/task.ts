export type TaskType = 'build' | 'harvest' | 'attack' | 'upgrade' | 'scout' | 'repair';

export type TaskStatus = 'queued' | 'active' | 'complete' | 'failed';

export interface Task {
  id: string;
  type: TaskType;
  agentId: string;
  label: string;
  aiDescription: string;
  progress: number;
  status: TaskStatus;
  duration: number;
  startedAt?: number;
  targetTile?: { x: number; y: number };
  resourceYield?: { type: 'credits' | 'gems' | 'energy'; amount: number };
}
