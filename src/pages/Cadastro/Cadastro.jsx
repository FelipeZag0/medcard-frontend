import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import api from '@/services/api';
import AuthShell from '@/components/AuthShell';
import PasswordInput from '@/components/PasswordInput';
import Spinner from '@/components/Spinner';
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

// Força de senha (apenas visual; não altera regras de envio).
function passwordStrength(pw) {
  if (!pw) return { score: 0, label: '', cls: '' };
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++;
  if (/\d/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  const map = [
    { label: 'Muito fraca', cls: 'weak' },
    { label: 'Fraca', cls: 'weak' },
    { label: 'Razoável', cls: 'medium' },
    { label: 'Boa', cls: 'good' },
    { label: 'Forte', cls: 'strong' },
  ];
  return { score, ...map[score] };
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

  const strength = passwordStrength(form.password);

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
    <AuthShell>
      <h1 className={styles.title}>Criar conta</h1>
      <p className={styles.subtitle}>Leva menos de um minuto.</p>

      <form onSubmit={handleSubmit} className={styles.form} noValidate>
        {serverError && <p className="ui-alert ui-alert--error" role="alert">{serverError}</p>}

        <div className="ui-field">
          <label className="ui-label" htmlFor="name">Nome</label>
          <input
            id="name" name="name" type="text" autoFocus
            placeholder="Digite seu nome"
            value={form.name} onChange={handleChange}
            className="ui-input" aria-invalid={!!fieldErrors.name} required
          />
          {fieldErrors.name && <span className="ui-field-error">{fieldErrors.name}</span>}
        </div>

        <div className="ui-field">
          <label className="ui-label" htmlFor="surname">Sobrenome</label>
          <input
            id="surname" name="surname" type="text"
            placeholder="Digite seu sobrenome"
            value={form.surname} onChange={handleChange}
            className="ui-input" aria-invalid={!!fieldErrors.surname} required
          />
          {fieldErrors.surname && <span className="ui-field-error">{fieldErrors.surname}</span>}
        </div>

        <div className="ui-field">
          <label className="ui-label" htmlFor="email">E-mail</label>
          <input
            id="email" name="email" type="email"
            placeholder="seu@email.com"
            value={form.email} onChange={handleChange}
            className="ui-input" aria-invalid={!!fieldErrors.email}
            required autoComplete="email"
          />
          {fieldErrors.email && <span className="ui-field-error">{fieldErrors.email}</span>}
        </div>

        <div className="ui-field">
          <label className="ui-label" htmlFor="password">Senha</label>
          <PasswordInput
            id="password" name="password"
            placeholder="Mínimo 8 caracteres"
            value={form.password} onChange={handleChange}
            aria-invalid={!!fieldErrors.password}
            required autoComplete="new-password"
          />
          {form.password && (
            <div className={styles.strength} aria-hidden="true">
              <div className={styles.bars}>
                {[1, 2, 3, 4].map(i => (
                  <span
                    key={i}
                    className={`${styles.bar} ${i <= strength.score ? styles[strength.cls] : ''}`}
                  />
                ))}
              </div>
              <span className={styles.strengthLabel}>{strength.label}</span>
            </div>
          )}
          {fieldErrors.password && <span className="ui-field-error">{fieldErrors.password}</span>}
        </div>

        <button type="submit" className="ui-btn ui-btn--primary ui-btn--block" disabled={submitting}>
          {submitting ? <Spinner label="Criando conta…" /> : 'Criar conta'}
        </button>
      </form>

      <p className={styles.footer}>
        Já tem conta? <Link to="/login">Entrar</Link>
      </p>
    </AuthShell>
  );
}
