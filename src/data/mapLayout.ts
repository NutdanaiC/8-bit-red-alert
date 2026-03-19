import type { Tile, TerrainType } from '../types/map';

export const MAP_SIZE = 20;

function createTerrain(): TerrainType[][] {
  const map: TerrainType[][] = [];
  for (let y = 0; y < MAP_SIZE; y++) {
    map[y] = [];
    for (let x = 0; x < MAP_SIZE; x++) {
      map[y][x] = 'grass';
    }
  }

  // Ore fields
  const orePositions = [
    [7, 6], [8, 6], [7, 7], [8, 7],
    [12, 10], [13, 10], [12, 11], [13, 11],
    [3, 12], [4, 12], [3, 13],
  ];
  for (const [x, y] of orePositions) {
    if (y < MAP_SIZE && x < MAP_SIZE) map[y][x] = 'ore';
  }

  // Gem fields
  const gemPositions = [
    [15, 3], [16, 3], [15, 4],
    [2, 8], [3, 8],
    [17, 14], [18, 14], [17, 15],
  ];
  for (const [x, y] of gemPositions) {
    if (y < MAP_SIZE && x < MAP_SIZE) map[y][x] = 'gems';
  }

  // Water
  const waterPositions = [
    [9, 9], [10, 9], [11, 9],
    [9, 10], [10, 10], [11, 10],
    [10, 11],
  ];
  for (const [x, y] of waterPositions) {
    if (y < MAP_SIZE && x < MAP_SIZE) map[y][x] = 'water';
  }

  // Rocks
  const rockPositions = [
    [0, 0], [1, 0], [0, 1],
    [18, 0], [19, 0], [19, 1],
    [0, 18], [0, 19], [1, 19],
    [18, 19], [19, 18], [19, 19],
  ];
  for (const [x, y] of rockPositions) {
    if (y < MAP_SIZE && x < MAP_SIZE) map[y][x] = 'rock';
  }

  // Sand patches
  const sandPositions = [
    [5, 10], [6, 10], [5, 11],
    [14, 5], [15, 5],
  ];
  for (const [x, y] of sandPositions) {
    if (y < MAP_SIZE && x < MAP_SIZE) map[y][x] = 'sand';
  }

  return map;
}

const terrainData = createTerrain();

export function getTileMap(): Tile[][] {
  const tiles: Tile[][] = [];
  for (let y = 0; y < MAP_SIZE; y++) {
    tiles[y] = [];
    for (let x = 0; x < MAP_SIZE; x++) {
      const terrain = terrainData[y][x];
      tiles[y][x] = {
        terrain,
        walkable: terrain !== 'water' && terrain !== 'rock',
      };
    }
  }
  return tiles;
}
