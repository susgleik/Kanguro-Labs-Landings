import { useCallback, useEffect, useRef, type MutableRefObject, type ReactNode } from 'react'

export type ModalContent = {
  media: ReactNode // imagen o ilustración del panel izquierdo
  eyebrow: string
  title: string
  content: ReactNode // texto, widget, etc.
}

/**
 * Panel modal que se expande desde la tarjeta pulsada (animación FLIP).
 * Usa <dialog> nativo (foco atrapado, Esc, fondo). Bloquea el scroll de la página mientras está abierto.
 * Navegación Anterior/Siguiente entre las tarjetas. Reutilizable por "Problema" y "Solución".
 */
export function ExpandModal({
  index,
  setIndex,
  cardRefs,
  total,
  getContent,
}: {
  index: number | null
  setIndex: (i: number | null) => void
  cardRefs: MutableRefObject<(HTMLElement | null)[]>
  total: number
  getContent: (i: number) => ModalContent
}) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const lastIndex = useRef<number | null>(null)

  // Abrir: showModal + FLIP desde la tarjeta
  useEffect(() => {
    const dlg = dialogRef.current
    if (index === null || !dlg) return
    lastIndex.current = index
    if (dlg.open) return
    dlg.showModal()
    document.documentElement.style.overflow = 'hidden'
    const panel = dlg.querySelector<HTMLElement>('.modal__panel')
    const card = cardRefs.current[index]
    if (panel && card && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const a = card.getBoundingClientRect()
      const b = panel.getBoundingClientRect()
      const dx = a.left + a.width / 2 - (b.left + b.width / 2)
      const dy = a.top + a.height / 2 - (b.top + b.height / 2)
      panel.animate(
        [
          { transform: `translate(${dx}px, ${dy}px) scale(${a.width / b.width}, ${a.height / b.height})`, opacity: 0.4 },
          { transform: 'none', opacity: 1 },
        ],
        { duration: 520, easing: 'cubic-bezier(0.34, 1.25, 0.64, 1)' },
      )
    }
  }, [index, cardRefs])

  const close = useCallback(() => {
    const dlg = dialogRef.current
    if (!dlg || !dlg.open) return
    const panel = dlg.querySelector<HTMLElement>('.modal__panel')
    if (panel && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      panel
        .animate([{ transform: 'none', opacity: 1 }, { transform: 'scale(0.94)', opacity: 0 }], { duration: 180, easing: 'ease-in' })
        .finished.then(() => dlg.close())
        .catch(() => dlg.close())
    } else {
      dlg.close()
    }
  }, [])

  const onClosed = () => {
    document.documentElement.style.overflow = ''
    setIndex(null)
    const i = lastIndex.current
    if (i !== null) cardRefs.current[i]?.focus()
  }

  const c = index !== null ? getContent(index) : null

  return (
    <dialog
      ref={dialogRef}
      className="modal"
      aria-labelledby="modal-title"
      onClose={onClosed}
      onClick={(e) => e.target === dialogRef.current && close()}
    >
      {c && index !== null && (
        <div className="modal__panel">
          <button type="button" className="modal__close" aria-label="Cerrar" onClick={close}>
            ×
          </button>
          <div className="modal__media">{c.media}</div>
          <div className="modal__body" key={index}>
            <p className="eyebrow">{c.eyebrow}</p>
            <h3 id="modal-title">{c.title}</h3>
            {c.content}
            <div className="modal__nav">
              <button type="button" onClick={() => setIndex((index + total - 1) % total)}>← Anterior</button>
              <button type="button" onClick={() => setIndex((index + 1) % total)}>Siguiente →</button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  )
}
