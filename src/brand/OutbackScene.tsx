import { useEffect, useRef } from 'react'

/**
 * Fondo PROVISIONAL del hero: sol + dunas en capas (SVG/CSS) con parallax suave al mover el mouse.
 * Se reemplazará por imagen/video de Artlist; esto sirve de fallback y de maqueta de composición.
 */
export function OutbackScene() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const onMove = (e: PointerEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2
      const y = (e.clientY / window.innerHeight - 0.5) * 2
      el.style.setProperty('--mx', x.toFixed(3))
      el.style.setProperty('--my', y.toFixed(3))
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  return (
    <div className="scene" ref={ref} aria-hidden="true">
      <div className="scene__sun" />
      <svg className="scene__dune scene__dune--far" viewBox="0 0 1200 300" preserveAspectRatio="none">
        <path d="M0 220 C 200 140, 380 200, 600 170 S 1000 120, 1200 190 V300 H0Z" />
      </svg>
      <svg className="scene__dune scene__dune--mid" viewBox="0 0 1200 300" preserveAspectRatio="none">
        <path d="M0 240 C 260 180, 420 260, 700 220 S 1050 190, 1200 240 V300 H0Z" />
      </svg>
      <svg className="scene__dune scene__dune--near" viewBox="0 0 1200 300" preserveAspectRatio="none">
        <path d="M0 270 C 300 230, 520 290, 800 262 S 1100 250, 1200 275 V300 H0Z" />
      </svg>
      <div className="scene__grain" />
    </div>
  )
}
