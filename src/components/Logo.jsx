/**
 * Logo do MedCard — símbolo (cruz médica estilizada + traço de QR/cartão)
 * em SVG na cor primária, com wordmark opcional. Mesma versão em todas as telas.
 *
 * props:
 *  - size: lado do símbolo em px (default 36)
 *  - withText: exibe o wordmark "MedCard" (default true)
 *  - light: usa texto claro (para fundo escuro, ex.: sidebar)
 */
export default function Logo({ size = 36, withText = true, light = false }) {
  const fontSize = Math.round(size * 0.6);
  return (
    <span
      style={{ display: 'inline-flex', alignItems: 'center', gap: size * 0.3, userSelect: 'none' }}
      aria-label="MedCard"
    >
      <svg width={size} height={size} viewBox="0 0 40 40" fill="none" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="mc-grad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop stopColor="#13B3A0" />
            <stop offset="1" stopColor="#0B8273" />
          </linearGradient>
        </defs>
        {/* cartão arredondado */}
        <rect x="2" y="2" width="36" height="36" rx="11" fill="url(#mc-grad)" />
        {/* cruz médica */}
        <path
          d="M17 10.5h6a1.5 1.5 0 0 1 1.5 1.5v5h5a1.5 1.5 0 0 1 1.5 1.5v6a1.5 1.5 0 0 1-1.5 1.5h-5v5a1.5 1.5 0 0 1-1.5 1.5h-6a1.5 1.5 0 0 1-1.5-1.5v-5h-5A1.5 1.5 0 0 1 9 24.5v-6a1.5 1.5 0 0 1 1.5-1.5h5v-5a1.5 1.5 0 0 1 1.5-1.5Z"
          fill="#fff"
          fillOpacity="0.96"
        />
        {/* traço de QR (quadradinhos no canto) */}
        <rect x="27" y="27" width="3.2" height="3.2" rx="0.8" fill="#fff" fillOpacity="0.85" />
        <rect x="31" y="27" width="1.6" height="3.2" rx="0.6" fill="#fff" fillOpacity="0.55" />
        <rect x="27" y="31" width="3.2" height="1.6" rx="0.6" fill="#fff" fillOpacity="0.55" />
      </svg>
      {withText && (
        <span
          style={{
            fontSize,
            fontWeight: 700,
            letterSpacing: '-0.02em',
            color: light ? '#F2FAF8' : 'var(--clr-text)',
          }}
        >
          Med<span style={{ color: light ? '#5FE3D0' : 'var(--clr-primary)' }}>Card</span>
        </span>
      )}
    </span>
  );
}
