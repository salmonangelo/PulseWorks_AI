import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import AskCard from '../components/AskCard';
import Attachments from '../components/Attachments';
import { PriorityBadge, StatusBadge } from '../components/Badge';
import Button from '../components/Button';
import Modal from '../components/Modal';
import SummaryCard from '../components/SummaryCard';
import TaskForm from '../components/TaskForm';
import * as taskService from '../services/taskService';
import { formatDue } from '../utils/format';

export default function TaskDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setTask(null);
    setError('');
    taskService
      .getTask(id)
      .then((data) => setTask(data.task))
      .catch((err) => setError(err.message));
  }, [id]);

  const closeEditor = useCallback(() => setEditing(false), []);

  const handleSave = async (payload) => {
    const data = await taskService.updateTask(id, payload);
    setTask(data.task);
    closeEditor();
  };

  const handleDelete = async () => {
    if (!window.confirm('Delete this task and its attachments?')) return;
    try {
      await taskService.deleteTask(id);
      navigate('/tasks');
    } catch (err) {
      setError(err.message);
    }
  };

  if (!task) {
    return (
      <>
        <Link to="/tasks">Back to tasks</Link>
        <p className="page-message">{error || 'Loading...'}</p>
      </>
    );
  }

  return (
    <>
      <Link to="/tasks">Back to tasks</Link>
      {error && <div className="alert">{error}</div>}

      <div className="detail">
        <div className="column">
          <header className="detail-header">
            <h1>{task.title}</h1>
            <div className="badge-row">
              <StatusBadge status={task.status} />
              <PriorityBadge priority={task.priority} />
              <span className="muted">{formatDue(task.dueDate)}</span>
            </div>
            <div className="detail-actions">
              <Button variant="secondary" onClick={() => setEditing(true)}>
                Edit
              </Button>
              <Button variant="danger" onClick={handleDelete}>
                Delete
              </Button>
            </div>
          </header>

          <section className="card">
            <h2>Description</h2>
            <p className="description">{task.description || 'No description provided.'}</p>
          </section>

          <Attachments key={task._id} task={task} onChange={setTask} />
        </div>

        <div className="column">
          <SummaryCard
            task={task}
            onSummary={(summary) => setTask((current) => ({ ...current, summary }))}
          />
          <AskCard key={task._id} taskId={task._id} />
        </div>
      </div>

      {editing && (
        <Modal title="Edit task" onClose={closeEditor}>
          <TaskForm task={task} onSubmit={handleSave} onCancel={closeEditor} />
        </Modal>
      )}
    </>
  );
}
