import { useId, useState, type KeyboardEvent } from 'react'
import { SHOW_KANGURO } from '../config'
import { NetworkWidget } from './status/NetworkWidget'
import { useInView } from '../hooks/useInView'
import '../styles/status.css'

/** Sección "La propuesta": encabezado corto + pestañas (Go-to-market, Piloto, Qué construimos). Pensada para inversionistas. */

const DELIVERABLES = [
  ['App de pruebas', 'Flutter, Android e iOS.'],
  ['API y sandbox', 'API REST + OpenAPI, con sandbox para bancos y operadores.'],
  ['Feed público', 'GTFS y GTFS-Realtime abierto.'],
  ['Recarga digital y aviso de saldo', 'Con consentimiento; TRAZO no procesa pagos.'],
  ['Conteo BLE', 'Con prueba de campo.'],
  ['Panel de regularidad', 'Con datos simulados en el MVP.'],
  ['Infraestructura como código', 'CI/CD y monitoreo: el entorno completo desde cero con un comando.'],
  ['Informes', 'De pruebas y del piloto.'],
]

const PILOT = [
  { t: 'Línea base', d: '4 semanas midiendo cómo se recarga hoy y cuántas recargas por hora hay en las estaciones con más fila.' },
  { t: 'Aviso + mapa', d: 'Aviso de saldo y mapa de puntos de recarga para un grupo, frente a otro grupo de control sin ellos.' },
  { t: 'Premio único', d: 'Se suma el premio único opcional a parte del primer grupo.' },
]

const TABS = [
  { id: 'gtm', label: 'Go-to-market' },
  { id: 'piloto', label: 'Piloto' },
  { id: 'construimos', label: 'Qué construimos' },
] as const
type TabId = (typeof TABS)[number]['id']

export function Status() {
  const uid = useId()
  const [tab, setTab] = useState<TabId>('gtm')
  const [phase, setPhase] = useState(0)
  const [ref, inView] = useInView<HTMLElement>(0.12) // la sección entra con animación al llegar a ella

  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const i = TABS.findIndex((t) => t.id === tab)
    if (e.key === 'ArrowRight') setTab(TABS[(i + 1) % TABS.length].id)
    if (e.key === 'ArrowLeft') setTab(TABS[(i + TABS.length - 1) % TABS.length].id)
  }

  return (
    <section
      id="propuesta"
      ref={ref}
      className={`section status ${inView ? 'status--in' : ''}`}
      aria-labelledby="status-title"
    >
      <div className="container container--wide">
        <p className="eyebrow rv" style={{ ['--r' as string]: 0 }}>Propuesta y MVP en definición</p>
        <h2 id="status-title" className="rv" style={{ ['--r' as string]: 1 }}>La propuesta</h2>
        <p className="status__lead rv" style={{ ['--r' as string]: 2 }}>
          TRAZO todavía no está en producción: es una propuesta con un MVP y un piloto con grupo de control para validarla.
        </p>

        <div className="tabs rv" style={{ ['--r' as string]: 3 }} role="tablist" aria-label="La propuesta">
          {TABS.map((t) => (
            <button
              key={t.id}
              role="tab"
              id={`${uid}-tab-${t.id}`}
              aria-selected={tab === t.id}
              aria-controls={`${uid}-panel-${t.id}`}
              tabIndex={tab === t.id ? 0 : -1}
              onClick={() => setTab(t.id)}
              onKeyDown={onTabKey}
              type="button"
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="rv" style={{ ['--r' as string]: 4 }}>
        <div className="panel" role="tabpanel" id={`${uid}-panel-${tab}`} aria-labelledby={`${uid}-tab-${tab}`} key={tab}>
          {tab === 'gtm' && (
            <div className="gtm">
              <div className="gtm__text">
                <p className="panel__lead">
                  ¿Cómo llegamos a los primeros usuarios? Son <strong>hipótesis del equipo</strong> que el piloto pone a prueba.
                </p>

                <h4>Primer grupo: jóvenes de 18 a 24 años</h4>
                <ul className="ticks">
                  <li>Usan el transporte público como medio principal.</li>
                  <li>Están siempre conectados y habituados a lo digital.</li>
                  <li>La tarjeta del bus suele ser su primer contacto con el dinero digital.</li>
                </ul>
                <p>Alimentarían la red y le darían uso a las bonificaciones.</p>

                <h4>La red de pasajeros</h4>
                <p>
                  Empieza cuando un pasajero comparte su ubicación, con su consentimiento y cumpliendo la ley de protección
                  de datos. Con el conductor en la red se confirma que el grupo en movimiento es un bus, y hace falta una masa
                  crítica de usuarios para que la red sea viable.
                </p>

                <h4>El aviso de saldo</h4>
                <p>
                  Quien tiene varias tarjetas no recuerda el saldo de cada una. Una alerta de saldo bajo evita atascos en la
                  fila al abordar y agiliza el cobro.
                </p>
              </div>
              <NetworkWidget />
            </div>
          )}

          {tab === 'piloto' && (
            <>
              <p className="panel__lead">Tres fases con grupo de control. Toca una fase.</p>
              <div className="pilot">
                <div className="pilot__rail" aria-hidden="true">
                  <span style={{ width: `${(phase / (PILOT.length - 1)) * 100}%` }} />
                </div>
                <ol>
                  {PILOT.map((p, i) => (
                    <li key={p.t}>
                      <button type="button" className={i <= phase ? 'is-on' : ''} aria-pressed={phase === i} onClick={() => setPhase(i)}>
                        <span className="pilot__dot">{i + 1}</span>
                        <strong>{p.t}</strong>
                      </button>
                    </li>
                  ))}
                </ol>
                <p className="pilot__detail" key={phase}>{PILOT[phase].d}</p>
              </div>
              <p className="panel__note">
                Se mide: porcentaje de recargas digitales, recargas en máquina en hora de fila y repetición a 30 y 60 días.
              </p>
            </>
          )}

          {tab === 'construimos' && (
            <>
              <p className="panel__lead">Ocho piezas. TRAZO construye solo lo que hoy no existe.</p>
              <ol className="deliv">
                {DELIVERABLES.map(([t, d], i) => (
                  <li key={t} style={{ ['--i' as string]: i }}>
                    <span className="deliv__n">{i + 1}</span>
                    <div>
                      <strong>{t}</strong>
                      <span>{d}</span>
                    </div>
                  </li>
                ))}
              </ol>
            </>
          )}
        </div>
        </div>

        {SHOW_KANGURO && (
          <p>
            <span className="todo">TODO</span> Kanguro Labs: descripción, equipo y otros productos.
          </p>
        )}
      </div>
    </section>
  )
}
