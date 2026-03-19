import { useRef, useEffect, useCallback, useState } from 'react';
import { renderMap } from './renderer';
import { type Camera, createCamera, panCamera } from './camera';
import { screenToGrid } from './isometric';
import { getTileMap } from '../data/mapLayout';
import { useAgentStore } from '../store/agentStore';
import { useGameStore } from '../store/gameStore';
import { INITIAL_BUILDINGS } from '../data/buildings';
import type { Building } from '../types/map';
import { playSelect } from '../utils/audio';

const tiles = getTileMap();

export function GameMap() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [camera, setCamera] = useState<Camera>(createCamera());
  const [isDragging, setIsDragging] = useState(false);
  const [lastMouse, setLastMouse] = useState({ x: 0, y: 0 });
  const frameRef = useRef(0);
  const animRef = useRef<number>(0);
  const buildingsRef = useRef<Building[]>([...INITIAL_BUILDINGS]);

  const agents = useAgentStore((s) => s.agents);
  const selectedAgentId = useGameStore((s) => s.selectedAgentId);
  const selectAgent = useGameStore((s) => s.selectAgent);
  const paused = useGameStore((s) => s.paused);

  const render = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    if (!paused) {
      frameRef.current++;
    }

    renderMap(
      ctx,
      rect.width,
      rect.height,
      tiles,
      buildingsRef.current,
      agents,
      camera,
      selectedAgentId,
      frameRef.current
    );

    animRef.current = requestAnimationFrame(render);
  }, [agents, camera, selectedAgentId, paused]);

  useEffect(() => {
    animRef.current = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animRef.current);
  }, [render]);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button === 2 || e.button === 1) {
      setIsDragging(true);
      setLastMouse({ x: e.clientX, y: e.clientY });
    } else if (e.button === 0) {
      // Click to select agent
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const clickX = e.clientX - rect.left - rect.width / 2 - camera.x;
      const clickY = e.clientY - rect.top - 50 - camera.y;
      const grid = screenToGrid(clickX / camera.zoom, clickY / camera.zoom);

      // Find agent near click
      let found = false;
      for (const agent of agents) {
        const dx = Math.abs(agent.position.x - grid.x);
        const dy = Math.abs(agent.position.y - grid.y);
        if (dx <= 1 && dy <= 1) {
          selectAgent(agent.id);
          playSelect();
          found = true;
          break;
        }
      }
      if (!found) {
        selectAgent(null);
      }
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      const dx = e.clientX - lastMouse.x;
      const dy = e.clientY - lastMouse.y;
      setCamera((c) => panCamera(c, dx, dy));
      setLastMouse({ x: e.clientX, y: e.clientY });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleWheel = (e: React.WheelEvent) => {
    const delta = e.deltaY > 0 ? -0.1 : 0.1;
    setCamera((c) => ({
      ...c,
      zoom: Math.max(0.5, Math.min(2, c.zoom + delta)),
    }));
  };

  return (
    <canvas
      ref={canvasRef}
      style={{
        width: '100%',
        height: '100%',
        display: 'block',
        cursor: isDragging ? 'grabbing' : 'crosshair',
        imageRendering: 'pixelated',
      }}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onWheel={handleWheel}
      onContextMenu={(e) => e.preventDefault()}
    />
  );
}
