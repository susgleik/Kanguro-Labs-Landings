import { useEffect, useRef, useState } from 'react'

/** Simulaciones interactivas de "La solución". TODAS son ilustrativas: no usan datos reales. */

/* ---------- Capa 1 · Datos: cascada de fuentes de posición ---------- */
export function SourcesWidget() {
  const [gps, setGps] = useState(true)
  const [shared, setShared] = useState(true)
  const src = gps ? 'gps' : shared ? 'shared' : 'schedule'
  const info = {
    gps: { name: 'GPS oficial', conf: 'Alta', note: 'Cuando exista acceso al GPS oficial (por confirmar).' },
    shared: { name: 'Ubicación compartida', conf: 'Media', note: 'Según el diseño, 1–2 usuarios por bus bastan (por validar en el piloto).' },
    schedule: { name: 'Horario', conf: 'Baja', note: 'Último recurso: posición estimada por horarios.' },
  }[src]

  return (
    <div className="w">
      <div className="w__switches">
        <label className="w__switch">
          <input type="checkbox" checked={gps} onChange={(e) => setGps(e.target.checked)} />
          <span aria-hidden="true" /> GPS oficial disponible
        </label>
        <label className="w__switch">
          <input type="checkbox" checked={shared} onChange={(e) => setShared(e.target.checked)} />
          <span aria-hidden="true" /> Un usuario comparte “voy en este bus”
        </label>
      </div>
      <div className={`src src--${src}`} aria-live="polite">
        <div className="src__line" />
        <span className="src__stop src__stop--a" />
        <span className="src__stop src__stop--b" />
        <span className="src__bus" aria-hidden="true">🚌</span>
        <span className="src__user" aria-hidden="true">📱</span>
      </div>
      <div className="src__info">
        <strong>Fuente usada: {info.name}</strong>
        <span className={`src__conf src__conf--${src}`}>Confianza ilustrativa: {info.conf}</span>
      </div>
      <p className="w__note">{info.note} Apaga las fuentes y mira cómo TRAZO cae al respaldo siguiente.</p>
    </div>
  )
}

/* ---------- Capa 2 · Pasajero: un reporte se confirma y la ruta se recalcula ---------- */
const STEPS = ['Reporte enviado', 'Cruzando con GPS y validaciones', 'Confirmado', 'Ruta recalculada']

export function ReportWidget() {
  const [step, setStep] = useState(0) // 0 = sin reporte; 1..4 = etapas
  const timers = useRef<number[]>([])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const run = () => {
    timers.current.forEach(clearTimeout)
    setStep(1)
    ;[1, 2, 3].forEach((n) => timers.current.push(window.setTimeout(() => setStep(n + 1), n * 1100)))
  }
  const reset = () => {
    timers.current.forEach(clearTimeout)
    setStep(0)
  }

  return (
    <div className="w">
      <ol className="rep__steps" aria-live="polite">
        {STEPS.map((s, i) => (
          <li key={s} className={step > i ? 'is-done' : step === i ? 'is-now' : ''}>
            <span className="rep__n">{step > i ? '✓' : i + 1}</span>
            {s}
          </li>
        ))}
      </ol>
      <svg className={`rep__map ${step >= 3 ? 'rep--confirmed' : ''} ${step >= 4 ? 'rep--rerouted' : ''}`} viewBox="0 0 220 100" fill="none" aria-hidden="true">
        <path className="rep__old" d="M12 80 C60 80 70 30 112 30 S180 22 208 22" />
        <path className="rep__new" pathLength={1} d="M12 80 C50 96 110 96 150 66 S196 40 208 22" />
        <circle cx="12" cy="80" r="6" className="rep__a" />
        <circle cx="208" cy="22" r="6" className="rep__b" />
        <g className="rep__x" stroke="var(--sunrise)" strokeWidth="4" strokeLinecap="round">
          <path d="M104 22 L120 38" />
          <path d="M120 22 L104 38" />
        </g>
      </svg>
      <div className="rep__actions">
        <button type="button" className="w__btn" onClick={run} disabled={step > 0 && step < 4}>
          {step === 0 ? 'Simular un reporte' : step < 4 ? 'Procesando…' : 'Repetir'}
        </button>
        {step > 0 && step < 4 && (
          <button type="button" className="w__btn w__btn--ghost" onClick={reset}>Cancelar</button>
        )}
      </div>
      <p className="w__note">
        {step >= 4
          ? 'Tú decides si cambias de ruta: TRAZO no redirige buses. El reporte vence en pocas horas o si el servicio se normaliza.'
          : 'Meta de diseño: ruta recalculada en ≤ 5 s tras la confirmación (la validará el piloto). Simulación ilustrativa.'}
      </p>
    </div>
  )
}

/* ---------- Capa 3 · Coordinación: huecos de frecuencia y agrupamiento ---------- */
const REGULAR = [8, 24, 41, 58, 75, 92]
const BUNCHED = [10, 17, 24, 68, 75, 91]

export function BunchingWidget() {
  const [bunched, setBunched] = useState(false)
  const pos = bunched ? BUNCHED : REGULAR
  return (
    <div className="w">
      <div className="w__seg" role="group" aria-label="Estado de la línea">
        <button type="button" aria-pressed={!bunched} onClick={() => setBunched(false)}>Servicio regular</button>
        <button type="button" aria-pressed={bunched} onClick={() => setBunched(true)}>Buses agrupados</button>
      </div>
      <div className={`bunch ${bunched ? 'bunch--on' : ''}`} aria-live="polite">
        <div className="bunch__line" />
        <div className="bunch__gap" aria-hidden={!bunched}>
          <span>Hueco de frecuencia</span>
        </div>
        {pos.map((p, i) => (
          <span key={i} className="bunch__bus" style={{ left: `${p}%`, transitionDelay: `${i * 50}ms` }} aria-hidden="true" />
        ))}
      </div>
      <p className="w__note">
        {bunched
          ? 'El tablero resalta el hueco y el agrupamiento para operador y ATTT.'
          : 'Intervalos parejos: el indicador de regularidad se mantiene.'}{' '}
        En el MVP, con datos simulados; el alcance depende del SAE de MiBus (por confirmar).
      </p>
    </div>
  )
}

/* ---------- Ext. A · Recarga digital: el canal se lee del historial, con consentimiento ---------- */
const HISTORY = [
  { when: 'Lun', channel: 'TELERED-BANCA EN LINEA' },
  { when: 'Mar', channel: 'ESTACIÓN (ejemplo)' },
  { when: 'Jue', channel: 'ESTACIÓN (ejemplo)' },
  { when: 'Sáb', channel: 'TELERED-BANCA EN LINEA' },
]

export function ConsentWidget() {
  const [ok, setOk] = useState(false)
  const digital = HISTORY.filter((h) => h.channel.startsWith('TELERED')).length
  return (
    <div className="w">
      <label className="w__switch">
        <input type="checkbox" checked={ok} onChange={(e) => setOk(e.target.checked)} />
        <span aria-hidden="true" /> Doy mi consentimiento para leer mi tarjeta
      </label>
      <ul className={`hist ${ok ? 'hist--on' : ''}`}>
        {HISTORY.map((h, i) => {
          const isDigital = h.channel.startsWith('TELERED')
          return (
            <li key={i} style={{ transitionDelay: `${i * 80}ms` }}>
              <span className="hist__when">{h.when}</span>
              <span className="hist__ch">{h.channel}</span>
              <span className={`hist__tag ${isDigital ? 'hist__tag--d' : 'hist__tag--e'}`}>{isDigital ? 'Digital' : 'Efectivo'}</span>
            </li>
          )
        })}
        {!ok && <li className="hist__lock" role="note">🔒 Sin tu consentimiento no se lee el historial.</li>}
      </ul>
      <p className="w__note">
        {ok
          ? `Ejemplo: ${digital} recargas digitales y ${HISTORY.length - digital} en efectivo. Premio único opcional, pagado por un banco o billetera socio, solo a quien antes recargaba en efectivo.`
          : 'Activa el consentimiento para ver cómo TRAZO distingue el canal.'}{' '}
        Datos de ejemplo; el acceso a la API de saldo está por confirmar.
      </p>
    </div>
  )
}

/* ---------- Ext. B · Flujo en estaciones: conteo anónimo por BLE ---------- */
const hex = () => Math.floor(Math.random() * 0xffff).toString(16).toUpperCase().padStart(4, '0')

export function CrowdWidget() {
  const [phones, setPhones] = useState(18)
  const [ids, setIds] = useState(['A1F3', '07BC', 'E45D', '9C20', '3B7E']) // valores fijos al prerender
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setIds((p) => p.map(() => hex())), 900)
    return () => clearInterval(t)
  }, [])

  const level = phones < 25 ? 'low' : phones < 45 ? 'mid' : 'high'
  const label = { low: 'Andén fluido', mid: 'Andén concurrido', high: 'Andén 2 muy lleno' }[level]
  return (
    <div className="w">
      <div className="crowd__dots" aria-hidden="true">
        {Array.from({ length: 60 }, (_, i) => (
          <i key={i} className={i < phones ? 'on' : ''} />
        ))}
      </div>
      <label className="crowd__ctrl" htmlFor="crowd-range">
        Teléfonos con TRAZO en el andén (ilustrativo): <strong>{phones}</strong>
      </label>
      <input id="crowd-range" type="range" min={0} max={60} value={phones} onChange={(e) => setPhones(Number(e.target.value))} />
      <div className="crowd__ids" aria-hidden="true">
        {ids.map((id, i) => (
          <code key={i}>{id}</code>
        ))}
        <span>IDs rotativos: se descartan al instante</span>
      </div>
      <div className={`crowd__out crowd__out--${level}`} aria-live="polite">
        <span>Total del minuto: <strong>{phones}</strong> · Identificadores guardados: <strong>0</strong></span>
        <b>{label}</b>
      </div>
      <p className="w__note">TRAZO solo recomienda al pasajero (por ejemplo, otro andén); Metro y SONDA deciden sobre los torniquetes. Umbrales ilustrativos.</p>
    </div>
  )
}
