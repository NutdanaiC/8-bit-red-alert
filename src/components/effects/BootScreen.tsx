import { useState, useEffect } from 'react';
import './BootScreen.css';

interface BootScreenProps {
  onComplete: () => void;
}

const BOOT_MESSAGES = [
  'INITIALIZING COMMAND INTERFACE...',
  'LOADING TACTICAL MAP...',
  'CONNECTING TO CLAUDE CODE...',
  'DEPLOYING AI AGENTS...',
  'AGENT TANYA [ALLIES] ......... ONLINE',
  'AGENT BORIS [SOVIETS] ........ ONLINE',
  'AGENT YURI PRIME [YURI] ...... ONLINE',
  'ALL SYSTEMS OPERATIONAL.',
  '',
  'ESTABLISHING UPLINK...',
  'CONNECTION ESTABLISHED.',
  '',
  '>>> RED ALERT: AI COMMAND CENTER ACTIVE <<<',
];

export function BootScreen({ onComplete }: BootScreenProps) {
  const [lines, setLines] = useState<string[]>([]);
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    let idx = 0;
    const interval = setInterval(() => {
      if (idx < BOOT_MESSAGES.length) {
        setLines((prev) => [...prev, BOOT_MESSAGES[idx]]);
        idx++;
      } else {
        clearInterval(interval);
        setTimeout(onComplete, 1500);
      }
    }, 300);

    return () => clearInterval(interval);
  }, [onComplete]);

  useEffect(() => {
    const interval = setInterval(() => setShowCursor((c) => !c), 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="boot-screen">
      <div className="boot-content">
        <div className="boot-header">
          ╔══════════════════════════════════════╗
          <br />
          ║&nbsp;&nbsp;RED ALERT - AI COMMAND v1.0&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;║
          <br />
          ╚══════════════════════════════════════╝
        </div>
        {lines.map((line, i) => (
          <div key={i} className={`boot-line ${i === lines.length - 1 ? 'latest' : ''}`}>
            {line}
          </div>
        ))}
        {showCursor && <span className="boot-cursor">█</span>}
      </div>
    </div>
  );
}
