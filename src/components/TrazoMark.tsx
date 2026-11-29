/** Logo de TRAZO en SVG inline (colores de su identidad). El trazo se dibuja al montar. */
export function TrazoMark({ size = 56, onDark = true }: { size?: number; onDark?: boolean }) {
  const dot = onDark ? 'var(--paper)' : 'var(--trazo-navy)'
  return (
    <svg className="trazomark" width={size * 4.7} height={size} viewBox="0 0 300 64" role="img" aria-label="TRAZO">
      <path
        className="trazomark__path"
        pathLength={1}
        d="M10 50 C 20 50, 22 24, 32 24 S 44 14, 54 14"
        fill="none"
        stroke="var(--trazo-teal)"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <circle cx="10" cy="50" r="6" fill={dot} />
      <circle cx="32" cy="24" r="6" fill={dot} />
      <circle cx="54" cy="14" r="7" fill="var(--trazo-amber)" />
      <text x="80" y="46" fontFamily="Arial, Helvetica, sans-serif" fontSize="40" fontWeight="700" letterSpacing="5" fill={dot}>
        TRAZO
      </text>
    </svg>
  )
}
