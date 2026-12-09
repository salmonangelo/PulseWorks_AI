import { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ActivityFeed from '../components/ActivityFeed';
import Button from '../components/Button';
import Modal from '../components/Modal';
import TaskCard from '../components/TaskCard';
import TaskForm from '../components/TaskForm';
import { createTask, getTasks } from '../services/taskService';
import { getActivity } from '../services/workspaceService';
import { STATUS_LABELS } from '../utils/constants';

const TABS = [['all', 'All'], ...Object.entries(STATUS_LABELS)];

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [activity, setActivity] = useState([]);
  const [tab, setTab] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [params] = useSearchParams();
  const search = (params.get('q') || '').trim().toLowerCase();

  const load = useCallback(async () => {
    try {
      const [taskData, activityData] = await Promise.all([getTasks(), getActivity()]);
      setTasks(taskData.tasks);
      setActivity(activityData.activity);
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const closeForm = useCallback(() => setShowForm(false), []);

  const handleCreate = async (payload) => {
    await createTask(payload);
    closeForm();
    await load();
  };

  const visible = tasks.filter(
    (task) =>
      (tab === 'all' || task.status === tab) && task.title.toLowerCase().includes(search)
  );

  return (
    <>
      <div className="page-header">
        <h1>Tasks</h1>
        <Button onClick={() => setShowForm(true)}>+ New Task</Button>
      </div>

      {error && <div className="alert">{error}</div>}

      <div className="dashboard">
        <section>
          <div className="tabs" role="tablist">
            {TABS.map(([value, label]) => (
              <button
                key={value}
                type="button"
                role="tab"
                aria-selected={tab === value}
                className={`tab ${tab === value ? 'active' : ''}`}
                onClick={() => setTab(value)}
              >
                {label}
              </button>
            ))}
          </div>

          {loading ? (
            <p className="muted">Loading tasks...</p>
          ) : visible.length === 0 ? (
            <p className="muted">No tasks to show.</p>
          ) : (
            <div className="task-grid">
              {visible.map((task) => (
                <TaskCard key={task._id} task={task} />
              ))}
            </div>
          )}
        </section>

        <ActivityFeed items={activity} />
      </div>

      {showForm && (
        <Modal title="New task" onClose={closeForm}>
          <TaskForm onSubmit={handleCreate} onCancel={closeForm} />
        </Modal>
      )}
    </>
  );
}
