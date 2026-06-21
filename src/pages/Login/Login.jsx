import { useState } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import AuthShell from '@/components/AuthShell';
import PasswordInput from '@/components/PasswordInput';
import Spinner from '@/components/Spinner';
import styles from './Login.module.css';

export default function Login() {
  const { login, user, loading } = useAuth();
  const location = useLocation();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (loading) return null;
  if (user) return <Navigate to="/dashboard" replace />;

  const registered = location.state?.registered;

  function handleChange(e) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await login(form.email, form.password);
    } catch (err) {
      setError(err.response?.data?.error || 'Erro ao fazer login.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthShell>
      <h1 className={styles.title}>Entrar</h1>
      <p className={styles.subtitle}>Acesse sua conta MedCard.</p>

      {registered && (
        <p className="ui-alert ui-alert--success">Conta criada com sucesso! Faça login.</p>
      )}

      <form onSubmit={handleSubmit} className={styles.form} noValidate>
        {error && <p className="ui-alert ui-alert--error" role="alert">{error}</p>}

        <div className="ui-field">
          <label className="ui-label" htmlFor="email">E-mail</label>
          <input
            id="email" name="email" type="email" autoFocus
            placeholder="seu@email.com"
            value={form.email} onChange={handleChange}
            className="ui-input" required autoComplete="email"
          />
        </div>

        <div className="ui-field">
          <label className="ui-label" htmlFor="password">Senha</label>
          <PasswordInput
            id="password" name="password"
            placeholder="Digite sua senha"
            value={form.password} onChange={handleChange}
            required autoComplete="current-password"
          />
        </div>

        <button type="submit" className="ui-btn ui-btn--primary ui-btn--block" disabled={submitting}>
          {submitting ? <Spinner label="Entrando…" /> : 'Entrar'}
        </button>
      </form>

      <p className={styles.footer}>
        Não tem conta? <Link to="/cadastro">Criar conta</Link>
      </p>
    </AuthShell>
  );
}
