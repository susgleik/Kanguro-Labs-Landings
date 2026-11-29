# Logo de Kanguro Labs — prompts para Artlist (AI Suite 40K)

Licencia Artlist vigente hasta el **9-dic-2026**: generar y descargar todo antes de esa fecha. Registrar aquí cada prompt usado, la herramienta/modelo, la fecha y el archivo resultante.

## Qué buscamos

Un símbolo (isotipo) que se lea como **canguro** en menos de un segundo y que lleve una **K** escondida o sugerida. Personalidad: **fuerte, veloz, sagaz, ambicioso**. No tierno, no caricatura, no realista.

Paleta (de `src/styles/tokens.css`): fondo `#0C0A09` · marca `#FF5A1F` · crema `#F3EDE2` · chispa `#D4FF3A` (solo un detalle mínimo).

## Reglas para los generadores de imágenes

- Los modelos de imagen **escriben mal** texto. Generar **solo el símbolo, sin letras**. La palabra "KANGURO LABS" se compone después con tipografía (Bricolage Grotesque 800, ya en el proyecto).
- Pedir siempre: vector plano, sin degradados, sin sombras, sin 3D, 1–2 colores, fondo liso.
- Generar **lotes de 8–16** por concepto y elegir; el primer resultado rara vez sirve.
- Salida raster: después hay que **vectorizar y limpiar** (trazar en Illustrator/Inkscape/Figma, o que un diseñador lo pase a SVG). No usar el PNG directo como logo final.

## Prompt base (se pega al inicio de todos los conceptos)

```
Flat vector logo mark, minimal, bold, geometric, sharp angles, solid colors only,
no gradients, no shadows, no 3D, no texture, no text, no letters, no watermark,
centered on a solid near-black background (#0C0A09), main color vivid orange-red (#FF5A1F),
optional tiny accent in lime (#D4FF3A), high contrast, scalable, reads clearly at 32 px.
```

## Prompt negativo (si el modelo lo admite)

```
text, letters, words, watermark, cartoon, cute, mascot, realistic fur, photo, 3D render,
gradient, drop shadow, glow, bevel, mockup, busy background, multiple colors, thin lines
```

## Conceptos (copiar base + concepto)

### A · Canguro en salto, facetado
```
[BASE] + A powerful kangaroo mid-leap built from sharp angular polygon facets, strong thick hind leg
and long tail forming a dynamic diagonal, head forward and determined, single solid silhouette,
speed and strength, geometric low-poly style.
```
⚠ **Riesgo**: el canguro saltando mirando a la derecha se parece al logo de Qantas. Pedir variantes **mirando a la izquierda**, con pose de patada o de impulso, y **sin triángulo/escudo** de fondo.

### B · Monograma K–canguro (el más difícil, el más distintivo)
```
[BASE] + A monogram of the letter K where the vertical stem is the kangaroo's back and torso,
the upper diagonal arm forms its head and ears, and the lower diagonal arm forms its powerful
hind leg and foot; the kangaroo and the letter K share the same shape; clever negative space,
single color, bold thick strokes.
```

### C · Cabeza angular con orejas-K
```
[BASE] + A front-facing angular kangaroo head, tall pointed ears, sharp jaw, determined narrow eyes
as negative space, ears and brow forming a subtle K shape in the negative space, symmetrical,
emblem style, no outline, solid fill.
```

### D · Salto con rastro (conecta con la ruta de TRAZO)
```
[BASE] + A kangaroo silhouette leaping along a parabolic arc trail that ends in a small lime dot,
the arc is a clean thick orange line, the kangaroo is a simple angular silhouette, motion and
ambition, minimal composition, lots of negative space.
```

### E · Pierna y cola (abstracto, patada)
```
[BASE] + An abstract symbol made only of a kangaroo's powerful hind leg, foot and tail in sharp
angular shapes, arranged so the shapes read as the letter K, kicking forward with speed,
no head, no body, strong negative space.
```

### F · Opcional: mascota boxeadora (solo para redes/stickers, no como logo principal)
```
Flat vector mascot, angular stylized kangaroo wearing boxing gloves in a confident stance,
bold shapes, limited palette (#FF5A1F, #F3EDE2, #0C0A09), no text, sticker style, clean edges.
```

## Prompts de refinamiento (sobre la imagen elegida)

- Simplificar: `Simplify this logo mark: remove small details, make shapes bolder, keep the silhouette, same colors.`
- Simetría/limpieza: `Make the shapes cleaner and more geometric with consistent angles, keep the concept.`
- Una sola tinta: `Redraw as a single solid color (#F3EDE2) on #0C0A09 with no other colors.`
- Versión clara: `Same logo mark, solid #0C0A09 on a #F3EDE2 background.`
- Que se vea la K: `Emphasize the letter K hidden in the shape using negative space, keep the kangaroo silhouette readable.`

## Checklist para elegir (descartar si falla alguno)

1. ¿Se lee como canguro en 1 segundo, a 32 px?
2. ¿Se intuye la K (o es lo bastante limpio para añadirla)?
3. ¿Funciona en **una sola tinta** (blanco sobre negro y negro sobre blanco)?
4. ¿Transmite fuerza/velocidad, no ternura?
5. ¿Es lo bastante distinto de logos conocidos de canguros (Qantas y otros)?
6. ¿Aguanta como favicon, avatar redondo y sello en video?

## Después de elegir

1. Vectorizar y limpiar a SVG (isotipo en `public/brand/`).
2. Componer el logotipo: isotipo + "KANGURO LABS" (Bricolage Grotesque 800, "LABS" en `--outback`).
3. Reemplazar `LogoMark`/`Logo`/`Roo` en `src/brand/` y generar favicon, `og:image` y variantes (claro/oscuro/una tinta).
4. Guardar en este archivo el prompt ganador, modelo, fecha y archivo.

## ⚠ Propiedad intelectual (revisar antes de adoptarlo)

- Las licencias de Artlist dicen "sujeto a términos de uso" y no detallan uso comercial ni registro de marca de lo generado. **Leer los términos** y confirmar que se puede usar como marca.
- Las imágenes generadas por IA pueden tener **protección de derechos de autor limitada** y problemas para **registrarse como marca**. Antes de invertir en la identidad, consultar con un abogado de propiedad intelectual (registro de marca en Panamá: DIGERPI, por confirmar) y hacer una **búsqueda de similitud** con otras marcas de canguros.
- Considerar que un diseñador redibuje/refine el símbolo elegido para tener una obra propia y clara.

## Registro de generaciones

| Fecha | Concepto | Herramienta/modelo | Prompt/variante | Archivo | Resultado |
|---|---|---|---|---|---|
| | | | | | |
