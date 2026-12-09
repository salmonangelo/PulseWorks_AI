import { Link } from 'react-router-dom';
import { PriorityBadge, StatusBadge } from './Badge';
import { formatDue } from '../utils/format';

export default function TaskCard({ task }) {
  return (
    <Link to={`/tasks/${task._id}`} className="card task-card">
      <h3 title={task.title}>{task.title}</h3>
      <div className="badge-row">
        <StatusBadge status={task.status} />
        <PriorityBadge priority={task.priority} />
      </div>
      <p className="muted">{formatDue(task.dueDate)}</p>
    </Link>
  );
}
