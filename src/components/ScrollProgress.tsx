import { useEffect, useRef, useState } from 'react'
import { SHOW_CONTACT } from '../config'

/**
 * Progreso de lectura: una barra fina arriba + una "línea de ruta" fija al costado (solo escritorio)
 * con una parada por sección. La línea se llena con el scroll y la parada activa se resalta; cada parada
 * es un enlace a su sección. Así se siente que vamos avanzando por el recorrido.
 */
const STOPS = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'problema', label: 'El problema' },
  { id: 'aportes', label: 'Tres aportes' },
  { id: 'solucion', label: 'La solución' },
  { id: 'propuesta', label: 'La propuesta' },
  ...(SHOW_CONTACT ? [{ id: 'contacto', label: 'Contacto' }] : []),
]

export function ScrollProgress() {
  const [overall, setOverall] = useState(0) // 0..1 de toda la página (barra superior)
  const [route, setRoute] = useState(0) // 0..1 sobre las paradas (línea lateral)
  const [active, setActive] = useState(0)
  const [visible, setVisible] = useState(false)
  const raf = useRef(0)

  useEffect(() => {
    const compute = () => {
      raf.current = 0
      const y = window.scrollY
      const vh = window.innerHeight
      const max = document.documentElement.scrollHeight - vh
      setOverall(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0)
      setVisible(y > 80)

      // Posición de cada sección (en coordenadas de documento)
      const tops = STOPS.map(({ id }) => {
        const el = document.getElementById(id)
        return el ? el.getBoundingClientRect().top + y : Number.POSITIVE_INFINITY
      })
      const probe = y + vh * 0.4 // punto de lectura: 40 % de la pantalla
      let i = 0
      for (let k = 0; k < tops.length; k++) if (tops[k] <= probe) i = k
      const next = tops[i + 1]
      const t = Number.isFinite(next) ? Math.min(1, Math.max(0, (probe - tops[i]) / (next - tops[i]))) : 1
      setActive(i)
      setRoute(STOPS.length > 1 ? Math.min(1, (i + t) / (STOPS.length - 1)) : 0)
    }
    const onScroll = () => {
      if (!raf.current) raf.current = requestAnimationFrame(compute)
    }
    compute()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf.current) cancelAnimationFrame(raf.current)
    }
  }, [])

  return (
    <>
      <div className="sp__bar" aria-hidden="true">
        <span style={{ transform: `scaleX(${overall})` }} />
      </div>

      <nav className={`sp__route ${visible ? 'sp__route--on' : ''}`} aria-label="Progreso de la página">
        <div className="sp__track" aria-hidden="true">
          <span style={{ transform: `scaleY(${route})` }} />
        </div>
        <ul>
          {STOPS.map((s, i) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                className={i < active ? 'is-past' : i === active ? 'is-active' : ''}
                aria-current={i === active ? 'location' : undefined}
              >
                <span className="sp__label">{s.label}</span>
                <span className="sp__dot" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  )
}
