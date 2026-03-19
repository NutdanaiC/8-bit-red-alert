import { generateMockTask } from './mockData';
import { useTaskStore } from '../store/taskStore';
import { useAgentStore } from '../store/agentStore';
import { randomInt } from '../utils/random';

const SCHEDULE_INTERVAL_MIN = 2000;
const SCHEDULE_INTERVAL_MAX = 6000;

let lastScheduleTime: Record<string, number> = {};
let nextScheduleDelay: Record<string, number> = {};

export function initScheduler() {
  const agents = useAgentStore.getState().agents;
  for (const agent of agents) {
    lastScheduleTime[agent.id] = Date.now();
    nextScheduleDelay[agent.id] = randomInt(1000, 3000);
  }
}

export function updateScheduler() {
  const agents = useAgentStore.getState().agents;
  const taskStore = useTaskStore.getState();
  const now = Date.now();

  for (const agent of agents) {
    // Only schedule if agent is idle and has no active task
    const agentTasks = taskStore.tasks.filter(
      (t) => t.agentId === agent.id && (t.status === 'queued' || t.status === 'active')
    );

    if (agentTasks.length > 0) continue;

    const elapsed = now - (lastScheduleTime[agent.id] || 0);
    const delay = nextScheduleDelay[agent.id] || SCHEDULE_INTERVAL_MIN;

    if (elapsed >= delay) {
      // Generate and add a new task
      const task = generateMockTask(agent.id);
      task.status = 'active';
      task.startedAt = now;
      taskStore.addTask(task);

      // Update agent's current task
      useAgentStore.getState().updateAgent(agent.id, { currentTaskId: task.id });

      lastScheduleTime[agent.id] = now;
      nextScheduleDelay[agent.id] = randomInt(SCHEDULE_INTERVAL_MIN, SCHEDULE_INTERVAL_MAX);
    }
  }
}
