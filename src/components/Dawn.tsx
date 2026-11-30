import { asset } from '../asset'
import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { BgVideo } from './BgVideo'

/** D1: notificación de TRAZO (SIMULACIÓN) que cuenta 3, 2, 1 y marca "Llegó" cuando el bus llega. */
function EtaCard({ run }: { run: boolean }) {
  const [m, setM] = useState(3)

  useEffect(() => {
    if (!run) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setM(0)
      return
    }
    // 3 → 2 → 1 → Llegó (se queda un rato) → 3…
    const id = setInterval(() => setM((v) => (v <= 0 ? 3 : v - 1)), 1700)
    return () => clearInterval(id)
  }, [run])

  const now = m === 0
  return (
    <div className={`dawn-eta ${now ? 'dawn-eta--now' : ''}`}>
      <span className="dawn-eta__dot" aria-hidden="true" />
      <div aria-hidden="true">
        <p className="dawn-eta__label">TRAZO · tu bus</p>
        <p className="dawn-eta__big">{now ? 'Llegó' : `${m} min`}</p>
        <p className="dawn-eta__note">Simulación ilustrativa</p>
      </div>
      <span className="sr-only">Simulación: TRAZO te avisa cuándo llega tu bus.</span>
    </div>
  )
}

/**
 * Cierre del arco. J5: la foto "amanece" con el scroll (entra fría y tenue, se calienta a su luz dorada).
 * D1: la notificación de TRAZO llega a cero cuando el bus llega.
 */
export function Dawn() {
  const ref = useRef<HTMLElement>(null)
  const [inView, setInView] = useState(false)

  // Amanece dentro de la foto (--t: 0 → 1) ligado al scroll
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.registerPlugin(ScrollTrigger)
    const tween = gsap.fromTo(
      el,
      { '--t': 0 },
      { '--t': 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 88%', end: 'top 20%', scrub: true } },
    )
    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [])

  // La cuenta regresiva solo corre mientras la sección está en pantalla
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section className="dawn" ref={ref} aria-labelledby="dawn-title">
      <BgVideo
        className="dawn__video"
        loop={false}
        src={asset('media/trazo/c13-amanecer.mp4')}
        poster={asset('media/trazo/c13-amanecer.jpg')}
        label="Al amanecer, el bus llega a la parada justo cuando ella sale"
      />
      <div className="dawn__shade" />
      <EtaCard run={inView} />
      <div className="container dawn__content">
        <h2 id="dawn-title">Sales justo a tiempo.</h2>
        <p>El bus llega contigo, no antes ni después.</p>
      </div>
    </section>
  )
}
