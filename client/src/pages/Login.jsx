import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Button from '../components/Button';
import Field from '../components/Field';
import { useAuth } from '../context/AuthContext';
import { EMAIL_PATTERN } from '../utils/constants';

export default function Login() {
  const { login } = useAuth();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    const validEmail = EMAIL_PATTERN.test(email.trim());
    setEmailError(validEmail ? '' : 'Enter a valid email address');
    if (!validEmail || !password) return;

    setLoading(true);
    try {
      await login({ email: email.trim(), password });
    } catch (err) {
      setError(err.status === 401 ? 'Invalid email or password' : err.message);
      setLoading(false);
    }
  };

  return (
    <>
      <h1>Log in</h1>
      {error && (
        <div className="alert" role="alert">
          {error}
        </div>
      )}
      <form onSubmit={handleSubmit} noValidate>
        <Field label="Email" error={emailError}>
          <input
            type="email"
            className="input"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </Field>
        <Field label="Password">
          <input
            type="password"
            className="input"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </Field>
        <Button type="submit" className="btn-block" disabled={loading}>
          Log in
        </Button>
      </form>
      <p className="auth-switch">
        <Link to="/signup" state={location.state}>
          New here? Create a workspace
        </Link>
      </p>
    </>
  );
}
