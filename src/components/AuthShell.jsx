import { Link } from 'react-router-dom';
import Logo from './Logo';
import Footer from './Footer';
import styles from './AuthShell.module.css';

/**
 * Moldura das telas públicas de formulário (Cadastro, Login, Perfil público).
 * Logo no topo, cartão centralizado (children) e footer global.
 */
export default function AuthShell({ children }) {
  return (
    <div className={styles.page}>
      <header className={styles.top}>
        <Link to="/" className={styles.logoLink} aria-label="Ir para a página inicial">
          <Logo size={40} />
        </Link>
      </header>
      <main className={styles.main}>
        <div className={styles.card}>{children}</div>
      </main>
      <Footer />
    </div>
  );
}
