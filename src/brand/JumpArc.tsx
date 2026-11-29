/** Arco parabólico que se dibuja y deja un punto "aterrizando". Solo CSS. */
export function JumpArc({ className }: { className?: string }) {
  return (
    <svg className={`jumparc ${className ?? ''}`} viewBox="0 0 600 200" fill="none" aria-hidden="true">
      <path className="jumparc__path" pathLength={1} d="M10 190 Q 300 -90 590 190" />
      <circle className="jumparc__dot" r="9" cx="590" cy="190" />
    </svg>
  )
}
