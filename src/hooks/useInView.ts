import { useEffect, useRef, useState } from 'react'

/**
 * Devuelve [ref, visto]: `visto` pasa a true la primera vez que el elemento entra a pantalla (y ya no vuelve a false).
 * Sirve para animar una sección justo cuando el usuario llega a ella, no al cargar la página.
 * Durante el prerender y sin IntersectionObserver devuelve false.
 */
export function useInView<T extends HTMLElement>(threshold = 0.15) {
  const ref = useRef<T>(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') {
      setSeen(true)
      return
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true)
          io.disconnect()
        }
      },
      { threshold },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])

  return [ref, seen] as const
}
