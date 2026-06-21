import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import api from '@/services/api';
import styles from './Cadastro.module.css';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate({ name, surname, email, password }) {
  const errs = {};
  if (!name.trim())           errs.name     = 'Nome é obrigatório.';
  if (!surname.trim())        errs.surname  = 'Sobrenome é obrigatório.';
  if (!email.trim())          errs.email    = 'E-mail é obrigatório.';
  else if (!EMAIL_RE.test(email)) errs.email = 'E-mail inválido.';
  if (!password)              errs.password = 'Senha é obrigatória.';
  else if (password.length < 8)  errs.password = 'Senha deve ter no mínimo 8 caracteres.';
  return errs;
}

export default function Cadastro() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', surname: '', email: '', password: '' });
  const [fieldErrors, setFieldErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (loading) return null;
  if (user) return <Navigate to="/dashboard" replace />;

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    if (fieldErrors[name]) setFieldErrors(prev => ({ ...prev, [name]: '' }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError('');
    const errs = validate(form);
    if (Object.keys(errs).length > 0) { setFieldErrors(errs); return; }
    setSubmitting(true);
    try {
      await api.post('/auth/register', form);
      navigate('/login', { state: { registered: true } });
    } catch (err) {
      setServerError(err.response?.data?.error || 'Erro ao criar conta.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <h1 className={styles.title}>Criar conta</h1>

        <form onSubmit={handleSubmit} className={styles.form} noValidate>
          {serverError && <p className={styles.error} role="alert">{serverError}</p>}

          <label className={styles.label} htmlFor="name">Nome</label>
          <input
            id="name" name="name" type="text"
            value={form.name} onChange={handleChange}
            className={styles.input}
            aria-invalid={!!fieldErrors.name}
            required
          />
          {fieldErrors.name && <span className={styles.fieldError}>{fieldErrors.name}</span>}

          <label className={styles.label} htmlFor="surname">Sobrenome</label>
          <input
            id="surname" name="surname" type="text"
            value={form.surname} onChange={handleChange}
            className={styles.input}
            aria-invalid={!!fieldErrors.surname}
            required
          />
          {fieldErrors.surname && <span className={styles.fieldError}>{fieldErrors.surname}</span>}

          <label className={styles.label} htmlFor="email">E-mail</label>
          <input
            id="email" name="email" type="email"
            value={form.email} onChange={handleChange}
            className={styles.input}
            aria-invalid={!!fieldErrors.email}
            required autoComplete="email"
          />
          {fieldErrors.email && <span className={styles.fieldError}>{fieldErrors.email}</span>}

          <label className={styles.label} htmlFor="password">Senha</label>
          <input
            id="password" name="password" type="password"
            value={form.password} onChange={handleChange}
            className={styles.input}
            aria-invalid={!!fieldErrors.password}
            required autoComplete="new-password"
          />
          {fieldErrors.password && <span className={styles.fieldError}>{fieldErrors.password}</span>}

          <button type="submit" className={styles.btnPrimary} disabled={submitting}>
            {submitting ? 'Criando conta…' : 'Criar conta'}
          </button>
        </form>

        <p className={styles.footer}>
          Já tem conta? <Link to="/login">Entrar</Link>
        </p>
      </div>
    </div>
  );
}
