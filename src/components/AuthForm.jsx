import { useState } from 'react';
import { api } from '../api';

export default function AuthForm({ onAuthed }) {
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'JOBSEEKER' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const result =
        mode === 'login'
          ? await api.login({ email: form.email, password: form.password })
          : await api.register(form);
      onAuthed(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="panel panel-narrow">
      <div className="eyebrow">{mode === 'login' ? 'Sign in' : 'Create account'}</div>
      <h2 style={{ marginBottom: 18 }}>
        {mode === 'login' ? 'Welcome back' : 'Join HireHub'}
      </h2>

      {error && <div className="error-banner">{error}</div>}

      <form onSubmit={submit}>
        {mode === 'register' && (
          <div className="field">
            <label htmlFor="name">Full name</label>
            <input id="name" value={form.name} onChange={update('name')} required />
          </div>
        )}

        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" type="email" value={form.email} onChange={update('email')} required />
        </div>

        <div className="field">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={form.password}
            onChange={update('password')}
            minLength={6}
            required
          />
        </div>

        {mode === 'register' && (
          <div className="field">
            <label htmlFor="role">I am a</label>
            <select id="role" value={form.role} onChange={update('role')}>
              <option value="JOBSEEKER">Jobseeker — looking for work</option>
              <option value="EMPLOYER">Employer — hiring</option>
            </select>
          </div>
        )}

        <button className="btn btn-primary btn-block" disabled={loading} type="submit">
          {loading ? 'Please wait…' : mode === 'login' ? 'Sign in' : 'Create account'}
        </button>
      </form>

      <p style={{ marginTop: 16, fontSize: 13.5, color: 'var(--ink-soft)' }}>
        {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
        <button
          className="link-btn"
          onClick={() => {
            setMode(mode === 'login' ? 'register' : 'login');
            setError('');
          }}
        >
          {mode === 'login' ? 'Register' : 'Sign in'}
        </button>
      </p>
    </div>
  );
}
