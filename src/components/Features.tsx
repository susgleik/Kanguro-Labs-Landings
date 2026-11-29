import { useEffect, useRef, useState } from 'react'
import { PhoneMock } from '../brand/PhoneMock'

const steps = [
  {
    screen: 'eta' as const,
    tag: 'Datos propios con respaldo',
    title: 'Tiempos de llegada',
    text: 'Sabes cuándo llega tu bus. Usamos el GPS oficial cuando exista, la ubicación compartida por otros usuarios y los horarios como respaldo.',
  },
  {
    screen: 'alert' as const,
    tag: 'Reportes confirmados + cambio de ruta',
    title: 'Alertas y ruta alterna',
    text: 'Un reporte se confirma al cruzarlo con GPS y validaciones. El planificador recalcula y tú decides si cambias de ruta.',
  },
  {
    screen: 'saldo' as const,
    tag: 'Recarga digital y aviso de saldo',
    title: 'Aviso de saldo',
    text: 'Te avisamos antes del torniquete y abrimos tu banca o un punto de recarga. TRAZO no procesa pagos ni guarda dinero.',
  },
]

export function Features() {
  const ref = useRef<HTMLElement>(null)
  const [seen, setSeen] = useState(false) // la ruta se dibuja una vez
  const [live, setLive] = useState(false) // los teléfonos animan solo en pantalla

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        setLive(e.isIntersecting)
        if (e.isIntersecting) setSeen(true)
      },
      { threshold: 0.2 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section
      id="aportes"
      ref={ref}
      className={`section section--paper features ${seen ? 'features--seen' : ''}`}
      aria-labelledby="features-title"
    >
      <div className="container">
        <header className="features__head">
          <p className="eyebrow" style={{ color: 'color-mix(in srgb, var(--outback) 68%, var(--ink))' }}>Tres aportes</p>
          <h2 id="features-title">Cada dolor tiene su respuesta.</h2>
          <p className="features__caption">Maquetas ilustrativas · datos simulados</p>
        </header>

        <div className="route">
          <span className="route__trunk" aria-hidden="true" />
          <div className="route__steps">
            {steps.map((s, i) => (
              <article className="step" key={s.title} style={{ ['--k' as string]: i }}>
                <span className="step__node" aria-hidden="true" />
                <p className="step__tag">{s.tag}</p>
                <h3>{s.title}</h3>
                <p className="step__text">{s.text}</p>
                <div className="step__phone">
                  <PhoneMock screen={s.screen} live={live} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
