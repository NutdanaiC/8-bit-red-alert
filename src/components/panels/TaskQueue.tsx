import { useTaskStore } from '../../store/taskStore';
import { useAgentStore } from '../../store/agentStore';
import { FACTION_COLORS } from '../../utils/colors';
import './TaskQueue.css';

const TYPE_ICONS: Record<string, string> = {
  build: '🔨',
  harvest: '⛏',
  attack: '⚔',
  upgrade: '⬆',
  scout: '👁',
  repair: '🔧',
};

export function TaskQueue() {
  const tasks = useTaskStore((s) => s.tasks);
  const agents = useAgentStore((s) => s.agents);

  const activeTasks = tasks
    .filter((t) => t.status === 'active' || t.status === 'queued')
    .slice(0, 10);

  const recentCompleted = tasks
    .filter((t) => t.status === 'complete')
    .slice(0, 5);

  return (
    <div className="task-queue">
      <div className="panel-header">MISSION QUEUE</div>
      <div className="task-list">
        {activeTasks.length === 0 && (
          <div className="task-empty">Awaiting orders...</div>
        )}
        {activeTasks.map((task) => {
          const agent = agents.find((a) => a.id === task.agentId);
          const colors = agent ? FACTION_COLORS[agent.faction] : FACTION_COLORS.allies;

          return (
            <div
              key={task.id}
              className={`task-card ${task.status}`}
              style={{ borderLeftColor: colors.primary }}
            >
              <div className="task-card-header">
                <span className="task-type-icon">{TYPE_ICONS[task.type] || '?'}</span>
                <span className="task-agent-name" style={{ color: colors.light }}>
                  {agent?.name || '???'}
                </span>
              </div>
              <div className="task-card-label">{task.label}</div>
              <div className="task-card-ai">{task.aiDescription}</div>
              {task.status === 'active' && (
                <div className="task-card-progress">
                  <div className="bar small">
                    <div
                      className="bar-fill task-bar"
                      style={{ width: `${task.progress}%` }}
                    />
                  </div>
                  <span className="task-pct">{Math.floor(task.progress)}%</span>
                </div>
              )}
            </div>
          );
        })}
        {recentCompleted.map((task) => {
          const agent = agents.find((a) => a.id === task.agentId);
          return (
            <div key={task.id} className="task-card complete">
              <div className="task-card-header">
                <span className="task-type-icon">✓</span>
                <span className="task-agent-name" style={{ color: '#555' }}>
                  {agent?.name || '???'}
                </span>
              </div>
              <div className="task-card-label done">{task.label}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
