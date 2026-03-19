import type { Agent, AgentState } from '../types/agent';
import type { Task } from '../types/task';

const MOVE_SPEED = 0.02; // per frame

export interface BehaviorUpdate {
  agentUpdates: Partial<Agent>;
  taskUpdates?: Partial<Task>;
  taskComplete?: boolean;
  resourceGain?: { type: 'credits' | 'gems' | 'energy'; amount: number };
  event?: string;
}

export function updateAgentBehavior(
  agent: Agent,
  currentTask: Task | undefined,
  delta: number,
  speed: number
): BehaviorUpdate {
  const updates: Partial<Agent> = {
    animFrame: agent.animFrame + 1,
    animTimer: agent.animTimer + delta,
  };

  switch (agent.state) {
    case 'idle': {
      if (currentTask && currentTask.status === 'active' && currentTask.targetTile) {
        // Start moving to task target
        return {
          agentUpdates: {
            ...updates,
            state: 'moving',
            targetPosition: currentTask.targetTile,
            moveProgress: 0,
          },
        };
      }
      return { agentUpdates: updates };
    }

    case 'moving': {
      if (!agent.targetPosition) {
        return { agentUpdates: { ...updates, state: 'idle' } };
      }

      const newProgress = agent.moveProgress + MOVE_SPEED * speed;

      if (newProgress >= 1) {
        // Arrived at destination
        const workState = getWorkState(currentTask?.type);
        return {
          agentUpdates: {
            ...updates,
            state: workState,
            position: agent.targetPosition,
            targetPosition: undefined,
            moveProgress: 0,
            animFrame: 0,
          },
        };
      }

      return {
        agentUpdates: {
          ...updates,
          moveProgress: newProgress,
        },
      };
    }

    case 'building':
    case 'harvesting':
    case 'attacking':
    case 'upgrading': {
      if (!currentTask || currentTask.status !== 'active') {
        return { agentUpdates: { ...updates, state: 'idle' } };
      }

      const progressIncrement = (delta * speed * 100) / currentTask.duration;
      const newProgress = Math.min(100, currentTask.progress + progressIncrement);

      if (newProgress >= 100) {
        // Task complete
        const result: BehaviorUpdate = {
          agentUpdates: { ...updates, state: 'idle' },
          taskUpdates: { progress: 100, status: 'complete' },
          taskComplete: true,
        };

        if (currentTask.resourceYield) {
          result.resourceGain = currentTask.resourceYield;
        }

        const eventMessages: Record<string, string> = {
          build: `Construction complete - ${currentTask.label.replace('Constructing ', '').replace('Building ', '')}`,
          harvest: `Resources collected - ${currentTask.resourceYield ? `+${currentTask.resourceYield.amount} ${currentTask.resourceYield.type}` : 'done'}`,
          attack: `Target eliminated - ${currentTask.label.replace('Engaging ', '').replace('Destroying ', '')}`,
          upgrade: `Promotion earned!`,
          scout: `Recon complete - ${currentTask.label}`,
          repair: `Repairs finished - ${currentTask.label.replace('Repairing ', '')}`,
        };

        result.event = eventMessages[currentTask.type] || 'Task complete';
        return result;
      }

      return {
        agentUpdates: updates,
        taskUpdates: { progress: newProgress },
      };
    }

    default:
      return { agentUpdates: updates };
  }
}

function getWorkState(taskType?: string): AgentState {
  switch (taskType) {
    case 'build':
    case 'repair':
      return 'building';
    case 'harvest':
      return 'harvesting';
    case 'attack':
      return 'attacking';
    case 'upgrade':
      return 'upgrading';
    case 'scout':
      return 'moving';
    default:
      return 'idle';
  }
}
