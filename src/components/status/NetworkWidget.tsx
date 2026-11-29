import { useState } from 'react'

/**
 * Simulación (ilustrativa) de la red de pasajeros: un grupo que se mueve solo es "un grupo en movimiento";
 * con el conductor en la red se confirma que es un bus. La masa crítica se define en el piloto.
 */
export function NetworkWidget() {
  const [users, setUsers] = useState(4)
  const [driver, setDriver] = useState(false)

  const label = driver
    ? 'Bus confirmado'
    : users >= 2
      ? 'Grupo en movimiento… ¿es un bus?'
      : 'Un usuario en movimiento'

  return (
    <div className="w net">
      <div className={`net__stage ${driver ? 'net--bus' : ''}`} aria-live="polite">
        <div className="net__road" />
        <div className="net__cluster">
          <span className="net__label">{label}</span>
          <span className="net__bus" aria-hidden="true">🚌</span>
          <span className="net__dots" aria-hidden="true">
            {Array.from({ length: users }, (_, i) => (
              <i key={i} style={{ ['--i' as string]: i }} />
            ))}
          </span>
        </div>
      </div>

      <label className="w__switch">
        <input type="checkbox" checked={driver} onChange={(e) => setDriver(e.target.checked)} />
        <span aria-hidden="true" /> El conductor está en la red
      </label>

      <label className="net__ctrl" htmlFor="net-users">
        Pasajeros que comparten su ubicación (con consentimiento): <strong>{users}</strong>
      </label>
      <input id="net-users" type="range" min={1} max={8} value={users} onChange={(e) => setUsers(Number(e.target.value))} />

      <div className="net__meter" aria-hidden="true">
        <span style={{ width: `${(users / 8) * 100}%` }} />
      </div>
      <p className="w__note">
        Sin el conductor en la red, cualquier grupo de usuarios en movimiento podría tomarse por un bus. La masa crítica
        de usuarios que hace viable la red se define en el piloto (no hay cifra todavía). Simulación ilustrativa.
      </p>
    </div>
  )
}
