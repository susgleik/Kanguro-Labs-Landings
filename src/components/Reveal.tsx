import { TrazoMark } from './TrazoMark'

/** El giro del video: pantalla oscura y aparece TRAZO. */
export function Reveal() {
  return (
    <section className="section reveal" aria-labelledby="reveal-title">
      <div className="container reveal__inner">
        <TrazoMark size={64} />
        <h2 id="reveal-title">Una capa sobre lo que Panamá ya opera.</h2>
        <p>
          No reemplaza al Metro, a MiBus ni al recaudo: junta lo que ya existe y te lo entrega verificado.
        </p>
      </div>
    </section>
  )
}
