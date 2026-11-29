import { useState } from 'react'

/** Widgets interactivos del panel expandido. Todos son SIMULACIONES ilustrativas (sin datos reales). */

/* ---------- 1) Información fragmentada: "Hoy" vs "Con TRAZO" ---------- */
const chips = [
  { k: 'Metro', l0: '6%', t0: '10%', l1: '6%', t1: '8%' },
  { k: 'MiBus', l0: '62%', t0: '6%', l1: '6%', t1: '30%' },
  { k: 'Alertas', l0: '30%', t0: '58%', l1: '6%', t1: '52%' },
  { k: 'Saldo', l0: '70%', t0: '64%', l1: '6%', t1: '74%' },
]

export function FragmentedWidget() {
  const [unified, setUnified] = useState(false)
  return (
    <div className="w">
      <div className="w__seg" role="group" aria-label="Comparar">
        <button type="button" aria-pressed={!unified} onClick={() => setUnified(false)}>Hoy</button>
        <button type="button" aria-pressed={unified} onClick={() => setUnified(true)}>Con TRAZO</button>
      </div>
      <div className={`frag ${unified ? 'frag--on' : ''}`}>
        {chips.map((c, i) => (
          <span
            key={c.k}
            className="frag__chip"
            style={{ left: unified ? c.l1 : c.l0, top: unified ? c.t1 : c.t0, transitionDelay: `${i * 70}ms` }}
          >
            {c.k}
            {!unified && <b aria-hidden="true">?</b>}
          </span>
        ))}
        <div className="frag__card" aria-hidden={!unified}>
          <p className="frag__title">TRAZO · una sola vista</p>
          <ul>
            <li><span>Ruta A</span><em>6 min</em></li>
            <li><span>Ruta B</span><em>11 min</em></li>
            <li className="frag__warn"><span>Alerta</span><em>Desvío confirmado</em></li>
          </ul>
        </div>
      </div>
      <p className="w__note">Cada fuente publica por su lado; TRAZO las junta. Simulación ilustrativa.</p>
    </div>
  )
}

/* ---------- 2) Saldo en el torniquete: slider + aviso ---------- */
const MIN = 50 // mínimo del viaje, ILUSTRATIVO (no es la tarifa real)

export function BalanceWidget() {
  const [cents, setCents] = useState(25)
  const [alertOn, setAlertOn] = useState(false)
  const ok = cents >= MIN
  const low = cents < 100
  const money = `$${(cents / 100).toFixed(2)}`

  return (
    <div className="w">
      <div className="bal">
        <div className={`gate ${ok ? 'gate--ok' : 'gate--no'}`} aria-live="polite">
          <span className="gate__led" />
          <span className="gate__bar" />
          <p>{ok ? 'Pasa' : 'Saldo insuficiente'}</p>
        </div>
        <div className="bal__ctrl">
          <label htmlFor="saldo-range">
            Saldo de tu tarjeta: <strong>{money}</strong>
          </label>
          <input
            id="saldo-range"
            type="range"
            min={0}
            max={200}
            step={5}
            value={cents}
            onChange={(e) => setCents(Number(e.target.value))}
          />
          <label className="w__switch">
            <input type="checkbox" checked={alertOn} onChange={(e) => setAlertOn(e.target.checked)} />
            <span aria-hidden="true" /> Activar aviso de TRAZO
          </label>
        </div>
      </div>
      <div className={`bal__push ${alertOn && low ? 'bal__push--on' : ''}`} role="status">
        <div>
          <strong>TRAZO</strong>
          <p>Saldo bajo ({money}). Recarga antes del torniquete.</p>
        </div>
        <button type="button" onClick={() => setCents((c) => Math.min(200, c + 100))}>Recargar</button>
      </div>
      <p className="w__note">
        {alertOn
          ? 'Simulación: “Recargar” abriría tu banca o un punto de recarga; TRAZO no procesa el pago.'
          : 'Mueve el saldo y activa el aviso. Mínimo del viaje ilustrativo, no es la tarifa real.'}
      </p>
    </div>
  )
}

/* ---------- 3) Recarga en efectivo y fila ---------- */
const people = Array.from({ length: 9 }, (_, i) => i)
const ME = 6

export function QueueWidget() {
  const [digital, setDigital] = useState(false)
  return (
    <div className="w">
      <div className="queue">
        <div className="queue__machine" aria-hidden="true">Máquina</div>
        <div className="queue__line">
          {people.map((p) => (
            <span
              key={p}
              className={`queue__p ${p === ME ? 'queue__p--me' : ''} ${p === ME && digital ? 'queue__p--gone' : ''}`}
              style={{ ['--i' as string]: p }}
            />
          ))}
        </div>
      </div>
      <div className={`queue__digital ${digital ? 'queue__digital--on' : ''}`} aria-live="polite">
        <span className="queue__phone" aria-hidden="true">📱</span>
        <p>{digital ? 'Recargado desde el celular, sin fila ✓' : 'Recarga digital disponible'}</p>
      </div>
      <button type="button" className="w__btn" onClick={() => setDigital((d) => !d)}>
        {digital ? 'Volver a la fila' : 'Recargar desde el celular'}
      </button>
      <p className="w__note">Simulación ilustrativa: la fila avanza cuando alguien recarga por canal digital.</p>
    </div>
  )
}
