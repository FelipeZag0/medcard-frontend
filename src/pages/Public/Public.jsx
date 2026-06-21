import { useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '@/services/api';
import AuthShell from '@/components/AuthShell';
import PasswordInput from '@/components/PasswordInput';
import Spinner from '@/components/Spinner';
import styles from './Public.module.css';

const FIELDS = [
  { key: 'gender',            label: 'Sexo' },
  { key: 'blood_type',        label: 'Tipo sanguíneo' },
  { key: 'emergency_contact', label: 'Contato de emergência' },
  { key: 'allergies',         label: 'Alergias' },
  { key: 'medications',       label: 'Medicamentos em uso' },
  { key: 'diseases',          label: 'Condições médicas' },
  { key: 'surgeries',         label: 'Cirurgias anteriores' },
];

function ProfileView({ profile }) {
  return (
    <>
      <span className={styles.badge}>Perfil de saúde</span>
      <h1 className={styles.profileName}>{profile.name} {profile.surname}</h1>
      <dl className={styles.fields}>
        {FIELDS.map(({ key, label }) =>
          profile[key] ? (
            <div key={key} className={styles.field}>
              <dt className={styles.fieldLabel}>{label}</dt>
              <dd className={styles.fieldValue}>{profile[key]}</dd>
            </div>
          ) : null
        )}
      </dl>
    </>
  );
}

export default function Public() {
  const { slug } = useParams();
  const [password, setPassword] = useState('');
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const { data } = await api.post(`/public/${slug}`, { password });
      setProfile(data);
    } catch (err) {
      const status = err.response?.status;
      if (status === 404)      setError('Perfil não encontrado.');
      else if (status === 401) setError('Senha incorreta. Tente novamente.');
      else                     setError(err.response?.data?.error || 'Erro inesperado.');
    } finally {
      setSubmitting(false);
    }
  }

  if (profile) {
    return <AuthShell><ProfileView profile={profile} /></AuthShell>;
  }

  return (
    <AuthShell>
      <h1 className={styles.title}>Perfil de saúde</h1>
      <p className={styles.subtitle}>
        Digite a senha de acesso para visualizar as informações clínicas.
      </p>

      <form onSubmit={handleSubmit} className={styles.form} noValidate>
        {error && <p className="ui-alert ui-alert--error" role="alert">{error}</p>}

        <div className="ui-field">
          <label className="ui-label" htmlFor="password">Senha de acesso</label>
          <PasswordInput
            id="password" name="password" autoFocus
            placeholder="Digite a senha de acesso"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />
        </div>

        <button
          type="submit"
          className="ui-btn ui-btn--primary ui-btn--block"
          disabled={submitting || !password}
        >
          {submitting ? <Spinner label="Verificando…" /> : 'Acessar'}
        </button>
      </form>
    </AuthShell>
  );
}
