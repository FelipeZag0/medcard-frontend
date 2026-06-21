import { useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '@/services/api';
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
    <div className={styles.page}>
      <div className={styles.card}>
        <span className={styles.badge}>Perfil de Saúde</span>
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
      </div>
    </div>
  );
}

export default function Public() {
  const { slug } = useParams();
  const [password, setPassword] = useState('');
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (profile) return <ProfileView profile={profile} />;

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

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <h1 className={styles.title}>Perfil de saúde</h1>
        <p className={styles.subtitle}>
          Digite a senha para visualizar as informações clínicas.
        </p>

        <form onSubmit={handleSubmit} className={styles.form} noValidate>
          {error && <p className={styles.error} role="alert">{error}</p>}

          <label className={styles.label} htmlFor="password">Senha de acesso</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            className={styles.input}
            required
            autoFocus
          />

          <button
            type="submit"
            className={styles.btnPrimary}
            disabled={submitting || !password}
          >
            {submitting ? 'Verificando…' : 'Acessar'}
          </button>
        </form>
      </div>
    </div>
  );
}
