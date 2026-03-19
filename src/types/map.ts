export type TerrainType = 'grass' | 'ore' | 'gems' | 'water' | 'rock' | 'sand';

export interface Tile {
  terrain: TerrainType;
  buildingId?: string;
  walkable: boolean;
}

export type BuildingFaction = 'allies' | 'soviets' | 'yuri' | 'neutral';

export interface Building {
  id: string;
  type: string;
  name: string;
  faction: BuildingFaction;
  position: { x: number; y: number };
  health: number;
  maxHealth: number;
  constructionProgress: number;
  built: boolean;
}
