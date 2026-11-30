import { asset } from '../asset'
import { BgVideo } from './BgVideo'
import { SHOW_CONTACT, SHOW_KANGURO } from '../config'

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
        {SHOW_CONTACT ? (
          <a className="btn" href="#contacto">
            Hablemos
          </a>
        ) : (
          <a className="btn" href="#aportes">
            Cómo funciona
          </a>
        )}
        <p className="hero__note">Escenas ilustrativas generadas con IA.</p>
      </div>
      <a className="hero__scroll" href="#problema" aria-label="Seguir bajando">
        ↓
      </a>
    </section>
  )
}
