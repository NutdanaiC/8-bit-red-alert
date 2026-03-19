import { useRef, useEffect } from 'react';
import { useAgentStore } from '../../store/agentStore';
import { getTileMap, MAP_SIZE } from '../../data/mapLayout';
import { FACTION_COLORS, TERRAIN_COLORS } from '../../utils/colors';
import './MiniMap.css';

const tiles = getTileMap();
const MINI_TILE = 6;

export function MiniMap() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const agents = useAgentStore((s) => s.agents);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = MAP_SIZE * MINI_TILE;
    canvas.height = MAP_SIZE * MINI_TILE;
    ctx.imageSmoothingEnabled = false;

    // Draw terrain
    for (let y = 0; y < MAP_SIZE; y++) {
      for (let x = 0; x < MAP_SIZE; x++) {
        ctx.fillStyle = TERRAIN_COLORS[tiles[y][x].terrain] || '#2d5a1e';
        ctx.fillRect(x * MINI_TILE, y * MINI_TILE, MINI_TILE, MINI_TILE);
      }
    }

    // Draw agents as blinking dots
    for (const agent of agents) {
      ctx.fillStyle = FACTION_COLORS[agent.faction].primary;
      ctx.fillRect(
        agent.position.x * MINI_TILE - 1,
        agent.position.y * MINI_TILE - 1,
        MINI_TILE + 2,
        MINI_TILE + 2
      );
      // Bright center
      ctx.fillStyle = FACTION_COLORS[agent.faction].light;
      ctx.fillRect(
        agent.position.x * MINI_TILE,
        agent.position.y * MINI_TILE,
        MINI_TILE,
        MINI_TILE
      );
    }
  }, [agents]);

  return (
    <div className="minimap-container">
      <div className="panel-header">RADAR</div>
      <canvas ref={canvasRef} className="minimap-canvas" />
    </div>
  );
}
