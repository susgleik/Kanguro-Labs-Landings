import { asset } from '../asset'
import { useEffect, useRef, useState, type ComponentType } from 'react'
import { FragmentedWidget, BalanceWidget, QueueWidget } from './problem/Widgets'
import { ExpandModal } from './ExpandModal'
import '../styles/problem.css'

type Scene = {
  img: string
  alt: string
  title: string
  text: string
  long: string
  solution: string
  Widget: ComponentType
}

const scenes: Scene[] = [
  {
    img: asset('media/trazo/c4-duda.jpg'),
    alt: 'Mujer mirando su teléfono en una parada, con gesto de duda',
    title: 'Esperar sin saber',
    text: 'Nadie te dice cuándo llega el bus.',
    long: 'Cada modo publica su información por su lado y no existe un feed GTFS oficial publicado (hay un dataset comunitario, Panatrans, por verificar). El resultado: sales a la parada sin saber cuándo pasa tu bus.',
    solution: 'TRAZO junta las fuentes en un solo feed GTFS y GTFS-Realtime abierto y te da tiempos de llegada, con respaldo si falta el GPS.',
    Widget: FragmentedWidget,
  },
  {
    img: asset('media/trazo/c7-torniquete.jpg'),
    alt: 'Mujer acercando su tarjeta a un torniquete que muestra luz roja',
    title: 'Saldo insuficiente, justo en el torniquete',
    text: 'Nadie te avisó antes del torniquete.',
    long: 'Llegas al torniquete y la tarjeta no tiene saldo suficiente. Tampoco hubo aviso de un incidente en tu ruta: decides a ciegas.',
    solution: 'Aviso de saldo bajo con botón “Recargar” (abre tu banca o punto de recarga) y alertas de ruta confirmadas. TRAZO no procesa pagos.',
    Widget: BalanceWidget,
  },
  {
    img: asset('media/trazo/c8-fila.jpg'),
    alt: 'Mujer contando monedas frente a una máquina de recarga, con una fila detrás',
    title: 'Recargar es efectivo y fila',
    text: 'La recarga depende de máquinas y de la fila.',
    long: 'Hoy la recarga depende del efectivo y de las máquinas, que están solo en el Metro. En hora de fila, esperar para recargar cuesta tiempo.',
    solution: 'Mapa de puntos de recarga y recarga por canal digital (banca o billetera), sin que TRAZO guarde tu dinero.',
    Widget: QueueWidget,
  },
]

export function Problem() {
  const [open, setOpen] = useState<number | null>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLElement | null)[]>([])
  const [inView, setInView] = useState(false)

  // Entrada escalonada de las tarjetas
  useEffect(() => {
    const el = gridRef.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setInView(true), { threshold: 0.15 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section id="problema" className="section" aria-labelledby="problem-title">
      <div className="container container--wide">
        <p className="eyebrow">El problema</p>
        <h2 id="problem-title">Moverse en Panamá empieza con una duda.</h2>
        <p className="problem__hint">Toca una escena para explorarla.</p>

        <div ref={gridRef} className={`pgrid ${inView ? 'pgrid--in' : ''}`}>
          {scenes.map((sc, i) => (
            <button
              type="button"
              key={sc.title}
              ref={(el) => {
                cardRefs.current[i] = el
              }}
              className="pcard"
              style={{ ['--k' as string]: i }}
              aria-haspopup="dialog"
              onClick={() => setOpen(i)}
              onPointerMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect()
                e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
                e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
              }}
            >
              <img src={sc.img} alt={sc.alt} loading="lazy" width={1600} height={893} />
              <span className="pcard__glow" aria-hidden="true" />
              <span className="pcard__n" aria-hidden="true">0{i + 1}</span>
              <span className="pcard__body">
                <strong className="pcard__title">{sc.title}</strong>
                <span className="pcard__text">{sc.text}</span>
                <span className="pcard__more">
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
        total={scenes.length}
        getContent={(i) => {
          const s = scenes[i]
          return {
            media: <img src={s.img} alt={s.alt} />,
            eyebrow: `El problema · ${i + 1} de ${scenes.length}`,
            title: s.title,
            content: (
              <>
                <p>{s.long}</p>
                <s.Widget />
                <p className="modal__solution">
                  <strong>Con TRAZO:</strong> {s.solution}
                </p>
              </>
            ),
          }
        }}
      />
    </section>
  )
}
