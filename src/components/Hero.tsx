import { asset } from '../asset'
import { BgVideo } from './BgVideo'
import { DEMO_URL, SHOW_CONTACT, SHOW_KANGURO } from '../config'

export function Hero() {
  return (
    <section className="hero hero--video" aria-labelledby="hero-title">
      <BgVideo
        className="hero__video"
        src={asset('media/trazo/c3-parada.mp4')}
        poster={asset('media/trazo/c3-parada.jpg')}
        label="Una mujer espera en una parada de bus al amanecer, sin saber cuándo llegará"
      />
      <div className="hero__shade" />
      <div className="container hero__content">
        <p className="eyebrow">{SHOW_KANGURO ? 'TRAZO · un producto de Kanguro Labs' : 'TRAZO'}</p>
        <h1 id="hero-title">¿Cuándo pasa el bus?</h1>
        <p className="hero__lead">
          Si sabes cuándo llega, sales justo a tiempo y no esperas a ciegas. TRAZO es una capa sobre lo que Panamá
          ya opera.
        </p>
        {/* TODO: canal definitivo del CTA (correo, WhatsApp, formulario o agenda). Mientras Contacto esté oculto, el botón lleva a "Cómo funciona". */}
        <div className="hero__actions">
          <a className="btn btn--demo" href={DEMO_URL} target="_blank" rel="noopener noreferrer">
            <span className="live-dot" aria-hidden="true" />
            Probar la demo en vivo <span aria-hidden="true">↗</span>
            <span className="sr-only"> (se abre en una pestaña nueva)</span>
          </a>
          {SHOW_CONTACT ? (
            <a className="btn btn--ghost" href="#contacto">
              Hablemos
            </a>
          ) : (
            <a className="btn btn--ghost" href="#aportes">
              Cómo funciona
            </a>
          )}
        </div>
        <p className="hero__note">Escenas ilustrativas generadas con IA.</p>
      </div>
      <a className="hero__scroll" href="#problema" aria-label="Seguir bajando">
        ↓
      </a>
    </section>
  )
}
