import { MiniMap } from '../panels/MiniMap';
import { UnitInfo } from '../panels/UnitInfo';
import { CommandBar } from '../panels/CommandBar';
import './Sidebar.css';

export function Sidebar() {
  return (
    <div className="sidebar">
      <MiniMap />
      <UnitInfo />
      <CommandBar />
    </div>
  );
}
