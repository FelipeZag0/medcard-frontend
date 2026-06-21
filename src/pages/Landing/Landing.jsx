import { Link } from 'react-router-dom';
import styles from './Landing.module.css';

export default function Landing() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <span className={styles.logo}>MedCard</span>
        <Link to="/login" className={styles.btnSecondary}>Entrar</Link>
      </header>

      <main className={styles.hero}>
        <h1 className={styles.title}>Seu cartão de saúde digital</h1>
        <p className={styles.subtitle}>
          Compartilhe suas informações clínicas com segurança via QR Code.
          Acessível a qualquer momento, protegido por senha.
        </p>
        <div className={styles.actions}>
          <Link to="/cadastro" className={styles.btnPrimary}>Criar conta</Link>
          <Link to="/login" className={styles.btnSecondary}>Já tenho conta</Link>
        </div>
      </main>
    </div>
  );
}
