import type { ReactNode } from 'react'
import { TrazoMark } from '../components/TrazoMark'

/** Comparador de opciones para el paso Reveal (noche) → Features (día). Solo desarrollo. */
function Demo({ id, title, text, children }: { id: string; title: string; text: string; children: ReactNode }) {
  return (
    <figure className="demo">
      <div className="demo__stage">
        <div className="demo__top">
          <TrazoMark size={36} />
          <h3>Una capa sobre lo que Panamá ya opera.</h3>
        </div>
        <div className="demo__bottom">
          <p className="eyebrow demo__eyebrow">Tres aportes</p>
          <h3>Cada dolor tiene su respuesta.</h3>
        </div>
        {children}
      </div>
      <figcaption>
        <strong>
          {id} · {title}
        </strong>
        <span>{text}</span>
      </figcaption>
    </figure>
  )
}

export function Transitions() {
  return (
    <div className="tr">
      <header className="container">
        <h1>Transición Reveal → Features</h1>
        <p>Cinco opciones discretas. Todas comparten el degradado suave; cambia cuánto protagonismo tiene el “sol”.</p>
      </header>
      <div className="container tr__grid">
        <Demo id="A" title="Línea de horizonte" text="Sin sol. Un hilo de luz ámbar en la frontera con un brillo que recorre despacio. Lo más sobrio.">
          <div className="v v-a"><i /></div>
        </Demo>

        <Demo id="B" title="Medio sol pequeño" text="Un semicírculo chico asomando en el borde, sin rayos ni partículas. Respira muy lento.">
          <div className="v v-b"><i /></div>
        </Demo>

        <Demo id="C" title="Ruta con luz viajera" text="Sin sol. La línea teal baja desde el logo cruzando el degradado hasta el riel; un destello la recorre.">
          <div className="v v-c"><i /><b /></div>
        </Demo>

        <Demo id="D" title="Luz de borde" text="Sin forma: un resplandor ámbar difuso bajo la frontera, como luz entrando por debajo de una puerta.">
          <div className="v v-d" />
        </Demo>

        <Demo id="E" title="El punto ámbar del logo (recomendada)" text="La ruta de C y, donde cruza la frontera, el punto ámbar del logo de TRAZO con un halo suave. El “sol” es el propio logo: discreto y con sentido.">
          <div className="v v-e"><i /><b /><u /></div>
        </Demo>
      </div>
    </div>
  )
}
