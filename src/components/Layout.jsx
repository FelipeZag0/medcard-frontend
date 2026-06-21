import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import Logo from './Logo';
import Footer from './Footer';
import styles from './Layout.module.css';

const icons = {
  inicio: 'M3 10.5 12 3l9 7.5M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5',
  perfil: 'M20 21a8 8 0 0 0-16 0M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z',
  qrcode: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h3v3h-3zM20 14v6M17 20h3',
  senha:  'M6 10V8a6 6 0 1 1 12 0v2M5 10h14a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1Z',
  conta:  'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z M19.4 13a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-2.82 1.17V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 7 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 2.6 14H2.5a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4 8.6a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6h.09A1.65 1.65 0 0 0 10 2.5V2a2 2 0 0 1 4 0v.09A1.65 1.65 0 0 0 15 4.6a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9h.1a2 2 0 0 1 0 4h-.1Z',
};

const NAV_LINKS = [
  { to: '/dashboard',     label: 'Início',        icon: 'inicio' },
  { to: '/perfil',        label: 'Perfil',        icon: 'perfil' },
  { to: '/qrcode',        label: 'QR Code',       icon: 'qrcode' },
  { to: '/senha-publica', label: 'Senha pública', icon: 'senha'  },
  { to: '/conta',         label: 'Conta',         icon: 'conta'  },
];

function Icon({ d }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

export default function Layout({ children }) {
  const [open, setOpen] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth > 820 : true
  );

  function closeOnMobile() {
    if (typeof window !== 'undefined' && window.innerWidth <= 820) setOpen(false);
  }

  return (
    <div className={`${styles.shell} ${open ? styles.shellOpen : ''}`}>
      {/* Backdrop (mobile, com sidebar aberta) */}
      <div
        className={`${styles.backdrop} ${open ? styles.backdropShow : ''}`}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />

      <aside className={`${styles.sidebar} ${open ? styles.sidebarOpen : ''}`}>
        <div className={styles.sidebarTop}>
          <NavLink to="/dashboard" onClick={closeOnMobile} className={styles.brandLink}>
            <Logo size={34} light />
          </NavLink>
        </div>
        <nav className={styles.nav}>
          {NAV_LINKS.map(({ to, label, icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={closeOnMobile}
              className={({ isActive }) => `${styles.link} ${isActive ? styles.linkActive : ''}`}
            >
              <Icon d={icons[icon]} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>

      <div className={styles.content}>
        <header className={styles.topbar}>
          <button
            className={styles.hamburger}
            onClick={() => setOpen(o => !o)}
            aria-label={open ? 'Recolher menu' : 'Expandir menu'}
            aria-expanded={open}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="2" strokeLinecap="round">
              <path d="M3 6h18M3 12h18M3 18h18" />
            </svg>
          </button>
          <div className={styles.topbarLogo}><Logo size={28} /></div>
        </header>

        <main className={styles.main}>{children}</main>
        <Footer />
      </div>
    </div>
  );
}
