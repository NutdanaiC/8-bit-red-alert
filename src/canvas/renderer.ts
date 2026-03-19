import type { Agent } from '../types/agent';
import type { Tile, Building } from '../types/map';
import type { Camera } from './camera';
import { gridToScreen, TILE_WIDTH, TILE_HEIGHT } from './isometric';
import { drawTerrainTile, drawAgentSprite, drawBuilding } from './sprites';

export function renderMap(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  tiles: Tile[][],
  buildings: Building[],
  agents: Agent[],
  camera: Camera,
  selectedAgentId: string | null,
  frame: number
) {
  ctx.imageSmoothingEnabled = false;

  // Clear
  ctx.fillStyle = '#0a0a1a';
  ctx.fillRect(0, 0, width, height);

  ctx.save();
  ctx.translate(width / 2 + camera.x, 50 + camera.y);
  ctx.scale(camera.zoom, camera.zoom);

  const mapSize = tiles.length;

  // Draw terrain tiles
  for (let y = 0; y < mapSize; y++) {
    for (let x = 0; x < mapSize; x++) {
      const screen = gridToScreen(x, y);
      drawTerrainTile(ctx, tiles[y][x].terrain, screen.x, screen.y, TILE_WIDTH, TILE_HEIGHT, frame);
    }
  }

  // Collect drawables and sort by Y for depth
  const drawables: Array<{ y: number; draw: () => void }> = [];

  // Buildings
  for (const building of buildings) {
    const screen = gridToScreen(building.position.x, building.position.y);
    const bY = screen.y + TILE_HEIGHT / 2;
    drawables.push({
      y: bY,
      draw: () => {
        drawBuilding(
          ctx,
          building.type,
          building.faction,
          screen.x,
          bY,
          building.built,
          building.constructionProgress,
          frame
        );
      },
    });
  }

  // Agents
  for (const agent of agents) {
    let drawX: number, drawY: number;

    if (agent.targetPosition && agent.state === 'moving') {
      const fromScreen = gridToScreen(agent.position.x, agent.position.y);
      const toScreen = gridToScreen(agent.targetPosition.x, agent.targetPosition.y);
      const t = agent.moveProgress;
      drawX = fromScreen.x + (toScreen.x - fromScreen.x) * t;
      drawY = fromScreen.y + (toScreen.y - fromScreen.y) * t;
    } else {
      const screen = gridToScreen(agent.position.x, agent.position.y);
      drawX = screen.x;
      drawY = screen.y;
    }

    const agentDrawY = drawY + TILE_HEIGHT / 2;
    const isSelected = agent.id === selectedAgentId;

    drawables.push({
      y: agentDrawY,
      draw: () => {
        drawAgentSprite(ctx, agent.faction, agent.state, agent.animFrame, drawX, agentDrawY, isSelected);
      },
    });
  }

  // Sort by Y (depth) and draw
  drawables.sort((a, b) => a.y - b.y);
  for (const d of drawables) {
    d.draw();
  }

  // Grid overlay (very subtle)
  ctx.strokeStyle = 'rgba(255,255,255,0.03)';
  ctx.lineWidth = 0.5;
  for (let y = 0; y < mapSize; y++) {
    for (let x = 0; x < mapSize; x++) {
      const screen = gridToScreen(x, y);
      ctx.beginPath();
      ctx.moveTo(screen.x, screen.y);
      ctx.lineTo(screen.x + TILE_WIDTH / 2, screen.y + TILE_HEIGHT / 2);
      ctx.lineTo(screen.x, screen.y + TILE_HEIGHT);
      ctx.lineTo(screen.x - TILE_WIDTH / 2, screen.y + TILE_HEIGHT / 2);
      ctx.closePath();
      ctx.stroke();
    }
  }

  ctx.restore();
}
