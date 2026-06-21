import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import api from '@/services/api';
import Layout from '@/components/Layout';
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

  return (
    <Layout>
      <h1 className={styles.heading}>Conta</h1>

      <div className={styles.section}>
        <p className={styles.sectionTitle}>Dados da conta</p>
        <p className={styles.userInfo}>
          <strong>{user?.name} {user?.surname}</strong><br />
          {user?.email}
        </p>
      </div>

      <div className={styles.section}>
        <p className={styles.sectionTitle}>Sessão</p>
        <p className={styles.sectionDesc}>Encerra sua sessão neste dispositivo.</p>
        <button className={styles.btnSecondary} onClick={handleLogout}>
          Sair da conta
        </button>
      </div>

      <div className={styles.section}>
        <p className={styles.sectionTitle}>Excluir conta</p>
        <p className={styles.sectionDesc}>
          Remove permanentemente sua conta e todas as informações clínicas. Essa ação não pode ser desfeita.
        </p>
        {!confirming ? (
          <button className={styles.btnDanger} onClick={() => setConfirming(true)}>
            Excluir conta
          </button>
        ) : (
          <>
            <p className={styles.confirmBox}>
              Tem certeza? Sua conta e todo o histórico clínico serão excluídos permanentemente.
            </p>
            <div className={styles.confirmActions}>
              <button
                className={styles.btnDanger}
                onClick={handleDelete}
                disabled={deleting}
              >
                {deleting ? 'Excluindo…' : 'Confirmar exclusão'}
              </button>
              <button
                className={styles.btnSecondary}
                onClick={() => { setConfirming(false); setDeleteError(''); }}
                disabled={deleting}
              >
                Cancelar
              </button>
            </div>
            {deleteError && <p className={styles.error}>{deleteError}</p>}
          </>
        )}
      </div>
    </Layout>
  );
}
