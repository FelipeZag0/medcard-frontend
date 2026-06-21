import { useState } from 'react';
import api from '@/services/api';
import Layout from '@/components/Layout';
import PasswordInput from '@/components/PasswordInput';
import Spinner from '@/components/Spinner';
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

      {success && <p className="ui-alert ui-alert--success" style={{ marginBottom: '1rem' }}>Senha alterada com sucesso!</p>}

      <form onSubmit={handleSubmit} className={styles.form} noValidate>
        {serverError && <p className="ui-alert ui-alert--error" role="alert">{serverError}</p>}

        <div className="ui-field">
          <label className="ui-label" htmlFor="public_password">Nova senha</label>
          <PasswordInput
            id="public_password" name="public_password"
            placeholder="Mínimo 4 caracteres"
            value={form.public_password} onChange={handleChange}
            aria-invalid={!!fieldErrors.public_password}
            required minLength={4}
          />
          {fieldErrors.public_password
            ? <span className="ui-field-error">{fieldErrors.public_password}</span>
            : <span className="ui-hint">Diferente da sua senha de login.</span>
          }
        </div>

        <div className="ui-field">
          <label className="ui-label" htmlFor="confirm">Confirmar nova senha</label>
          <PasswordInput
            id="confirm" name="confirm"
            placeholder="Repita a nova senha"
            value={form.confirm} onChange={handleChange}
            aria-invalid={!!fieldErrors.confirm}
            required
          />
          {fieldErrors.confirm && <span className="ui-field-error">{fieldErrors.confirm}</span>}
        </div>

        <button type="submit" className="ui-btn ui-btn--primary" disabled={submitting}>
          {submitting ? <Spinner label="Salvando…" /> : 'Alterar senha'}
        </button>
      </form>
    </Layout>
  );
}
