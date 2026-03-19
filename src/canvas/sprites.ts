import type { AgentFaction, AgentState } from '../types/agent';
import { FACTION_COLORS } from '../utils/colors';
import type { TerrainType } from '../types/map';
import { TERRAIN_COLORS } from '../utils/colors';

// Programmatic sprite generation - no image files needed

export function drawAgentSprite(
  ctx: CanvasRenderingContext2D,
  faction: AgentFaction,
  state: AgentState,
  frame: number,
  x: number,
  y: number,
  selected: boolean
) {
  const colors = FACTION_COLORS[faction];
  const bobY = state === 'idle' ? Math.sin(frame * 0.5) * 2 : 0;
  const walkBob = state === 'moving' ? Math.sin(frame * 1.2) * 3 : 0;

  ctx.save();
  ctx.translate(x, y + bobY + walkBob);

  // Shadow
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath();
  ctx.ellipse(0, 4, 10, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Selection ring
  if (selected) {
    ctx.strokeStyle = '#00ff41';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, 4, 14, 7, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Body
  ctx.fillStyle = colors.primary;
  ctx.fillRect(-6, -16, 12, 14);

  // Head
  if (faction === 'yuri') {
    // Bald head
    ctx.fillStyle = '#ddb892';
    ctx.fillRect(-5, -24, 10, 8);
    // Psychic glow
    if (state === 'attacking' || state === 'harvesting') {
      ctx.fillStyle = `rgba(153, 51, 204, ${0.3 + Math.sin(frame * 0.8) * 0.2})`;
      ctx.beginPath();
      ctx.arc(0, -20, 12, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (faction === 'allies') {
    // Tanya - blonde hair
    ctx.fillStyle = '#ddb892';
    ctx.fillRect(-5, -24, 10, 8);
    ctx.fillStyle = '#f0d060';
    ctx.fillRect(-5, -26, 10, 4);
    // Gun (on right side)
    if (state === 'attacking') {
      ctx.fillStyle = '#666';
      ctx.fillRect(6, -18, 8, 3);
      // Muzzle flash
      if (frame % 4 < 2) {
        ctx.fillStyle = '#ff0';
        ctx.fillRect(14, -19, 4, 5);
      }
    }
  } else {
    // Boris - dark hair, bigger
    ctx.fillStyle = '#ddb892';
    ctx.fillRect(-5, -24, 10, 8);
    ctx.fillStyle = '#3a2a1a';
    ctx.fillRect(-5, -26, 10, 4);
    // RPG
    if (state === 'attacking') {
      ctx.fillStyle = '#555';
      ctx.fillRect(6, -20, 10, 4);
      if (frame % 6 < 2) {
        ctx.fillStyle = '#f80';
        ctx.fillRect(16, -22, 6, 8);
      }
    }
  }

  // Legs (animate during movement)
  ctx.fillStyle = colors.dark;
  if (state === 'moving') {
    const legOffset = Math.sin(frame * 1.5) * 4;
    ctx.fillRect(-5, -2, 4, 6 + legOffset);
    ctx.fillRect(1, -2, 4, 6 - legOffset);
  } else {
    ctx.fillRect(-5, -2, 4, 6);
    ctx.fillRect(1, -2, 4, 6);
  }

  // State indicators
  if (state === 'building') {
    // Hammer animation
    const hammerAngle = Math.sin(frame * 2) * 0.5;
    ctx.save();
    ctx.translate(8, -14);
    ctx.rotate(hammerAngle);
    ctx.fillStyle = '#8b6914';
    ctx.fillRect(0, -8, 3, 8);
    ctx.fillStyle = '#888';
    ctx.fillRect(-2, -10, 7, 4);
    ctx.restore();
  } else if (state === 'harvesting') {
    // Sparkle effect
    const sparkleAlpha = Math.abs(Math.sin(frame * 0.6));
    ctx.fillStyle = `rgba(0, 204, 255, ${sparkleAlpha})`;
    for (let i = 0; i < 3; i++) {
      const sx = Math.cos(frame * 0.3 + i * 2.1) * 15;
      const sy = Math.sin(frame * 0.4 + i * 1.7) * 10 - 10;
      ctx.fillRect(sx - 1, sy - 1, 3, 3);
    }
  } else if (state === 'upgrading') {
    // Upward arrows
    ctx.fillStyle = '#ffd700';
    const arrowY = -28 - (frame % 20);
    ctx.beginPath();
    ctx.moveTo(0, arrowY);
    ctx.lineTo(-4, arrowY + 5);
    ctx.lineTo(4, arrowY + 5);
    ctx.fill();
  }

  // Faction emblem (small dot on chest)
  ctx.fillStyle = colors.light;
  ctx.fillRect(-2, -12, 4, 4);

  ctx.restore();
}

export function drawTerrainTile(
  ctx: CanvasRenderingContext2D,
  terrain: TerrainType,
  x: number,
  y: number,
  tileW: number,
  tileH: number,
  frame: number
) {
  const baseColor = TERRAIN_COLORS[terrain] || TERRAIN_COLORS.grass;

  ctx.save();
  ctx.translate(x, y);

  // Diamond shape for isometric tile
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(tileW / 2, tileH / 2);
  ctx.lineTo(0, tileH);
  ctx.lineTo(-tileW / 2, tileH / 2);
  ctx.closePath();

  ctx.fillStyle = baseColor;
  ctx.fill();

  // Tile border
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.lineWidth = 0.5;
  ctx.stroke();

  // Terrain details
  if (terrain === 'ore') {
    // Ore chunks
    ctx.fillStyle = '#a88020';
    ctx.fillRect(-4, tileH / 2 - 2, 3, 3);
    ctx.fillRect(2, tileH / 2 + 1, 4, 3);
    ctx.fillRect(-1, tileH / 2 - 4, 3, 2);
  } else if (terrain === 'gems') {
    // Sparkling gems
    const sparkle = Math.sin(frame * 0.05 + x * 0.1) * 0.5 + 0.5;
    ctx.fillStyle = `rgba(0, 200, 255, ${sparkle})`;
    ctx.fillRect(-3, tileH / 2 - 2, 4, 4);
    ctx.fillRect(1, tileH / 2 + 1, 3, 3);
    ctx.fillStyle = `rgba(255, 255, 255, ${sparkle * 0.5})`;
    ctx.fillRect(-2, tileH / 2 - 1, 2, 2);
  } else if (terrain === 'water') {
    // Animated water lines
    ctx.strokeStyle = `rgba(100, 180, 255, ${0.3 + Math.sin(frame * 0.03 + x * 0.2) * 0.2})`;
    ctx.lineWidth = 1;
    const waveOffset = Math.sin(frame * 0.04) * 3;
    ctx.beginPath();
    ctx.moveTo(-8 + waveOffset, tileH / 2 - 2);
    ctx.lineTo(8 + waveOffset, tileH / 2 - 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-6 - waveOffset, tileH / 2 + 2);
    ctx.lineTo(6 - waveOffset, tileH / 2 + 2);
    ctx.stroke();
  } else if (terrain === 'rock') {
    ctx.fillStyle = '#5a5a5a';
    ctx.fillRect(-5, tileH / 2 - 3, 6, 5);
    ctx.fillRect(1, tileH / 2 - 1, 4, 4);
  }

  ctx.restore();
}

export function drawBuilding(
  ctx: CanvasRenderingContext2D,
  type: string,
  faction: string,
  x: number,
  y: number,
  built: boolean,
  constructionProgress: number,
  frame: number
) {
  const factionKey = faction as AgentFaction;
  const colors = FACTION_COLORS[factionKey] || FACTION_COLORS.allies;

  ctx.save();
  ctx.translate(x, y);

  const baseW = 40;
  const baseH = built ? 30 : Math.floor(30 * (constructionProgress / 100));

  // Building base
  ctx.fillStyle = '#444';
  ctx.fillRect(-baseW / 2, -baseH, baseW, baseH);

  // Faction-colored roof
  ctx.fillStyle = colors.primary;
  ctx.fillRect(-baseW / 2, -baseH, baseW, 6);

  // Windows
  ctx.fillStyle = built ? '#ffff88' : '#333';
  const windowRows = Math.floor(baseH / 10);
  for (let wy = 0; wy < windowRows; wy++) {
    ctx.fillRect(-baseW / 2 + 4, -baseH + 8 + wy * 10, 4, 4);
    ctx.fillRect(baseW / 2 - 8, -baseH + 8 + wy * 10, 4, 4);
  }

  // Type-specific details
  if (type === 'construction_yard') {
    // Crane
    ctx.fillStyle = '#888';
    ctx.fillRect(-2, -baseH - 15, 4, 15);
    ctx.fillRect(-2, -baseH - 15, 15, 3);
    if (frame % 40 < 20) {
      ctx.fillStyle = '#ff0';
      ctx.fillRect(11, -baseH - 12, 4, 4);
    }
  } else if (type === 'refinery') {
    // Ore silo
    ctx.fillStyle = '#8b6914';
    ctx.fillRect(-8, -baseH - 8, 16, 8);
  } else if (type === 'barracks') {
    // Flag
    ctx.fillStyle = colors.primary;
    ctx.fillRect(baseW / 2 - 2, -baseH - 12, 2, 12);
    ctx.fillRect(baseW / 2, -baseH - 12, 8, 5);
  } else if (type === 'war_factory') {
    // Large doors
    ctx.fillStyle = '#333';
    ctx.fillRect(-12, -10, 24, 10);
  } else if (type === 'power_plant') {
    // Lightning bolt indicator
    ctx.fillStyle = '#33ff33';
    if (frame % 30 < 15) {
      ctx.fillRect(-2, -baseH - 8, 4, 8);
    }
  }

  // Construction scaffolding
  if (!built) {
    ctx.strokeStyle = '#8b6914';
    ctx.lineWidth = 1;
    ctx.setLineDash([2, 2]);
    ctx.strokeRect(-baseW / 2 - 2, -30, baseW + 4, 30);
    ctx.setLineDash([]);

    // Progress text
    ctx.fillStyle = '#fff';
    ctx.font = '8px "Press Start 2P"';
    ctx.textAlign = 'center';
    ctx.fillText(`${Math.floor(constructionProgress)}%`, 0, -baseH - 5);
  }

  // Faction emblem
  ctx.fillStyle = colors.light;
  ctx.fillRect(-3, -baseH / 2 - 3, 6, 6);

  ctx.restore();
}
