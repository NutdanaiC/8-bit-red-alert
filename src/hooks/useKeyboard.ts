import { useEffect } from 'react';
import { useGameStore } from '../store/gameStore';
import { useAgentStore } from '../store/agentStore';

export function useKeyboard() {
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      const gameStore = useGameStore.getState();
      const agents = useAgentStore.getState().agents;

      switch (e.key) {
        case ' ':
          e.preventDefault();
          gameStore.togglePause();
          break;
        case '+':
        case '=':
          gameStore.setSpeed(Math.min(4, gameStore.speed * 2));
          break;
        case '-':
          gameStore.setSpeed(Math.max(0.5, gameStore.speed / 2));
          break;
        case '1':
          gameStore.selectAgent(agents[0]?.id || null);
          break;
        case '2':
          gameStore.selectAgent(agents[1]?.id || null);
          break;
        case '3':
          gameStore.selectAgent(agents[2]?.id || null);
          break;
        case 'Escape':
          gameStore.selectAgent(null);
          break;
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);
}
