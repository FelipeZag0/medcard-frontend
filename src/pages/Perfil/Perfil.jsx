import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import api from '@/services/api';
import Layout from '@/components/Layout';
import styles from './Perfil.module.css';

const CLINICAL_FIELDS = [
  { key: 'gender',            label: 'Sexo',                  type: 'select' },
  { key: 'blood_type',        label: 'Tipo sanguíneo',        type: 'select' },
  { key: 'emergency_contact', label: 'Contato de emergência', type: 'text' },
  { key: 'allergies',         label: 'Alergias',              type: 'textarea' },
  { key: 'medications',       label: 'Medicamentos em uso',   type: 'textarea' },
  { key: 'diseases',          label: 'Condições médicas',     type: 'textarea' },
  { key: 'surgeries',         label: 'Cirurgias anteriores',  type: 'textarea' },
];

const GENDER_OPTIONS   = ['Masculino', 'Feminino', 'Outro', 'Prefiro não informar'];
const BLOOD_OPTIONS    = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

const EMPTY_FORM = {
  gender: '', blood_type: '', emergency_contact: '',
  allergies: '', medications: '', diseases: '', surgeries: '',
  public_password: '',
};

function profileToForm(p) {
  return {
    gender:            p.gender            || '',
    blood_type:        p.blood_type        || '',
    emergency_contact: p.emergency_contact || '',
    allergies:         p.allergies         || '',
    medications:       p.medications       || '',
    diseases:          p.diseases          || '',
    surgeries:         p.surgeries         || '',
    public_password:   '',
  };
}

function FieldInput({ field, value, onChange }) {
  const { key, label, type } = field;
  if (type === 'select') {
    const opts = key === 'gender' ? GENDER_OPTIONS : BLOOD_OPTIONS;
    return (
      <>
        <label className={styles.label} htmlFor={key}>{label}</label>
        <select id={key} name={key} value={value} onChange={onChange} className={styles.select}>
          <option value="">— Selecione —</option>
          {opts.map(o => <option key={o} value={o}>{o}</option>)}
        </select>
      </>
    );
  }
  if (type === 'textarea') {
    return (
      <>
        <label className={styles.label} htmlFor={key}>{label}</label>
        <textarea id={key} name={key} value={value} onChange={onChange} className={styles.textarea} />
      </>
    );
  }
  return (
    <>
      <label className={styles.label} htmlFor={key}>{label}</label>
      <input id={key} name={key} type="text" value={value} onChange={onChange} className={styles.input} />
    </>
  );
}

function ProfileView({ profile, onEdit }) {
  const allFields = [
    { label: 'Nome completo', value: `${profile.name} ${profile.surname}` },
    ...CLINICAL_FIELDS.map(f => ({ label: f.label, value: profile[f.key] })),
  ];
  return (
    <>
      <div className={styles.header}>
        <h1 className={styles.heading}>Perfil clínico</h1>
        <button className={styles.btnPrimary} onClick={onEdit}>Editar</button>
      </div>
      <dl className={styles.fields}>
        {allFields.map(({ label, value }) => (
          <div key={label} className={styles.field}>
            <dt className={styles.fieldLabel}>{label}</dt>
            <dd className={styles.fieldValue}>{value || <span className={styles.empty}>Não informado</span>}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}

function ProfileForm({ mode, form, submitting, error, onChange, onSubmit, onCancel }) {
  const isCreate = mode === 'create';
  return (
    <>
      <div className={styles.header}>
        <h1 className={styles.heading}>{isCreate ? 'Criar perfil clínico' : 'Editar perfil clínico'}</h1>
      </div>
      {isCreate && (
        <p className={styles.notice}>
          Você ainda não tem um perfil clínico. Preencha os campos abaixo para criá-lo.
          Todos os campos são opcionais, exceto a senha de acesso público.
        </p>
      )}
      <form onSubmit={onSubmit} className={styles.form} noValidate>
        {error && <p className={styles.error} role="alert">{error}</p>}
        {CLINICAL_FIELDS.map(field => (
          <FieldInput key={field.key} field={field} value={form[field.key]} onChange={onChange} />
        ))}
        {isCreate && (
          <>
            <label className={styles.label} htmlFor="public_password">Senha de acesso público</label>
            <input
              id="public_password" name="public_password" type="password"
              value={form.public_password} onChange={onChange}
              className={styles.input} required minLength={4}
            />
            <span className={styles.hint}>Mínimo 4 caracteres. Usada por quem acessar seu QR Code.</span>
          </>
        )}
        <div className={styles.formActions}>
          <button type="submit" className={styles.btnPrimary} disabled={submitting}>
            {submitting ? 'Salvando…' : 'Salvar'}
          </button>
          {!isCreate && (
            <button type="button" className={styles.btnSecondary} onClick={onCancel}>
              Cancelar
            </button>
          )}
        </div>
      </form>
    </>
  );
}

export default function Perfil() {
  const { user } = useAuth();
  const [profile, setProfile]     = useState(null);
  const [mode, setMode]           = useState('loading');
  const [form, setForm]           = useState(EMPTY_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError]         = useState('');

  useEffect(() => {
    api.get('/clinical-profile')
      .then(({ data }) => { setProfile(data); setMode('view'); })
      .catch(err => {
        if (err.response?.status === 404) setMode('create');
        else { setError(err.response?.data?.error || 'Erro ao carregar perfil.'); setMode('error'); }
      });
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  }

  function startEdit() {
    setForm(profileToForm(profile));
    setError('');
    setMode('edit');
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (mode === 'create' && form.public_password.length < 4) {
      setError('A senha pública deve ter no mínimo 4 caracteres.');
      return;
    }

    setSubmitting(true);
    try {
      const body = { ...form };
      if (mode === 'edit') delete body.public_password;

      const { data } = mode === 'create'
        ? await api.post('/clinical-profile', body)
        : await api.put('/clinical-profile', body);

      // POST não retorna name/surname; GET retorna. Injeta do AuthContext na criação.
      setProfile(prev =>
        mode === 'create'
          ? { name: user.name, surname: user.surname, ...data }
          : { ...prev, ...data }
      );
      setMode('view');
    } catch (err) {
      setError(err.response?.data?.error || 'Erro ao salvar perfil.');
    } finally {
      setSubmitting(false);
    }
  }

  if (mode === 'loading') return <Layout><p>Carregando…</p></Layout>;
  if (mode === 'error')  return <Layout><p className={styles.error}>{error}</p></Layout>;

  return (
    <Layout>
      {mode === 'view' && (
        <ProfileView profile={profile} onEdit={startEdit} />
      )}
      {(mode === 'create' || mode === 'edit') && (
        <ProfileForm
          mode={mode}
          form={form}
          submitting={submitting}
          error={error}
          onChange={handleChange}
          onSubmit={handleSubmit}
          onCancel={() => { setMode('view'); setError(''); }}
        />
      )}
    </Layout>
  );
}
