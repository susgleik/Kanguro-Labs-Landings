/** Logo PROVISIONAL: monograma K con arco de salto. Reemplazar por el definitivo. */
export function LogoMark({ size = 48 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" role="img" aria-label="Kanguro Labs">
      <path d="M16 18 V56" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
      <path d="M50 24 L26 40 L52 58" stroke="currentColor" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      {/* arco de salto */}
      <path d="M6 30 Q30 -8 58 12" stroke="var(--outback)" strokeWidth="4" strokeLinecap="round" />
      <circle cx="58" cy="12" r="4" fill="var(--volt)" />
    </svg>
  )
}

export function Logo({ size = 40 }: { size?: number }) {
  return (
    <span className="logo">
      <LogoMark size={size} />
      <span className="logo__word">
        KANGURO<span className="logo__labs"> LABS</span>
      </span>
    </span>
  )
}
