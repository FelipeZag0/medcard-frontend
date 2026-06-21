import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import api from '@/services/api';
import Layout from '@/components/Layout';
import Spinner from '@/components/Spinner';
import styles from './Conta.module.css';

export default function Conta() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [confirming, setConfirming]   = useState(false);
  const [deleting, setDeleting]       = useState(false);
  const [deleteError, setDeleteError] = useState('');

  async function handleLogout() {
    await logout();
    navigate('/', { replace: true });
  }

  async function handleDelete() {
    setDeleteError('');
    setDeleting(true);
    try {
      await api.delete('/account');
      await logout();
      navigate('/', { replace: true });
    } catch (err) {
      setDeleteError(err.response?.data?.error || 'Erro ao excluir conta.');
      setDeleting(false);
    }
  }

  const initials = `${user?.name?.[0] || ''}${user?.surname?.[0] || ''}`.toUpperCase();

  return (
    <Layout>
      <h1 className={styles.heading}>Conta</h1>

      <div className={`${styles.section} ui-card`}>
        <div className={styles.identity}>
          <span className={styles.avatar}>{initials}</span>
          <div>
            <p className={styles.name}>{user?.name} {user?.surname}</p>
            <p className={styles.email}>{user?.email}</p>
          </div>
        </div>
      </div>

      <div className={`${styles.section} ui-card`}>
        <p className={styles.sectionTitle}>Sessão</p>
        <p className={styles.sectionDesc}>Encerra sua sessão neste dispositivo.</p>
        <button className="ui-btn ui-btn--secondary" onClick={handleLogout}>
          Sair da conta
        </button>
      </div>

      <div className={`${styles.section} ${styles.danger} ui-card`}>
        <p className={styles.sectionTitle}>Excluir conta</p>
        <p className={styles.sectionDesc}>
          Remove permanentemente sua conta e todas as informações clínicas. Essa ação não pode ser desfeita.
        </p>
        {!confirming ? (
          <button className="ui-btn ui-btn--danger" onClick={() => setConfirming(true)}>
            Excluir conta
          </button>
        ) : (
          <>
            <p className={styles.confirmBox}>
              Tem certeza? Sua conta e todo o histórico clínico serão excluídos permanentemente.
            </p>
            <div className={styles.confirmActions}>
              <button
                className="ui-btn ui-btn--danger-solid"
                onClick={handleDelete}
                disabled={deleting}
              >
                {deleting ? <Spinner label="Excluindo…" /> : 'Confirmar exclusão'}
              </button>
              <button
                className="ui-btn ui-btn--ghost"
                onClick={() => { setConfirming(false); setDeleteError(''); }}
                disabled={deleting}
              >
                Cancelar
              </button>
            </div>
            {deleteError && <p className="ui-alert ui-alert--error" style={{ marginTop: '0.75rem' }}>{deleteError}</p>}
          </>
        )}
      </div>
    </Layout>
  );
}
