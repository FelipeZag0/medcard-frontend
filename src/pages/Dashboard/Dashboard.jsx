import { Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import Layout from '@/components/Layout';
import styles from './Dashboard.module.css';

const CARDS = [
  { to: '/perfil',        title: 'Perfil clínico',  desc: 'Visualize e edite suas informações de saúde.' },
  { to: '/qrcode',        title: 'QR Code',          desc: 'Gere e compartilhe seu cartão de saúde.' },
  { to: '/senha-publica', title: 'Senha pública',    desc: 'Altere a senha de acesso ao seu perfil.' },
  { to: '/conta',         title: 'Conta',            desc: 'Gerencie seus dados e acesso.' },
];

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <Layout>
      <h1 className={styles.heading}>Olá, {user?.name}!</h1>
      <p className={styles.sub}>O que deseja fazer hoje?</p>
      <div className={styles.grid}>
        {CARDS.map(({ to, title, desc }) => (
          <Link key={to} to={to} className={styles.card}>
            <span className={styles.cardTitle}>{title}</span>
            <span className={styles.cardDesc}>{desc}</span>
          </Link>
        ))}
      </div>
    </Layout>
  );
}
