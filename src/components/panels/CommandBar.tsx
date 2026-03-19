import { useGameStore } from '../../store/gameStore';
import './CommandBar.css';

const COMMANDS = [
  { icon: '🔨', label: 'BUILD', key: 'B' },
  { icon: '⛏', label: 'HARVEST', key: 'H' },
  { icon: '⚔', label: 'ATTACK', key: 'A' },
  { icon: '⬆', label: 'UPGRADE', key: 'U' },
  { icon: '👁', label: 'SCOUT', key: 'S' },
  { icon: '🔧', label: 'REPAIR', key: 'R' },
];

export function CommandBar() {
  const selectedAgentId = useGameStore((s) => s.selectedAgentId);

  return (
    <div className="commandbar">
      <div className="panel-header">COMMANDS</div>
      <div className="command-grid">
        {COMMANDS.map((cmd) => (
          <button
            key={cmd.key}
            className={`command-btn ${!selectedAgentId ? 'disabled' : ''}`}
            title={`${cmd.label} (${cmd.key})`}
            disabled={!selectedAgentId}
          >
            <span className="cmd-icon">{cmd.icon}</span>
            <span className="cmd-label">{cmd.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
