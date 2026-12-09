import { useEffect, useRef, useState } from 'react';
import * as taskService from '../services/taskService';
import { ALLOWED_TYPES, MAX_FILE_SIZE } from '../utils/constants';
import { formatSize } from '../utils/format';

const checkFile = (file) => {
  if (!ALLOWED_TYPES.includes(file.type)) return `${file.name}: only PNG and JPG images are allowed`;
  if (file.size > MAX_FILE_SIZE) return `${file.name}: file must be 5 MB or smaller`;
  return null;
};

export default function Attachments({ task, onChange }) {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState([]);

  useEffect(() => {
    const block = (event) => event.preventDefault();
    window.addEventListener('dragover', block);
    window.addEventListener('drop', block);
    return () => {
      window.removeEventListener('dragover', block);
      window.removeEventListener('drop', block);
    };
  }, []);

  const uploadFiles = async (fileList) => {
    if (busy) return;
    const files = Array.from(fileList);
    const problems = [];
    setBusy(true);
    setErrors([]);

    for (const file of files) {
      const problem = checkFile(file);
      if (problem) {
        problems.push(problem);
        continue;
      }
      try {
        const data = await taskService.uploadAttachment(task._id, file);
        onChange(data.task);
      } catch (error) {
        problems.push(`${file.name}: ${error.message}`);
      }
    }

    setErrors(problems);
    setBusy(false);
    inputRef.current.value = '';
  };

  const handleRemove = async (attachmentId) => {
    setErrors([]);
    try {
      const data = await taskService.deleteAttachment(task._id, attachmentId);
      onChange(data.task);
    } catch (error) {
      setErrors([error.message]);
    }
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setDragging(false);
    uploadFiles(event.dataTransfer.files);
  };

  return (
    <section className="card">
      <h2>Attachments</h2>

      {task.attachments.length > 0 && (
        <ul className="file-list">
          {task.attachments.map((file) => (
            <li key={file._id}>
              <a
                href={taskService.attachmentUrl(task._id, file._id)}
                target="_blank"
                rel="noreferrer"
              >
                {file.originalName}
              </a>
              <span className="muted">{formatSize(file.size)}</span>
              <button
                type="button"
                className="remove"
                onClick={() => handleRemove(file._id)}
                aria-label={`Remove ${file.originalName}`}
              >
                x
              </button>
            </li>
          ))}
        </ul>
      )}

      {errors.map((message) => (
        <div key={message} className="alert" role="alert">
          {message}
        </div>
      ))}

      <button
        type="button"
        className={`dropzone ${dragging ? 'dragging' : ''}`}
        onClick={() => inputRef.current.click()}
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
      >
        <span>Drop PNG / JPG here (max 5 MB)</span>
        <small>{busy ? 'Uploading...' : 'or click to choose a file'}</small>
      </button>
      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg"
        multiple
        hidden
        onChange={(event) => uploadFiles(event.target.files)}
      />
    </section>
  );
}
