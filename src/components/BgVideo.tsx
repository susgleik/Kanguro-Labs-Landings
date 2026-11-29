import { useEffect, useRef } from 'react'

type Props = { src: string; poster: string; label: string; className?: string; loop?: boolean }

/**
 * Video decorativo en loop. Solo reproduce cuando está en pantalla; con prefers-reduced-motion
 * o ahorro de datos se queda en el póster. Sin audio. `label` describe la escena para accesibilidad.
 */
export function BgVideo({ src, poster, label, className, loop = true }: Props) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
    if (reduce || saveData) return

    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {})
        else v.pause()
      },
      { threshold: 0.25 },
    )
    io.observe(v)
    return () => io.disconnect()
  }, [])

  return (
    <video
      ref={ref}
      className={className}
      src={src}
      poster={poster}
      muted
      loop={loop}
      playsInline
      preload="none"
      aria-label={label}
    />
  )
}
