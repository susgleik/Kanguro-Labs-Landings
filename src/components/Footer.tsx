import { SHOW_CONTACT, SHOW_KANGURO } from '../config'
import { TrazoMark } from './TrazoMark'

const links = [
  { href: '#problema', label: 'El problema' },
  { href: '#aportes', label: 'Tres aportes' },
  { href: '#solucion', label: 'La solución' },
  { href: '#propuesta', label: 'La propuesta' },
  ...(SHOW_CONTACT ? [{ href: '#contacto', label: 'Contacto' }] : []),
]

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <TrazoMark size={30} />
          <p>
            Una capa sobre lo que Panamá ya opera: tiempos de llegada, alertas de ruta y aviso de saldo.
          </p>
          {SHOW_KANGURO && <p>Un producto de Kanguro Labs.</p>}
        </div>

        <nav aria-label="Secciones de la página">
          <h4>En esta página</h4>
          <ul>
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h4>Estado</h4>
          <p>
            Propuesta y MVP en definición. TRAZO no reemplaza al Metro, a MiBus ni al recaudo de SONDA, y no es un
            producto de esas entidades.
          </p>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>© 2026 TRAZO. Todos los derechos reservados.</p>
        <p>Escenas ilustrativas generadas con IA. Las maquetas muestran datos simulados.</p>
        <a href="#inicio">Volver arriba ↑</a>
      </div>
      {SHOW_KANGURO && (
        <div className="container">
          <p>
            <span className="todo">TODO</span> Razón social y datos legales.
          </p>
        </div>
      )}
    </footer>
  )
}
