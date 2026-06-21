import { Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import Layout from '@/components/Layout';
import styles from './Dashboard.module.css';

const CARDS = [
  { to: '/perfil',        title: 'Perfil clínico',  desc: 'Visualize e edite suas informações de saúde.', icon: 'M20 21a8 8 0 0 0-16 0M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z' },
  { to: '/qrcode',        title: 'QR Code',          desc: 'Gere e compartilhe seu cartão de saúde.',       icon: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h3v3h-3zM20 14v6M17 20h3' },
  { to: '/senha-publica', title: 'Senha pública',    desc: 'Altere a senha de acesso ao seu perfil.',       icon: 'M6 10V8a6 6 0 1 1 12 0v2M5 10h14a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1Z' },
  { to: '/conta',         title: 'Conta',            desc: 'Gerencie seus dados e acesso.',                 icon: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM4 21a8 8 0 0 1 16 0' },
];

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <Layout>
      <header className={styles.head}>
        <p className={styles.eyebrow}>Bem-vindo de volta</p>
        <h1 className={styles.heading}>Olá, {user?.name}! 👋</h1>
        <p className={styles.sub}>O que você gostaria de fazer hoje?</p>
      </header>

      <div className={styles.grid}>
        {CARDS.map(({ to, title, desc, icon }) => (
          <Link key={to} to={to} className={styles.card}>
            <span className={styles.cardIcon}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={icon} />
              </svg>
            </span>
            <span className={styles.cardTitle}>{title}</span>
            <span className={styles.cardDesc}>{desc}</span>
            <span className={styles.cardArrow} aria-hidden="true">→</span>
          </Link>
        ))}
      </div>
    </Layout>
  );
}
