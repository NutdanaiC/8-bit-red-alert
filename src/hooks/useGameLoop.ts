import { useEffect, useRef } from 'react';
import { gameLoop } from '../simulation/engine';

export function useGameLoop() {
  const rafRef = useRef<number>(0);

  useEffect(() => {
    function loop(timestamp: number) {
      gameLoop(timestamp);
      rafRef.current = requestAnimationFrame(loop);
    }

    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);
}
