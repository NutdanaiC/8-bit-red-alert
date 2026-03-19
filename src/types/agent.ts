export type AgentFaction = 'allies' | 'soviets' | 'yuri';

export type AgentState = 'idle' | 'moving' | 'building' | 'harvesting' | 'attacking' | 'upgrading';

export type Rank = 'recruit' | 'corporal' | 'sergeant' | 'lieutenant' | 'captain' | 'commander';

export const RANK_ORDER: Rank[] = ['recruit', 'corporal', 'sergeant', 'lieutenant', 'captain', 'commander'];

export interface Position {
  x: number;
  y: number;
}

export interface Agent {
  id: string;
  name: string;
  faction: AgentFaction;
  state: AgentState;
  rank: Rank;
  experience: number;
  position: Position;
  targetPosition?: Position;
  currentTaskId?: string;
  health: number;
  maxHealth: number;
  animFrame: number;
  animTimer: number;
  moveProgress: number;
}
