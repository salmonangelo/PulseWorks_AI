import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Button from '../components/Button';
import Field from '../components/Field';
import { useAuth } from '../context/AuthContext';
import { EMAIL_PATTERN } from '../utils/constants';

export default function Signup() {
  const { signup } = useAuth();
  const location = useLocation();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const bind = (field) => ({
    value: form[field],
    onChange: (event) => setForm({ ...form, [field]: event.target.value }),
  });

  const handleSubmit = async (event) => {
    event.preventDefault();

    const next = {
      name: form.name.trim() ? '' : 'Name is required',
      email: EMAIL_PATTERN.test(form.email.trim()) ? '' : 'Enter a valid email address',
      password: form.password.length >= 8 ? '' : 'Password must be at least 8 characters',
    };
    setErrors(next);
    if (next.name || next.email || next.password) return;

    setLoading(true);
    try {
      await signup({ ...form, email: form.email.trim() });
    } catch (err) {
      setErrors({ form: err.message });
      setLoading(false);
    }
  };

  return (
    <>
      <h1>Create a workspace</h1>
      {errors.form && (
        <div className="alert" role="alert">
          {errors.form}
        </div>
      )}
      <form onSubmit={handleSubmit} noValidate>
        <Field label="Name" error={errors.name}>
          <input className="input" autoComplete="name" maxLength={60} {...bind('name')} />
        </Field>
        <Field label="Email" error={errors.email}>
          <input type="email" className="input" autoComplete="email" {...bind('email')} />
        </Field>
        <Field label="Password" error={errors.password}>
          <input
            type="password"
            className="input"
            autoComplete="new-password"
            {...bind('password')}
          />
        </Field>
        <Button type="submit" className="btn-block" disabled={loading}>
          Sign up
        </Button>
      </form>
      <p className="auth-switch">
        <Link to="/login" state={location.state}>
          Already have an account? Log in
        </Link>
      </p>
    </>
  );
}
