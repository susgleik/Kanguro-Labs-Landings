import { DEMO_URL } from '../config'

/** Píldora fija: mantiene la demo en vivo a un clic en todo el recorrido. */
export function DemoPill() {
  return (
    <a className="demo-pill" href={DEMO_URL} target="_blank" rel="noopener noreferrer">
      <span className="live-dot" aria-hidden="true" />
      Demo en vivo <span aria-hidden="true">↗</span>
      <span className="sr-only"> (se abre en una pestaña nueva)</span>
    </a>
  )
}
