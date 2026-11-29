/** Cinta de capacidades (CSS). No usar para logos de clientes hasta tenerlos. */
export function Marquee({ items }: { items: string[] }) {
  const row = (
    <ul className="marquee__row">
      {items.map((t) => (
        <li key={t}>
          {t}
          <span className="marquee__sep" aria-hidden="true">
            ✦
          </span>
        </li>
      ))}
    </ul>
  )
  return (
    <div className="marquee" aria-label={items.join(', ')}>
      <div className="marquee__track" aria-hidden="true">
        {row}
        {row}
      </div>
    </div>
  )
}
