import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '@/services/api';
import Layout from '@/components/Layout';
import styles from './QRCode.module.css';

export default function QRCode() {
  const [qrData, setQrData]   = useState(null);
  const [error, setError]     = useState('');
  const [noProfile, setNoProfile] = useState(false);
  const [copied, setCopied]   = useState(false);

  useEffect(() => {
    api.get('/clinical-profile/qrcode')
      .then(({ data }) => setQrData(data))
      .catch(err => {
        if (err.response?.status === 404) setNoProfile(true);
        else setError(err.response?.data?.error || 'Erro ao carregar QR Code.');
      });
  }, []);

  function handleDownload() {
    const a = document.createElement('a');
    a.href = qrData.qr;
    a.download = 'medcard-qr.png';
    a.click();
  }

  function handlePrint() {
    window.print();
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(qrData.url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError('Não foi possível copiar o link.');
    }
  }

  return (
    <Layout>
      <h1 className={styles.heading}>QR Code</h1>
      <p className={styles.sub}>Compartilhe ou imprima seu cartão de saúde.</p>

      {error && <p className="ui-alert ui-alert--error">{error}</p>}

      {noProfile && (
        <p className="ui-alert ui-alert--info">
          Você ainda não tem um perfil clínico.{' '}
          <Link to="/perfil" className={styles.noticeLink}>Crie seu perfil</Link> para gerar o QR Code.
        </p>
      )}

      {qrData && (
        <div className={`${styles.card} ui-card`}>
          <div className={styles.qrFrame}>
            <img src={qrData.qr} alt="QR Code do seu perfil de saúde" className={styles.qrImage} />
          </div>

          <div className={styles.linkRow}>
            <span className={styles.url}>{qrData.url}</span>
            <button className={styles.copyBtn} onClick={handleCopy} aria-label="Copiar link público">
              {copied ? '✓ Copiado' : 'Copiar'}
            </button>
          </div>

          <div className={styles.actions}>
            <button className="ui-btn ui-btn--primary" onClick={handleDownload}>Baixar PNG</button>
            <button className="ui-btn ui-btn--secondary" onClick={handlePrint}>Imprimir</button>
          </div>
        </div>
      )}
    </Layout>
  );
}
