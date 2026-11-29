import { useEffect, useRef, useState, type ComponentType, type ReactNode } from 'react'
import { ExpandModal } from './ExpandModal'
import { SourcesWidget, ReportWidget, BunchingWidget, ConsentWidget, CrowdWidget } from './solution/Widgets'
import '../styles/solution.css'

type Item = {
  tag: string
  title: string
  text: string
  long: string
  note: string
  accent: 'teal' | 'amber'
  Icon: () => ReactNode
  Widget: ComponentType
}

const IconData = () => (
  <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
    <path d="M40 12 L68 26 L40 40 L12 26 Z" />
    <path d="M12 38 L40 52 L68 38" />
    <path d="M12 50 L40 64 L68 50" />
  </svg>
)
const IconPhone = () => (
  <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
    <rect x="24" y="8" width="32" height="64" rx="8" />
    <path d="M34 16 H46" />
    <path d="M30 56 C36 44 44 52 50 36" />
    <circle cx="50" cy="34" r="3" fill="currentColor" />
  </svg>
)
const IconBars = () => (
  <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
    <path d="M12 68 H68" />
    <rect x="18" y="38" width="10" height="24" rx="2" />
    <rect x="35" y="22" width="10" height="40" rx="2" />
    <rect x="52" y="30" width="10" height="32" rx="2" />
  </svg>
)
const IconWallet = () => (
  <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
    <rect x="10" y="22" width="60" height="42" rx="8" />
    <path d="M10 34 H70" />
    <circle cx="56" cy="50" r="4" fill="currentColor" />
    <path d="M18 22 L50 12" />
  </svg>
)
const IconPeople = () => (
  <svg viewBox="0 0 80 80" fill="none" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
    <circle cx="26" cy="26" r="8" />
    <circle cx="54" cy="26" r="8" />
    <path d="M14 66 V60 C14 48 38 48 38 60 V66" />
    <path d="M42 66 V60 C42 48 66 48 66 60 V66" />
  </svg>
)

const items: Item[] = [
  {
    tag: 'Capa 1',
    title: 'Datos',
    text: 'Un feed GTFS y GTFS-Realtime abierto, con API.',
    long: 'La capa que hoy no existe: un feed GTFS y GTFS-Realtime abierto y una API. Para saber dónde va cada bus, TRAZO prioriza el GPS oficial; si falta, usa la ubicación compartida por usuarios y, como último recurso, los horarios. Está preparada para sumar la Línea 3 y el teleférico como nuevas agencias.',
    note: 'Una sola API alimenta la app y el feed público.',
    accent: 'teal',
    Icon: IconData,
    Widget: SourcesWidget,
  },
  {
    tag: 'Capa 2',
    title: 'Pasajero',
    text: 'Planificador, tiempos de llegada y reportes confirmados.',
    long: 'Una app con planificador Metro + MiBus, tiempos de llegada, alertas y reportes ciudadanos confirmados. Un reporte pasa a “confirmado” al cruzarlo con el GPS y las validaciones; entonces el planificador recalcula y tú decides si cambias de ruta.',
    note: 'TRAZO no redirige buses: informa y recalcula.',
    accent: 'teal',
    Icon: IconPhone,
    Widget: ReportWidget,
  },
  {
    tag: 'Capa 3',
    title: 'Coordinación',
    text: 'Regularidad y huecos de frecuencia para operador y ATTT.',
    long: 'Indicadores de regularidad, huecos de frecuencia y agrupamiento de buses para el operador y la ATTT, en un tablero multioperador. Depende del SAE: si existe, solo hay tablero ATTT; si no, también una vista del operador. En el MVP va con datos simulados.',
    note: 'Beneficia a operador y ATTT.',
    accent: 'teal',
    Icon: IconBars,
    Widget: BunchingWidget,
  },
  {
    tag: 'Extensión A',
    title: 'Recarga digital y aviso de saldo',
    text: 'Te avisamos antes del torniquete y te llevamos a recargar.',
    long: 'Agregas tu tarjeta con tu consentimiento, ves tu saldo y recibes un aviso de saldo bajo con un botón “Recargar” que abre tu banca o un punto de recarga, más un mapa de puntos (incluidos los de efectivo) y una guía neutral. TRAZO no procesa pagos ni guarda dinero.',
    note: 'Para que quien recarga en efectivo dé un primer paso digital, neutral entre bancos y billeteras.',
    accent: 'amber',
    Icon: IconWallet,
    Widget: ConsentWidget,
  },
  {
    tag: 'Extensión B',
    title: 'Flujo en estaciones',
    text: 'Conteo anónimo entre teléfonos, sin hardware nuevo.',
    long: 'Etapa 1 (en el MVP): conteo anónimo por Bluetooth (BLE) entre teléfonos, sin hardware nuevo, con identificadores rotativos; solo se guarda el total por minuto. Así TRAZO puede recomendar, por ejemplo, “andén 2 muy lleno”. La etapa 2 (fase 2) usaría balizas BLE/UWB.',
    note: 'TRAZO solo recomienda; Metro y SONDA deciden sobre los torniquetes.',
    accent: 'amber',
    Icon: IconPeople,
    Widget: CrowdWidget,
  },
]

export function Solution() {
  const [open, setOpen] = useState<number | null>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLElement | null)[]>([])
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = gridRef.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setInView(true), { threshold: 0.12 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section id="solucion" className="section section--paper solution" aria-labelledby="solution-title">
      <div className="container container--wide">
        <p className="eyebrow" style={{ color: 'color-mix(in srgb, var(--outback) 68%, var(--ink))' }}>La solución</p>
        <h2 id="solution-title">Tres capas y dos extensiones.</h2>
        <p className="solution__lead">
          TRAZO no cobra, no despacha, no vende pasajes ni procesa pagos. Entrega información verificada a pasajero,
          operador y ATTT. Toca una pieza para verla en acción.
        </p>

        <div ref={gridRef} className={`sgrid ${inView ? 'sgrid--in' : ''}`}>
          {items.map((it, i) => (
            <button
              type="button"
              key={it.title}
              ref={(el) => {
                cardRefs.current[i] = el
              }}
              className={`scard scard--${it.accent} ${i >= 3 ? 'scard--wide' : ''}`}
              style={{ ['--k' as string]: i }}
              aria-haspopup="dialog"
              onClick={() => setOpen(i)}
              onPointerMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect()
                e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
                e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
              }}
            >
              <span className="scard__glow" aria-hidden="true" />
              <span className="scard__icon" aria-hidden="true">
                <it.Icon />
              </span>
              <span className="scard__body">
                <span className="scard__tag">{it.tag}</span>
                <strong className="scard__title">{it.title}</strong>
                <span className="scard__text">{it.text}</span>
                <span className="scard__more">
                  Explorar <i aria-hidden="true">+</i>
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <ExpandModal
        index={open}
        setIndex={setOpen}
        cardRefs={cardRefs}
        total={items.length}
        getContent={(i) => {
          const it = items[i]
          return {
            media: (
              <div className={`sart sart--${it.accent}`} aria-hidden="true">
                <span className="sart__ring" />
                <span className="sart__ring sart__ring--2" />
                <span className="sart__icon">
                  <it.Icon />
                </span>
                <span className="sart__tag">{it.tag}</span>
              </div>
            ),
            eyebrow: `${it.tag} · ${i + 1} de ${items.length}`,
            title: it.title,
            content: (
              <>
                <p>{it.long}</p>
                <it.Widget />
                <p className="modal__solution">{it.note}</p>
              </>
            ),
          }
        }}
      />
    </section>
  )
}
