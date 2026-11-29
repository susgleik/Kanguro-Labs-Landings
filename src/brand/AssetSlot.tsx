/**
 * Marcador de posición para assets que se generarán en Artlist.
 * `prompt` documenta qué generar (copiar luego a assets/prompts.md). Corte diagonal = lenguaje de velocidad.
 */
export function AssetSlot({
  label,
  prompt,
  ratio = '16 / 9',
}: {
  label: string
  prompt: string
  ratio?: string
}) {
  return (
    <figure className="slot" style={{ aspectRatio: ratio }}>
      <figcaption>
        <strong>{label}</strong>
        <span>{prompt}</span>
      </figcaption>
    </figure>
  )
}
