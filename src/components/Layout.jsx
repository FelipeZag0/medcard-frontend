import { NavLink } from 'react-router-dom';
import styles from './Layout.module.css';

const NAV_LINKS = [
  { to: '/dashboard',     label: 'Início' },
  { to: '/perfil',        label: 'Perfil' },
  { to: '/qrcode',        label: 'QR Code' },
  { to: '/senha-publica', label: 'Senha pública' },
  { to: '/conta',         label: 'Conta' },
];

export default function Layout({ children }) {
  return (
    <div className={styles.shell}>
      <nav className={styles.nav}>
        <NavLink to="/dashboard" className={styles.brand}>MedCard</NavLink>
        {NAV_LINKS.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) => isActive ? styles.linkActive : styles.link}
          >
            {label}
          </NavLink>
        ))}
      </nav>
      <main className={styles.main}>{children}</main>
    </div>
  );
}
