import { useCallback } from 'react';
import { GameMap } from './canvas/GameMap';
import { TopBar } from './components/layout/TopBar';
import { Sidebar } from './components/layout/Sidebar';
import { BottomBar } from './components/layout/BottomBar';
import { ScanLines } from './components/effects/ScanLines';
import { BootScreen } from './components/effects/BootScreen';
import { useGameLoop } from './hooks/useGameLoop';
import { useKeyboard } from './hooks/useKeyboard';
import { useGameStore } from './store/gameStore';
import './App.css';

function App() {
  const booted = useGameStore((s) => s.booted);
  const setBoot = useGameStore((s) => s.setBoot);

  useGameLoop();
  useKeyboard();

  const handleBootComplete = useCallback(() => {
    setBoot(true);
  }, [setBoot]);

  return (
    <div className="app">
      {!booted && <BootScreen onComplete={handleBootComplete} />}
      <TopBar />
      <div className="app-main">
        <div className="app-map">
          <GameMap />
        </div>
        <Sidebar />
      </div>
      <BottomBar />
      <ScanLines />
    </div>
  );
}

export default App;
