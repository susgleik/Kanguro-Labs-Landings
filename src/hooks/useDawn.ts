import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/**
 * Anima la variable CSS --p (0 = noche, 1 = amanecer) del elemento según el scroll.
 * Solo corre en el cliente (useEffect no se ejecuta durante el prerender).
 * Con prefers-reduced-motion se deja el estado final estático.
 */
export function useDawn<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.style.setProperty('--p', '0.6')
      return
    }

    gsap.registerPlugin(ScrollTrigger)
    const tween = gsap.to(el, {
      '--p': 1,
      ease: 'none',
      scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: true },
    })

    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [])

  return ref
}
