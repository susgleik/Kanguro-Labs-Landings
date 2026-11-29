import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/**
 * Transición Reveal (noche) → Features (día), opción E:
 * un velo de horizonte en degradado + el "trazo" (conector teal) que cruza la frontera
 * con el punto ámbar del logo de TRAZO en el centro. Discreto: el "sol" es el propio logo.
 * Con el scroll el conector se dibuja y el punto aparece.
 */
export function SunDivider() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const lineRef = useRef<HTMLSpanElement>(null)
  const dotRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const wrap = wrapRef.current
    const line = lineRef.current
    const dot = dotRef.current
    if (!wrap || !line || !dot) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    gsap.registerPlugin(ScrollTrigger)
    const tl = gsap.timeline({
      scrollTrigger: { trigger: wrap, start: 'top 92%', end: 'top 50%', scrub: true },
    })
    tl.fromTo(line, { scaleY: 0 }, { scaleY: 1, ease: 'none', duration: 0.7 })
      .fromTo(dot, { scale: 0.2, opacity: 0 }, { scale: 1, opacity: 1, ease: 'back.out(2)', duration: 0.3 }, 0.5)

    return () => {
      tl.scrollTrigger?.kill()
      tl.kill()
    }
  }, [])

  return (
    <div className="sundivider" ref={wrapRef} aria-hidden="true">
      <div className="sundivider__horizon" />
      <span className="sundivider__line" ref={lineRef} />
      <span className="sundivider__light" />
      <span className="sundivider__dot" ref={dotRef} />
    </div>
  )
}
