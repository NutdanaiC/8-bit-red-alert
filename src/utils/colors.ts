import type { AgentFaction } from '../types/agent';

export const FACTION_COLORS: Record<AgentFaction, { primary: string; light: string; dark: string }> = {
  allies: { primary: '#3366cc', light: '#aaccff', dark: '#1a3366' },
  soviets: { primary: '#cc3333', light: '#ffaaaa', dark: '#661a1a' },
  yuri: { primary: '#9933cc', light: '#ddaaff', dark: '#4d1a66' },
};

export const UI_COLORS = {
  bgDark: '#0a0a1a',
  panelBg: '#1a1a2e',
  panelBorder: '#333355',
  textPrimary: '#00ff41',
  textSecondary: '#888888',
  textWarning: '#ffcc00',
  textDanger: '#ff3333',
  gold: '#ffd700',
  gemBlue: '#00ccff',
  energyGreen: '#33ff33',
};

export const TERRAIN_COLORS: Record<string, string> = {
  grass: '#2d5a1e',
  ore: '#8b6914',
  gems: '#1a4a6e',
  water: '#1a3a5c',
  rock: '#4a4a4a',
  sand: '#c2a645',
};
