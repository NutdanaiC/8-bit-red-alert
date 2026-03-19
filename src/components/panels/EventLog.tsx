import { useEventStore } from '../../store/eventStore';
import './EventLog.css';

const TYPE_COLORS: Record<string, string> = {
  info: '#888',
  build: '#ffd700',
  harvest: '#00ccff',
  attack: '#ff3333',
  upgrade: '#dd88ff',
  scout: '#00ff41',
  repair: '#ffaa00',
};

export function EventLog() {
  const events = useEventStore((s) => s.events);
  return (
    <div className="event-log">
      <div className="panel-header">COMMS LOG</div>
      <div className="event-list">
        {events.length === 0 && (
          <div className="event-empty">Awaiting transmissions...</div>
        )}
        {events.slice(0, 30).map((event) => {
          const time = new Date(event.timestamp);
          const timeStr = `${time.getHours().toString().padStart(2, '0')}:${time.getMinutes().toString().padStart(2, '0')}:${time.getSeconds().toString().padStart(2, '0')}`;
          return (
            <div key={event.id} className="event-item">
              <span className="event-time">[{timeStr}]</span>
              <span className="event-msg" style={{ color: TYPE_COLORS[event.type] || '#888' }}>
                {event.message}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
