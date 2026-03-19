import type { TaskType } from '../types/task';

export interface TaskTemplate {
  ai: string;
  game: string;
  type: TaskType;
  duration: number;
  resourceYield?: { type: 'credits' | 'gems' | 'energy'; amount: number };
}

export const TASK_TEMPLATES: TaskTemplate[] = [
  // Build tasks
  { ai: 'Generating authentication middleware', game: 'Constructing Pillbox', type: 'build', duration: 8000 },
  { ai: 'Scaffolding new React component', game: 'Building Power Plant', type: 'build', duration: 10000 },
  { ai: 'Creating database migration scripts', game: 'Constructing War Factory', type: 'build', duration: 12000 },
  { ai: 'Setting up CI/CD pipeline', game: 'Building Radar Tower', type: 'build', duration: 15000 },
  { ai: 'Generating API endpoint stubs', game: 'Constructing Barracks', type: 'build', duration: 7000 },
  { ai: 'Writing Dockerfile and compose config', game: 'Building Naval Yard', type: 'build', duration: 9000 },

  // Harvest tasks
  { ai: 'Processing dataset alpha-7', game: 'Harvesting Ore Field', type: 'harvest', duration: 6000, resourceYield: { type: 'credits', amount: 500 } },
  { ai: 'Indexing search documents', game: 'Mining Gem Deposit', type: 'harvest', duration: 8000, resourceYield: { type: 'gems', amount: 3 } },
  { ai: 'Aggregating analytics data', game: 'Collecting Ore Shipment', type: 'harvest', duration: 5000, resourceYield: { type: 'credits', amount: 300 } },
  { ai: 'Parsing log files for metrics', game: 'Extracting Crystal Shards', type: 'harvest', duration: 7000, resourceYield: { type: 'gems', amount: 5 } },
  { ai: 'Compiling asset bundles', game: 'Refining Raw Materials', type: 'harvest', duration: 6000, resourceYield: { type: 'credits', amount: 400 } },
  { ai: 'Fetching API response cache', game: 'Loading Supply Truck', type: 'harvest', duration: 4000, resourceYield: { type: 'credits', amount: 200 } },

  // Attack tasks
  { ai: 'Debugging null pointer in router', game: 'Engaging Enemy Tank', type: 'attack', duration: 8000 },
  { ai: 'Fixing memory leak in worker thread', game: 'Destroying Enemy Bunker', type: 'attack', duration: 10000 },
  { ai: 'Resolving race condition in async handler', game: 'Ambushing Convoy', type: 'attack', duration: 7000 },
  { ai: 'Patching XSS vulnerability', game: 'Neutralizing Threat', type: 'attack', duration: 9000 },
  { ai: 'Fixing broken dependency chain', game: 'Clearing Enemy Outpost', type: 'attack', duration: 6000 },
  { ai: 'Eliminating circular import', game: 'Sieging Enemy Base', type: 'attack', duration: 11000 },

  // Upgrade tasks
  { ai: 'Optimizing database queries', game: 'Upgrading to Sergeant', type: 'upgrade', duration: 12000 },
  { ai: 'Refactoring legacy module to TypeScript', game: 'Promoting to Lieutenant', type: 'upgrade', duration: 15000 },
  { ai: 'Migrating from REST to GraphQL', game: 'Advancing to Captain', type: 'upgrade', duration: 18000 },
  { ai: 'Converting class components to hooks', game: 'Earning Commendation', type: 'upgrade', duration: 10000 },
  { ai: 'Implementing caching layer', game: 'Field Promotion', type: 'upgrade', duration: 14000 },

  // Scout tasks
  { ai: 'Running integration tests', game: 'Scouting Sector 7', type: 'scout', duration: 5000 },
  { ai: 'Performing code review', game: 'Recon Mission Alpha', type: 'scout', duration: 6000 },
  { ai: 'Analyzing bundle size', game: 'Surveying Territory', type: 'scout', duration: 4000 },
  { ai: 'Checking type coverage', game: 'Mapping Enemy Positions', type: 'scout', duration: 5000 },
  { ai: 'Running linter on all files', game: 'Patrol Route Bravo', type: 'scout', duration: 3000 },
  { ai: 'Auditing npm dependencies', game: 'Intelligence Gathering', type: 'scout', duration: 7000 },

  // Repair tasks
  { ai: 'Restoring backup from snapshot', game: 'Repairing War Factory', type: 'repair', duration: 8000 },
  { ai: 'Fixing broken tests', game: 'Repairing Barracks', type: 'repair', duration: 6000 },
  { ai: 'Updating deprecated API calls', game: 'Repairing Power Grid', type: 'repair', duration: 9000 },
];
