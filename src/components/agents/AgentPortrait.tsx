import { useRef, useEffect } from 'react';
import type { AgentFaction } from '../../types/agent';
import { FACTION_COLORS } from '../../utils/colors';

interface AgentPortraitProps {
  faction: AgentFaction;
  size: number;
}

export function AgentPortrait({ faction, size }: AgentPortraitProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const colors = FACTION_COLORS[faction];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = size;
    canvas.height = size;
    ctx.imageSmoothingEnabled = false;

    // Background
    ctx.fillStyle = '#111';
    ctx.fillRect(0, 0, size, size);

    // Border
    ctx.strokeStyle = colors.primary;
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, size - 2, size - 2);

    const s = size / 48; // scale factor

    // Draw pixel portrait based on faction
    ctx.save();
    ctx.translate(size / 2, size / 2 + 4 * s);

    // Body
    ctx.fillStyle = colors.primary;
    ctx.fillRect(-8 * s, -4 * s, 16 * s, 16 * s);

    // Head
    ctx.fillStyle = '#ddb892';
    ctx.fillRect(-6 * s, -16 * s, 12 * s, 12 * s);

    if (faction === 'allies') {
      // Tanya - blonde hair
      ctx.fillStyle = '#f0d060';
      ctx.fillRect(-6 * s, -20 * s, 12 * s, 6 * s);
      // Eyes
      ctx.fillStyle = '#336';
      ctx.fillRect(-4 * s, -12 * s, 3 * s, 2 * s);
      ctx.fillRect(1 * s, -12 * s, 3 * s, 2 * s);
    } else if (faction === 'soviets') {
      // Boris - dark hair, cap
      ctx.fillStyle = '#3a2a1a';
      ctx.fillRect(-6 * s, -20 * s, 12 * s, 6 * s);
      ctx.fillStyle = colors.primary;
      ctx.fillRect(-7 * s, -18 * s, 14 * s, 4 * s);
      // Eyes
      ctx.fillStyle = '#333';
      ctx.fillRect(-4 * s, -12 * s, 3 * s, 2 * s);
      ctx.fillRect(1 * s, -12 * s, 3 * s, 2 * s);
    } else {
      // Yuri - bald, psychic glow
      ctx.fillStyle = `rgba(153, 51, 204, 0.3)`;
      ctx.beginPath();
      ctx.arc(0, -10 * s, 14 * s, 0, Math.PI * 2);
      ctx.fill();
      // Eyes (glowing)
      ctx.fillStyle = '#ff0';
      ctx.fillRect(-4 * s, -12 * s, 3 * s, 2 * s);
      ctx.fillRect(1 * s, -12 * s, 3 * s, 2 * s);
    }

    // Faction emblem on chest
    ctx.fillStyle = colors.light;
    ctx.fillRect(-3 * s, 0, 6 * s, 6 * s);

    ctx.restore();
  }, [faction, size, colors]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        width: size,
        height: size,
        imageRendering: 'pixelated',
      }}
    />
  );
}
