import { Link } from 'react-router-dom';
import Logo from '@/components/Logo';
import Footer from '@/components/Footer';
import styles from './Landing.module.css';

export default function Landing() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Logo size={34} />
        <Link to="/login" className="ui-btn ui-btn--secondary">Entrar</Link>
      </header>

      <main className={styles.hero}>
        <div className={styles.mark}>
          <Logo size={84} withText={false} />
        </div>
        <span className={styles.badge}>Cartão de saúde digital</span>
        <h1 className={styles.title}>
          Suas informações clínicas de emergência,<br />
          a um <span className={styles.accent}>QR&nbsp;Code</span> de distância
        </h1>
        <p className={styles.subtitle}>
          O MedCard reúne seus dados de saúde — tipo sanguíneo, alergias, medicamentos
          e contatos — e gera um QR Code protegido por senha. Em uma emergência,
          quem socorre acessa o essencial em segundos.
        </p>
        <div className={styles.actions}>
          <Link to="/cadastro" className="ui-btn ui-btn--primary ui-btn--lg">Criar conta</Link>
          <Link to="/login" className="ui-btn ui-btn--ghost ui-btn--lg">Já tenho conta</Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
