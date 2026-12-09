import { useEffect, useState } from 'react';
import { getTasks } from '../services/taskService';
import { PRIORITY_LABELS, STATUS_LABELS } from '../utils/constants';

function Breakdown({ title, labels, tasks, field }) {
  return (
    <section className="card">
      <h2>{title}</h2>
      {Object.entries(labels).map(([value, label]) => {
        const count = tasks.filter((task) => task[field] === value).length;
        return (
          <div key={value} className="bar-row">
            <span>{label}</span>
            <progress max={tasks.length || 1} value={count} />
            <strong>{count}</strong>
          </div>
        );
      })}
    </section>
  );
}

export default function Analytics() {
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    getTasks()
      .then((data) => setTasks(data.tasks))
      .catch((err) => setError(err.message));
  }, []);

  return (
    <>
      <div className="page-header">
        <h1>Analytics</h1>
        <span className="muted">{tasks.length} tasks in total</span>
      </div>
      {error && <div className="alert">{error}</div>}
      <div className="two-column">
        <Breakdown title="By status" labels={STATUS_LABELS} tasks={tasks} field="status" />
        <Breakdown title="By priority" labels={PRIORITY_LABELS} tasks={tasks} field="priority" />
      </div>
    </>
  );
}
