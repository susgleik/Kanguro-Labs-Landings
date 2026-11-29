import { Fragment } from 'react'

/** Titular cuyas letras "saltan" en cascada (CSS, delay por letra). Agrupa por palabra para no cortar a media palabra. */
export function JumpText({ text, as: Tag = 'h1' }: { text: string; as?: 'h1' | 'h2' }) {
  let i = 0
  return (
    <Tag className="jumptext" aria-label={text}>
      {text.split(' ').map((word, w) => (
        <Fragment key={w}>
          {w > 0 ? ' ' : null}
          <span aria-hidden="true" className="jumptext__word">
            {Array.from(word).map((ch) => (
              <span key={i} className="jumptext__ch" style={{ ['--i' as string]: i++ }}>
                {ch}
              </span>
            ))}
          </span>
        </Fragment>
      ))}
    </Tag>
  )
}
