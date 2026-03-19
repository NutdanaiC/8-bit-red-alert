import { useResourceStore } from '../../store/resourceStore';
import { useGameStore } from '../../store/gameStore';
import { toggleMute, isMuted } from '../../utils/audio';
import { useState } from 'react';
import './TopBar.css';

export function TopBar() {
  const credits = useResourceStore((s) => s.credits);
  const gems = useResourceStore((s) => s.gems);
  const energy = useResourceStore((s) => s.energy);
  const maxEnergy = useResourceStore((s) => s.maxEnergy);
  const speed = useGameStore((s) => s.speed);
  const paused = useGameStore((s) => s.paused);
  const setSpeed = useGameStore((s) => s.setSpeed);
  const togglePause = useGameStore((s) => s.togglePause);
  const [muted, setMuted] = useState(isMuted());

  return (
    <div className="topbar">
      <div className="topbar-title">
        <span className="topbar-logo">RED ALERT</span>
        <span className="topbar-subtitle">AI COMMAND</span>
      </div>

      <div className="topbar-resources">
        <div className="resource credits">
          <span className="resource-icon">$</span>
          <span className="resource-value">{credits.toLocaleString()}</span>
        </div>
        <div className="resource gems-res">
          <span className="resource-icon">&#9670;</span>
          <span className="resource-value">{gems}</span>
        </div>
        <div className="resource energy-res">
          <span className="resource-icon">&#9889;</span>
          <span className="resource-value">{energy}/{maxEnergy}</span>
        </div>
      </div>

      <div className="topbar-controls">
        <button
          className={`ctrl-btn ${paused ? 'active' : ''}`}
          onClick={togglePause}
          title="Space"
        >
          {paused ? '▶' : '❚❚'}
        </button>
        <button
          className="ctrl-btn"
          onClick={() => setSpeed(Math.max(0.5, speed / 2))}
          title="Slower"
        >
          &lt;
        </button>
        <span className="speed-label">{speed}x</span>
        <button
          className="ctrl-btn"
          onClick={() => setSpeed(Math.min(4, speed * 2))}
          title="Faster"
        >
          &gt;
        </button>
        <button
          className={`ctrl-btn ${muted ? 'muted' : ''}`}
          onClick={() => { toggleMute(); setMuted(isMuted()); }}
          title="Toggle Sound"
        >
          {muted ? '🔇' : '🔊'}
        </button>
      </div>
    </div>
  );
}
