import styles from './Footer.module.css';

/** Rodapé global discreto, presente em todas as telas. */
export default function Footer() {
  return (
    <footer className={styles.footer}>
      Desenvolvido por <strong>Felipe Zago</strong>
    </footer>
  );
}
