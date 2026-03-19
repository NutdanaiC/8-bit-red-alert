import { TASK_TEMPLATES, type TaskTemplate } from '../data/tasks';
import { pickRandom, generateId, randomInt } from '../utils/random';
import type { Task } from '../types/task';
import { MAP_SIZE } from '../data/mapLayout';

export function generateMockTask(agentId: string): Task {
  const template: TaskTemplate = pickRandom(TASK_TEMPLATES);

  // Generate a target tile near the center area
  const targetTile = {
    x: randomInt(2, MAP_SIZE - 3),
    y: randomInt(2, MAP_SIZE - 3),
  };

  return {
    id: generateId(),
    type: template.type,
    agentId,
    label: template.game,
    aiDescription: template.ai,
    progress: 0,
    status: 'queued',
    duration: template.duration * (0.8 + Math.random() * 0.4),
    targetTile,
    resourceYield: template.resourceYield,
  };
}
