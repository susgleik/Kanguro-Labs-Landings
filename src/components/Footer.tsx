import { DEMO_URL, SHOW_KANGURO } from '../config'
import { SECTION_STOPS } from '../sections'
import { useInView } from '../hooks/useInView'
import { TrazoMark } from './TrazoMark'
import '../styles/footer.css'

/**
 * Pie de página: el recorrido termina aquí. Mapa de ruta con una parada por sección (enlaces),
 * datos de estado, insignias de transparencia y "Volver arriba". Entra con animación al llegar.
 */
export function Footer() {
  const [ref, inView] = useInView<HTMLElement>(0.2)

  return (
    <footer ref={ref} id="cierre" className={`footer ${inView ? 'footer--in' : ''}`}>
      <div className="footer__glow" aria-hidden="true" />

      <div className="container footer__map">
        <p className="eyebrow">Fin del recorrido</p>
        <h2 className="footer__title">Gracias por recorrer TRAZO.</h2>
        <nav aria-label="Secciones de la página">
          <ol className="routemap">
            {SECTION_STOPS.map((s, i) => (
              <li key={s.id} style={{ ['--i' as string]: i }}>
                <a href={`#${s.id}`}>
                  <span className="routemap__dot" aria-hidden="true" />
                  <span className="routemap__label">{s.label}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>

      <div className="container footer__grid">
        <div className="footer__brand">
          <TrazoMark size={30} />
          <p>Una capa sobre lo que Panamá ya opera: tiempos de llegada, alertas de ruta y aviso de saldo.</p>
          <p className="footer__maker">Creado por <strong>Kanguro Labs</strong>. TRAZO es un producto de Kanguro Labs.</p>
        </div>
        <div className="footer__status">
          <h3>Estado</h3>
          <p>
            Propuesta y MVP en definición. TRAZO no reemplaza al Metro, a MiBus ni al recaudo de SONDA, y no es un
            producto de esas entidades.
          </p>
          <p>
            <a className="footer__demo" href={DEMO_URL} target="_blank" rel="noopener noreferrer">
              Probar la demo en vivo ↗
            </a>
          </p>
        </div>
      </div>

      <div className="container footer__bottom">
        <p className="footer__legal">© 2026 Kanguro Labs · TRAZO. Todos los derechos reservados.</p>
        <ul className="footer__badges" aria-label="Transparencia">
          <li className="footer__badge">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z" />
              <path d="M19 15l.7 1.8L21.5 17.5l-1.8.7L19 20l-.7-1.8L16.5 17.5l1.8-.7z" />
            </svg>
            Escenas generadas con IA
          </li>
          <li className="footer__badge">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
              <path d="M11 18.5h2" />
            </svg>
            Maquetas con datos simulados
          </li>
        </ul>
        <a className="footer__top" href="#inicio">
          Volver arriba
          <i aria-hidden="true">↑</i>
        </a>
      </div>

      <div className="footer__mark" aria-hidden="true">TRAZO</div>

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
