import { useState } from 'react';
import Button from './Button';
import Field from './Field';
import DateField from './DateField';
import { PRIORITY_LABELS, STATUS_LABELS } from '../utils/constants';
import { displayToIso, isoToDisplay } from '../utils/format';

const TITLE_ERROR = 'Title must be 3-120 characters';

const isValidTitle = (title) => {
  const length = title.trim().length;
  return length >= 3 && length <= 120;
};

export default function TaskForm({ task, onSubmit, onCancel }) {
  const [form, setForm] = useState({
    title: task?.title || '',
    description: task?.description || '',
    status: task?.status || 'todo',
    priority: task?.priority || 'medium',
    dueDate: task?.dueDate ? isoToDisplay(task.dueDate.slice(0, 10)) : '',
  });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const update = (field) => (value) => setForm((current) => ({ ...current, [field]: value }));
  const bind = (field) => ({
    value: form[field],
    onChange: (event) => update(field)(event.target.value),
  });

  const handleTitleBlur = (event) => {
    if (event.relatedTarget?.dataset.cancel) return;
    setErrors((current) => ({ ...current, title: isValidTitle(form.title) ? '' : TITLE_ERROR }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const dueDate = form.dueDate ? displayToIso(form.dueDate) : '';
    const nextErrors = {
      title: isValidTitle(form.title) ? '' : TITLE_ERROR,
      dueDate: form.dueDate && !dueDate ? 'Enter a valid date as dd-mm-yyyy' : '',
    };
    setErrors(nextErrors);
    if (nextErrors.title || nextErrors.dueDate) return;

    setSaving(true);
    try {
      await onSubmit({ ...form, title: form.title.trim(), dueDate: dueDate || null });
    } catch (error) {
      setErrors({ form: error.message });
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      {errors.form && <div className="alert">{errors.form}</div>}

      <Field label="Title" error={errors.title}>
        <input className="input" autoFocus {...bind('title')} onBlur={handleTitleBlur} />
      </Field>

      <Field label="Description">
        <textarea className="input" rows={5} maxLength={5000} {...bind('description')} />
      </Field>

      <div className="meta-grid">
        <Field label="Status">
          <select className="input" {...bind('status')}>
            {Object.entries(STATUS_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Priority">
          <select className="input" {...bind('priority')}>
            {Object.entries(PRIORITY_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Due date" error={errors.dueDate}>
          <DateField value={form.dueDate} onChange={update('dueDate')} />
        </Field>
      </div>

      <div className="form-actions">
        <Button variant="secondary" onClick={onCancel} data-cancel="true">
          Cancel
        </Button>
        <Button type="submit" disabled={saving}>
          {saving ? 'Saving...' : 'Save task'}
        </Button>
      </div>
    </form>
  );
}
