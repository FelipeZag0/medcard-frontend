import { useState } from 'react';
import api from '@/services/api';
import Layout from '@/components/Layout';
import styles from './SenhaPublica.module.css';

export default function SenhaPublica() {
  const [form, setForm]           = useState({ public_password: '', confirm: '' });
  const [fieldErrors, setFieldErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [success, setSuccess]     = useState(false);
  const [submitting, setSubmitting] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    if (fieldErrors[name]) setFieldErrors(prev => ({ ...prev, [name]: '' }));
    setSuccess(false);
  }

  function validate() {
    const errs = {};
    if (form.public_password.length < 4)
      errs.public_password = 'A senha deve ter no mínimo 4 caracteres.';
    if (form.confirm !== form.public_password)
      errs.confirm = 'As senhas não coincidem.';
    return errs;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError('');
    setSuccess(false);
    const errs = validate();
    if (Object.keys(errs).length > 0) { setFieldErrors(errs); return; }
    setSubmitting(true);
    try {
      await api.put('/clinical-profile/public-password', { public_password: form.public_password });
      setSuccess(true);
      setForm({ public_password: '', confirm: '' });
    } catch (err) {
      setServerError(err.response?.data?.error || 'Erro ao alterar senha.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Layout>
      <h1 className={styles.heading}>Senha pública</h1>
      <p className={styles.sub}>
        Defina a senha que será usada por quem acessar seu QR Code para visualizar seu perfil.
      </p>

      {success && <p className={styles.success}>Senha alterada com sucesso!</p>}

      <form onSubmit={handleSubmit} className={styles.form} noValidate>
        {serverError && <p className={styles.error} role="alert">{serverError}</p>}

        <label className={styles.label} htmlFor="public_password">Nova senha</label>
        <input
          id="public_password" name="public_password" type="password"
          value={form.public_password} onChange={handleChange}
          className={styles.input}
          aria-invalid={!!fieldErrors.public_password}
          required minLength={4}
        />
        {fieldErrors.public_password
          ? <span className={styles.fieldError}>{fieldErrors.public_password}</span>
          : <span className={styles.hint}>Mínimo 4 caracteres.</span>
        }

        <label className={styles.label} htmlFor="confirm">Confirmar nova senha</label>
        <input
          id="confirm" name="confirm" type="password"
          value={form.confirm} onChange={handleChange}
          className={styles.input}
          aria-invalid={!!fieldErrors.confirm}
          required
        />
        {fieldErrors.confirm && <span className={styles.fieldError}>{fieldErrors.confirm}</span>}

        <button type="submit" className={styles.btnPrimary} disabled={submitting}>
          {submitting ? 'Salvando…' : 'Alterar senha'}
        </button>
      </form>
    </Layout>
  );
}
