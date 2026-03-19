import { useGameStore } from '../../store/gameStore';
import { useAgentStore } from '../../store/agentStore';
import { useTaskStore } from '../../store/taskStore';
import { FACTION_COLORS } from '../../utils/colors';
import { AgentPortrait } from '../agents/AgentPortrait';
import { RankBadge } from '../agents/RankBadge';
import './UnitInfo.css';

export function UnitInfo() {
  const selectedAgentId = useGameStore((s) => s.selectedAgentId);
  const agent = useAgentStore((s) => s.agents.find((a) => a.id === selectedAgentId));
  const tasks = useTaskStore((s) => s.tasks);

  if (!agent) {
    return (
      <div className="unit-info">
        <div className="panel-header">UNIT INFO</div>
        <div className="unit-info-empty">
          <p>No unit selected</p>
          <p className="hint">Click a unit or press 1/2/3</p>
        </div>
      </div>
    );
  }

  const currentTask = tasks.find((t) => t.id === agent.currentTaskId && t.status === 'active');
  const colors = FACTION_COLORS[agent.faction];
  const healthPercent = (agent.health / agent.maxHealth) * 100;
  const expPercent = (agent.experience % 500) / 500 * 100;

  return (
    <div className="unit-info" style={{ borderColor: colors.primary }}>
      <div className="panel-header" style={{ color: colors.light }}>UNIT INFO</div>

      <div className="unit-info-content">
        <div className="unit-portrait-row">
          <AgentPortrait faction={agent.faction} size={48} />
          <div className="unit-details">
            <div className="unit-name" style={{ color: colors.light }}>{agent.name}</div>
            <div className="unit-faction">{agent.faction.toUpperCase()}</div>
            <RankBadge rank={agent.rank} />
          </div>
        </div>

        <div className="unit-bars">
          <div className="bar-row">
            <span className="bar-label">HP</span>
            <div className="bar">
              <div
                className="bar-fill hp-bar"
                style={{ width: `${healthPercent}%` }}
              />
            </div>
          </div>
          <div className="bar-row">
            <span className="bar-label">EXP</span>
            <div className="bar">
              <div
                className="bar-fill exp-bar"
                style={{ width: `${expPercent}%` }}
              />
            </div>
          </div>
        </div>

        <div className="unit-status">
          <span className="status-label">STATUS:</span>
          <span className={`status-value state-${agent.state}`}>
            {agent.state.toUpperCase()}
          </span>
        </div>

        {currentTask && (
          <div className="unit-task">
            <div className="task-game-label">{currentTask.label}</div>
            <div className="task-ai-label">{currentTask.aiDescription}</div>
            <div className="bar">
              <div
                className="bar-fill task-bar"
                style={{ width: `${currentTask.progress}%` }}
              />
            </div>
            <div className="task-progress">{Math.floor(currentTask.progress)}%</div>
          </div>
        )}
      </div>
    </div>
  );
}
