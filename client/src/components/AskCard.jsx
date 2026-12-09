import { useState } from 'react';
import Button from './Button';
import { askTask } from '../services/taskService';

export default function AskCard({ taskId }) {
  const [question, setQuestion] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!question.trim()) return;

    setLoading(true);
    setError('');
    try {
      setResult(await askTask(taskId, question.trim()));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="card">
      <h2>Ask Your Documents</h2>
      <form className="ask-form" onSubmit={handleSubmit}>
        <input
          className="input"
          placeholder="Ask a question..."
          aria-label="Question"
          maxLength={300}
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
        />
        <Button type="submit" disabled={loading || !question.trim()}>
          Ask
        </Button>
      </form>
      {error && <div className="alert">{error}</div>}
      {result && <div className="preview">{result.answer}</div>}
      <footer className="sources muted">
        Sources: {result?.sources.length ? result.sources.join(', ') : 'none yet'}
      </footer>
    </section>
  );
}
