import { useAgentStore } from '../store/agentStore';
import { useTaskStore } from '../store/taskStore';
import { useResourceStore } from '../store/resourceStore';
import { useGameStore } from '../store/gameStore';
import { useEventStore, type GameEvent } from '../store/eventStore';
import { updateAgentBehavior } from './agentBehavior';
import { updateScheduler, initScheduler } from './taskScheduler';
import { generateId } from '../utils/random';
import { playBuildComplete, playHarvest, playAttack, playRankUp, playEvent } from '../utils/audio';

let lastTime = 0;
let initialized = false;

function addGameEvent(message: string, agentId: string, type: GameEvent['type']) {
  useEventStore.getState().addEvent({
    id: generateId(),
    timestamp: Date.now(),
    message,
    agentId,
    type,
  });
}

export function gameLoop(timestamp: number) {
  if (!initialized) {
    initScheduler();
    initialized = true;
    lastTime = timestamp;
  }

  const gameState = useGameStore.getState();
  if (gameState.paused) {
    lastTime = timestamp;
    return;
  }

  const delta = timestamp - lastTime;
  lastTime = timestamp;

  const speed = gameState.speed;

  // Update task scheduler
  updateScheduler();

  // Update each agent
  const agents = useAgentStore.getState().agents;
  const taskStore = useTaskStore.getState();

  for (const agent of agents) {
    const currentTask = taskStore.tasks.find(
      (t) => t.id === agent.currentTaskId && t.status === 'active'
    );

    const result = updateAgentBehavior(agent, currentTask, delta, speed);

    // Apply agent updates
    useAgentStore.getState().updateAgent(agent.id, result.agentUpdates);

    // Apply task updates
    if (result.taskUpdates && currentTask) {
      taskStore.updateTask(currentTask.id, result.taskUpdates);
    }

    // Handle task completion
    if (result.taskComplete) {
      useAgentStore.getState().updateAgent(agent.id, { currentTaskId: undefined });
      useAgentStore.getState().addExperience(agent.id, 50);

      // Add resources
      if (result.resourceGain) {
        const rs = useResourceStore.getState();
        switch (result.resourceGain.type) {
          case 'credits':
            rs.addCredits(result.resourceGain.amount);
            playHarvest();
            break;
          case 'gems':
            rs.addGems(result.resourceGain.amount);
            playHarvest();
            break;
          case 'energy':
            rs.addEnergy(result.resourceGain.amount);
            break;
        }
      }

      // Play sound based on task type
      if (currentTask) {
        switch (currentTask.type) {
          case 'build':
          case 'repair':
            playBuildComplete();
            break;
          case 'attack':
            playAttack();
            break;
          case 'upgrade':
            playRankUp();
            // Check for actual rank promotion
            const updatedAgent = useAgentStore.getState().getAgent(agent.id);
            if (updatedAgent && updatedAgent.experience >= 500) {
              useAgentStore.getState().promoteAgent(agent.id);
              addGameEvent(`PROMOTED to ${updatedAgent.rank}!`, agent.id, 'upgrade');
            }
            break;
          default:
            playEvent();
        }
      }

      // Log event
      if (result.event) {
        addGameEvent(
          `${agent.name}: ${result.event}`,
          agent.id,
          (currentTask?.type as GameEvent['type']) || 'info'
        );
      }
    }
  }

  gameState.incrementTick();
}
