import { useEffect, useState } from 'react'

/**
 * Maqueta de teléfono PROVISIONAL con pantallas de TRAZO (ETA / alerta / saldo). Datos ilustrativos.
 * Con `live` cada pantalla corre su propia animación (solo si no hay prefers-reduced-motion).
 */
type Screen = 'eta' | 'alert' | 'saldo'

export function PhoneMock({ screen = 'eta', live = false }: { screen?: Screen; live?: boolean }) {
  const [m, setM] = useState(6)

  // ETA: cuenta regresiva en bucle (6 → 1 → "Llegando" → 6)
  useEffect(() => {
    if (screen !== 'eta' || !live) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setM((v) => (v <= 1 ? 6 : v - 1)), 1400)
    return () => clearInterval(id)
  }, [screen, live])

  return (
    <div
      className={`phone ${live ? 'phone--live' : ''}`}
      role="img"
      aria-label={`Maqueta de la app TRAZO: ${screen}`}
    >
      <div className="phone__notch" />
      <div className="phone__screen">
        <p className="phone__brand">TRAZO</p>
        {screen === 'eta' && (
          <>
            <p className="phone__label">Tu bus llega en</p>
            <p className={`phone__big ${m === 1 ? 'phone__big--sm' : ''}`}>{m === 1 ? 'Llegando' : `${m} min`}</p>
            <p className="phone__muted">Ruta ilustrativa · simulación</p>
            <div className="phone__bar">
              <span style={{ width: `${((7 - m) / 6) * 100}%` }} />
            </div>
          </>
        )}
        {screen === 'alert' && (
          <>
            <p className="phone__label">Alerta en tu ruta</p>
            <p className="phone__big phone__big--sm">Servicio alterado</p>
            <svg className="phone__map" viewBox="0 0 180 90" fill="none" aria-hidden="true">
              <path className="phone__route phone__route--bad" d="M10 70 C50 70 60 30 100 30 S150 20 170 20" />
              <path className="phone__route phone__route--alt" pathLength={1} d="M10 70 C40 86 90 86 122 60 S160 42 170 20" />
              <circle className="phone__stop" cx="10" cy="70" r="5" />
              <circle className="phone__stop phone__stop--end" cx="170" cy="20" r="5" />
              <g className="phone__x" stroke="var(--sunrise)" strokeWidth="3" strokeLinecap="round">
                <path d="M94 24 L106 36" />
                <path d="M106 24 L94 36" />
              </g>
            </svg>
            <span className="phone__btn">Ver alterna</span>
          </>
        )}
        {screen === 'saldo' && (
          <>
            <p className="phone__label">Saldo bajo</p>
            <p className="phone__big phone__big--warn">$0.85</p>
            <p className="phone__muted">Recarga antes del torniquete.</p>
            <span className="phone__btn">Recargar</span>
          </>
        )}
      </div>
    </div>
  )
}
