import { TaskQueue } from '../panels/TaskQueue';
import { EventLog } from '../panels/EventLog';
import './BottomBar.css';

export function BottomBar() {
  return (
    <div className="bottombar">
      <TaskQueue />
      <EventLog />
    </div>
  );
}
