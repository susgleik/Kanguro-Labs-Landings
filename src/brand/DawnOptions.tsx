import { asset } from '../asset'
import { useEffect, useState, type ReactNode } from 'react'

const PHOTO = asset('media/trazo/c13-amanecer.jpg')

/** Comparador de opciones: unión Features → Dawn (J1–J5) y composición de Dawn (D1–D3). Solo desarrollo. */
function Junction({ id, title, text, children }: { id: string; title: string; text: string; children: ReactNode }) {
  return (
    <figure className="opt">
      <div className={`jstage j-${id.toLowerCase()}`}>
        <div className="jstage__paper">
          <p className="eyebrow jstage__eyebrow">Tres aportes</p>
          <h3>…y vuelves a tener el control de tu viaje.</h3>
        </div>
        {children}
      </div>
      <figcaption>
        <strong>{id} · {title}</strong>
        <span>{text}</span>
      </figcaption>
    </figure>
  )
}

function Eta() {
  const [m, setM] = useState(3)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setM((v) => (v <= 0 ? 3 : v - 1)), 1500)
    return () => clearInterval(id)
  }, [])
  return (
    <div className={`eta ${m === 0 ? 'eta--now' : ''}`} role="status">
      <span className="eta__dot" />
      <div>
        <p className="eta__label">TRAZO · tu bus</p>
        <p className="eta__big">{m === 0 ? 'Llegó' : `${m} min`}</p>
      </div>
    </div>
  )
}

function Compose({ id, title, text, children }: { id: string; title: string; text: string; children: ReactNode }) {
  return (
    <figure className="opt">
      <div className={`cstage c-${id.toLowerCase()}`} style={{ backgroundImage: `url(${PHOTO})` }}>
        {children}
      </div>
      <figcaption>
        <strong>{id} · {title}</strong>
        <span>{text}</span>
      </figcaption>
    </figure>
  )
}

export function DawnOptions() {
  return (
    <div className="do">
      <header className="container">
        <h1>Features → Dawn</h1>
        <p>Sin líneas. Primero cinco formas de unir las secciones (J1–J5); después tres formas de componer Dawn (D1–D3). Con tu foto real.</p>
      </header>

      <div className="container">
        <h2 className="do__h">Unión Features → Dawn</h2>
        <div className="do__grid">
          <Junction id="J1" title="Fundido de luz" text="Solo el degradado: la foto emerge del tono cálido del papel con un resplandor tenue en la frontera. La más limpia.">
            <div className="jphoto" /><div className="j1__veil" /><div className="j1__bloom" />
          </Junction>
          <Junction id="J2" title="Se abre a pantalla completa" text="La foto entra como una tarjeta con esquinas redondeadas y, al hacer scroll, se expande hasta ocupar todo el ancho. (En la demo se repite en bucle.)">
            <div className="jphoto" />
          </Junction>
          <Junction id="J3" title="Corte diagonal" text="El papel se corta en diagonal sobre la foto, con un filo ámbar. Eco de los cortes de Kanguro Labs: velocidad.">
            <div className="jphoto" /><div className="j3__cut" />
          </Junction>
          <Junction id="J4" title="Enfoque" text="La foto empieza desenfocada y gana nitidez al entrar: pasas de la duda a la claridad. Es la metáfora del producto. (Bucle en la demo.)">
            <div className="jphoto" /><div className="j4__veil" />
          </Junction>
          <Junction id="J5" title="Amanece dentro de la foto" text="La foto entra fría y tenue (madrugada) y se calienta a su luz dorada con el scroll. El amanecer ocurre en la imagen. (Bucle en la demo.)">
            <div className="jphoto" /><div className="j5__veil" />
          </Junction>
        </div>

        <h2 className="do__h">Composición de Dawn</h2>
        <div className="do__grid">
          <Compose id="D1" title="Llega a cero (recomendada)" text="Titular abajo y una notificación de TRAZO que cuenta 3, 2, 1 y marca “Llegó” cuando el bus llega en la foto. Cierra la historia con la promesa del producto.">
            <div className="c__shade" />
            <Eta />
            <div className="c__text c__text--left"><h2>Sales justo a tiempo.</h2><p>El bus llega contigo, no antes ni después.</p></div>
          </Compose>
          <Compose id="D2" title="Frase central" text="Una sola frase grande y centrada, con viñeta oscura suave y el botón “Hablemos”. Sobria y editorial.">
            <div className="c__shade c__shade--center" />
            <div className="c__text c__text--center"><h2>Sales justo a tiempo.</h2><p>El bus llega contigo, no antes ni después.</p><a className="btn" href="#x">Hablemos</a></div>
          </Compose>
          <Compose id="D3" title="Tarjeta de cristal" text="La foto se ve limpia y el mensaje va en una tarjeta de vidrio esmerilado abajo, con CTA y acceso al video completo (TODO: enlace).">
            <div className="c__glass">
              <h2>Sales justo a tiempo.</h2>
              <p>El bus llega contigo, no antes ni después.</p>
              <div className="c__row"><a className="btn" href="#x">Hablemos</a><a className="btn btn--ghost" href="#x">Ver el video · 1:45</a></div>
            </div>
          </Compose>
        </div>
      </div>
    </div>
  )
}
