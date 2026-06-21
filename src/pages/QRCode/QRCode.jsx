import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '@/services/api';
import Layout from '@/components/Layout';
import styles from './QRCode.module.css';

export default function QRCode() {
  const [qrData, setQrData]   = useState(null);
  const [error, setError]     = useState('');
  const [noProfile, setNoProfile] = useState(false);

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

  return (
    <Layout>
      <h1 className={styles.heading}>QR Code</h1>

      {error && <p className={styles.error}>{error}</p>}

      {noProfile && (
        <p className={styles.notice}>
          Você ainda não tem um perfil clínico.{' '}
          <Link to="/perfil" className={styles.noticeLink}>Crie seu perfil</Link> para gerar o QR Code.
        </p>
      )}

      {qrData && (
        <div className={styles.card}>
          <img src={qrData.qr} alt="QR Code do perfil" className={styles.qrImage} />
          <p className={styles.url}>{qrData.url}</p>
          <div className={styles.actions}>
            <button className={styles.btnPrimary} onClick={handleDownload}>Baixar</button>
            <button className={styles.btnSecondary} onClick={handlePrint}>Imprimir</button>
          </div>
        </div>
      )}
    </Layout>
  );
}
