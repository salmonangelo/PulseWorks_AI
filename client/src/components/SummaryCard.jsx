import { useState } from 'react';
import Button from './Button';
import { summariseTask } from '../services/taskService';

export default function SummaryCard({ task, onSummary }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleClick = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await summariseTask(task._id);
      onSummary(data.summary);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="card">
      <h2>AI Summary</h2>
      <div className="preview">
        {task.summary || <span className="muted">No summary yet.</span>}
      </div>
      {error && <div className="alert">{error}</div>}
      <Button onClick={handleClick} disabled={loading}>
        {loading ? 'Summarising...' : 'Summarise'}
      </Button>
    </section>
  );
}
