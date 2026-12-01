# CLAUDE.md — Kanguro Labs · Landing de TRAZO

Contexto para construir la **landing page de TRAZO**, producto de **Kanguro Labs** (empresa que el autor, Angel Hernández, y un socio van a fundar). La landing vive en este repo, independiente de `trazo-presentation`; de allí solo se toman ideas, texto y assets.

- Idioma: **español (Panamá)**. Dejar la estructura lista para i18n (EN) sin traducir todavía.
- Relación de marcas: **TRAZO es un producto de Kanguro Labs** (confirmado por el autor). Se comunica como "TRAZO · un producto de Kanguro Labs". Kanguro Labs es la marca paraguas; TRAZO es la marca protagonista de esta landing. Este repo puede crecer después a una landing de Kanguro Labs con TRAZO como primer producto del portafolio.
- **Estado actual (29-nov-2026): la landing pública muestra SOLO TRAZO. Kanguro Labs está oculto temporalmente.**
  - Interruptor: `SHOW_KANGURO` en `src/config.ts` (hoy `false`). Con `false` se ocultan las menciones visibles de Kanguro (eyebrow del hero, pie de página, TODO de Estado). El build publicado (`dist`) no contiene la palabra "kanguro" (verificado).
  - **Se conserva todo lo de Kanguro**, sin borrar nada: kit de marca (`src/brand/`, páginas de dev `/brand.html`, `/transitions.html`, `/dawn-options.html`), tokens "Outback Voltage", `assets/logo-prompts.md`, paleta, dirección de marca y estructura de la landing de consultora descritas más abajo.
  - `index.html` es estático y no lee el flag: se cambiaron a mano `description` y `og:title` (antes: "TRAZO, un producto de Kanguro Labs: …" y "TRAZO · un producto de Kanguro Labs"). **Al reactivar Kanguro, restaurar esos textos** y poner `SHOW_KANGURO = true`.
  - **Contacto oculto** con `SHOW_CONTACT = false` en `src/config.ts` (el componente `Contact` se conserva). Mientras tanto el botón del hero dice "Cómo funciona" y lleva a `#aportes`. Al definir el canal de contacto, poner `SHOW_CONTACT = true` y volver a apuntar el CTA a `#contacto`.
  - `ExpandModal` (`components/ExpandModal.tsx`) es el panel reutilizable (FLIP desde la tarjeta, `<dialog>`, Esc, bloqueo de scroll, Anterior/Siguiente); lo usan Problema y Solución.
  - Las secciones "Dirección de marca (Kanguro Labs consultora)" y "Relación de marcas" siguen siendo el plan; solo están en pausa.

## Objetivo

1. Llamar la atención con una experiencia **innovadora y memorable** (scroll narrativo, movimiento, detalle visual), sin sacrificar claridad ni velocidad.
2. Explicar TRAZO en pocos segundos y con honestidad: es una **propuesta/MVP en definición**, no un producto en producción.
3. Convertir con **un solo CTA principal**: "Hablemos / Solicita una demo" (formulario + correo; canal exacto en TODO).

## Dirección de marca (NUEVA, 28-nov-2026): Kanguro Labs es una consultora con producto propio

El alcance cambió: este repo es la **landing de Kanguro Labs como consultora tecnológica** (referentes que dio el autor: kuarco.com, hypernovalabs.com y rootstack.com), y **TRAZO es el desarrollo interno / producto propio** que demuestra capacidad. Estructura de referentes observada (solo del texto de sus páginas; colores, tipografía y movimiento no se pudieron verificar): hero con promesa + CTA, franja de logos/cifras, servicios, productos propios en sección aparte, método de trabajo en fases, casos, FAQ, CTA final. CTAs típicos: "Agenda una sesión / Habla con un experto".

**Diferenciador de Kanguro:** (a) personalidad de marca fuerte y rápida en vez de "corporativo azul + IA"; (b) producto propio real (TRAZO) como prueba, no solo servicios; (c) honestidad: **sin logos de clientes, cifras de proyectos ni certificaciones inventadas**. Todo lo que aún no existe va como `TODO` o se omite.

**Personalidad (el canguro):** fuerte · veloz · sagaz · ambicioso. "Agresivo" = ambición, velocidad y ejecución; **no** atacar a competidores por nombre ni prometer lo que no hay.

**Paleta propuesta "Outback Voltage"** (provisional; validar con el socio; definir en `tokens.css`):

| Token | Valor | Rol |
|---|---|---|
| `--void` | `#0C0A09` | fondo principal oscuro (negro cálido) |
| `--earth` | `#1C1512` | superficies/tarjetas oscuras |
| `--outback` | `#FF5A1F` | color de marca: naranja-rojo tierra, CTA, énfasis |
| `--ochre` | `#F2A43A` | secundario cálido, brillos, degradados con `--outback` |
| `--bone` | `#F3EDE2` | texto sobre oscuro, secciones claras |
| `--volt` | `#D4FF3A` | acento eléctrico ("velocidad"), micro-detalles, solo 1 por vista |
| `--dust` | `#8A7F76` | texto secundario |

Regla: dominante oscuro + `--outback` como protagonista, `--volt` como chispa mínima. Evitar azul/violeta "IA genérica". **TRAZO conserva su propio mundo (azul noche → amanecer ámbar)**: al entrar a su sección el fondo cambia de negro cálido a azul noche, marcando "producto propio, otra identidad dentro de la casa".

**Ideas de diseño y movimiento:**
- Tipografía enorme y cinética (display condensado/grotesk pesado + sans de lectura); titulares que "saltan" con curva `back.out` (rebote de canguro).
- Cortes diagonales entre secciones (velocidad) y un trazo de salto (arco parabólico SVG) que recorre la página y aterriza en el CTA.
- Hover "golpe": desplazamiento rápido con micro-shake; cursor personalizado en desktop.
- Marquee de capacidades (no de logos falsos).
- Logo: monograma "K" con arco de salto, o silueta angular de canguro (poligonal, no caricatura). Tagline candidatas: "Software que salta más lejos." · "Velocidad con criterio." · "Ideas que llegan de un salto." (por elegir).
- Fotografía/video generado con Artlist (antes del 9-dic): outback al amanecer, movimiento, siluetas; sin texto ni marcas dentro.

**Estructura de la landing de Kanguro:** Hero → Qué hacemos (servicios: **TODO confirmar con el socio**, p. ej. consultoría, software a medida, IA/automatización) → **Labs: nuestros desarrollos** (TRAZO, ancla; "en definición") → Cómo trabajamos (fases propias: Observar → Saltar/prototipo → Medir → Escalar) → Casos (TODO: ninguno hasta tenerlos) → Equipo (TODO) → FAQ → CTA "Agenda una sesión". TRAZO puede tener además su propia página/sección con el concepto de amanecer descrito abajo.

## Concepto creativo de la sección/página TRAZO (propuesto)

Reutilizar el arco narrativo del video hook: **de la oscuridad azul fría de las 5 a.m. al amanecer cálido** cuando entra TRAZO. La página entera es ese amanecer mientras se hace scroll: el fondo y la luz pasan de azul noche a ámbar.

Secuencia de secciones (ajustable):
1. **Hero** — noche, parada vacía, pregunta "¿Cuándo pasa el bus?". Una línea de ruta (el "trazo") se dibuja con el scroll. CTA visible.
2. **El problema** — información fragmentada, sin aviso de incidentes, recarga con filas. Dos o tres escenas cortas, tono neutral.
3. **La solución** — 3 capas + 2 extensiones, como un mapa de ruta interactivo (el trazo conecta las paradas = capas).
4. **Aportes destacados** — datos propios con respaldo · reportes confirmados + cambio de ruta · recarga digital y aviso de saldo. Mockups reales de la app (hechos aparte, ver `mockups-video.html` en `trazo-presentation`).
5. **Para quién** — pasajero, operador, ATTT.
6. **Cómo encaja** — "Una capa sobre lo que Panamá ya opera": no reemplaza SONDA, MiBus ni Metro.
7. **Piloto y estado honesto** — 3 fases con grupo de control; qué está confirmado y qué no.
8. **Kanguro Labs** — quiénes somos (TODO), "TRAZO es un producto de Kanguro Labs".
9. **Contacto/CTA** y footer.

Ideas de wow (usar con criterio, una o dos, no todas): trazo de ruta animado por scroll (SVG path), transición de color noche→amanecer, escena 3D ligera (react-three-fiber) de una parada/ruta, cursor/hover magnético, tipografía grande cinética, mockup de teléfono con ETA/alerta/aviso de saldo que reacciona al scroll. Todo con `prefers-reduced-motion` respetado y fallback estático.

## Stack (decidido)

**Vite + React + TypeScript**, una sola página (SPA). Razón: el autor quiere React, la landing no necesita SSR, y da máxima libertad para animación.

| Pieza | Elección |
|---|---|
| Animación | GSAP + ScrollTrigger (scroll narrativo, SVG draw) y/o Motion (`motion/react`) para micro-interacciones |
| 3D (opcional, solo una escena) | react-three-fiber + drei; carga diferida (`lazy`) y fallback sin WebGL |
| Estilos | CSS con variables (archivo de tokens) o Tailwind leyendo esos tokens; elegir uno al iniciar y no mezclar |
| Smooth scroll | Lenis (opcional) |
| SEO / prerender | `vite-react-ssg` (SSG: HTML completo en build + hidratación) + meta/OG en `index.html`. Build: `pnpm build`; verificado que `dist/index.html` trae el texto |
| Hosting | Cloudflare Pages o Vercel (por confirmar) |

Alternativa considerada: Astro con islas React (mejor SEO/rendimiento por defecto). Se descarta por ahora porque la prioridad es el impacto visual e interactivo; reconsiderar si el SEO orgánico pasa a ser prioridad.

## Estructura del código (scaffold creado)

- **Gestor de paquetes: pnpm (único).** Por seguridad **no usar npm ni yarn** (ni `npx`; usar `pnpm dlx` solo si es imprescindible). Siempre commitear `pnpm-lock.yaml`; no crear `package-lock.json`. Instalar con `pnpm install` (`--frozen-lockfile` en CI). Antes de agregar una dependencia: revisar mantenimiento y no aprobar scripts de instalación (`pnpm approve-builds`) sin entender qué hacen.
- `pnpm dev` · `pnpm build` (prerender) · `pnpm typecheck`.
- `src/styles/tokens.css` — **único** lugar de colores/tipografía. `src/styles/global.css` — estilos base y cielo noche→amanecer (`.sky`, variable `--p`).
- `src/hooks/useDawn.ts` — GSAP ScrollTrigger anima `--p`. `src/components/Hero.tsx` — ruta SVG que se dibuja con el scroll.
- **Página TRAZO actual (`/`)**, en orden: `Hero` (video c3, parada de madrugada) → `Problem` (3 tarjetas grandes con entrada escalonada y luz que sigue el mouse: c4 duda, c7 torniquete, c8 fila; al hacer click se abre un `<dialog>` nativo con animación FLIP desde la tarjeta, texto ampliado, "Con TRAZO" y un widget interactivo por escena en `components/problem/Widgets.tsx`: comparador Hoy/Con TRAZO, slider de saldo + aviso, fila con recarga digital; navegación Anterior/Siguiente, cierra con Esc/fondo/×. Los widgets son **simulaciones sin datos reales**; el "mínimo del viaje" es ilustrativo, no la tarifa) → `Reveal` (logo TRAZO animado + "Una capa sobre lo que Panamá ya opera") → `SunDivider` (**opción E elegida**: transición discreta sin sol grande; velo de horizonte en degradado que funde la noche con el tono cálido de Features + conector teal "trazo" que cruza la frontera con el punto ámbar del logo de TRAZO en el centro y un destello viajero; con el scroll el conector se dibuja y el punto aparece vía GSAP; capas z: velo 0 < Reveal 1 < conector/punto 3 < contenido de Features 4; el conector sigue, debajo del titular, en el tronco/riel de los 3 aportes) → `Features` (la ruta "trazo" baja del titular y se bifurca en 3 nodos; los 3 aportes se ven a la vez, cada uno con su teléfono y su propia animación; en escritorio las 4 filas de cada columna (etiqueta, título, texto, teléfono) se alinean con **subgrid** para que los 3 teléfonos queden a la misma altura aunque el texto ocupe distinto número de líneas: ETA con cuenta regresiva, alerta con ruta alterna que se dibuja, saldo con pulso y botón "Recargar"; las animaciones corren solo mientras la sección está en pantalla) → `Dawn` (**J5 + D1 elegidas**: la foto/video c13 "amanece" con el scroll —entra fría y tenue y se calienta a su luz dorada con `--t` 0→1 vía GSAP— y se funde con Features con un velo en degradado `--edge`, sin líneas ni cortes; una notificación de TRAZO (simulación, rotulada) cuenta 3, 2, 1 y marca "Llegó" cuando el bus llega, solo mientras la sección está en pantalla; con reducir movimiento queda en "Llegó" y la foto en su tono final; alto proporcional al video 16:9 (`clamp(520px, 56.25vw, 92svh)`) para que no se vea recortado; el video se reproduce **una vez y se queda en el último cuadro** (`loop={false}`, evita el salto del bucle); la sombra de lectura es solo detrás del texto y el borde inferior se funde con `Solution` mediante `.dawn::after` (degradado a `--paper`, alto `--fade`), con el texto colocado por encima del degradado) → `Solution` (5 tarjetas interactivas —3 capas + 2 extensiones— con entrada escalonada, luz que sigue al mouse e ícono propio; al click abren el mismo panel `ExpandModal` que Problema, con una simulación por pieza en `components/solution/Widgets.tsx`: cascada de fuentes de posición GPS→compartida→horario, reporte que se confirma y recalcula la ruta, buses agrupados/hueco de frecuencia, historial de la tarjeta con consentimiento, conteo anónimo BLE en el andén. Todas son **simulaciones sin datos reales**; los umbrales y "mínimo del viaje" son ilustrativos; el GPS oficial, el SAE y la API de saldo se rotulan "por confirmar") → `Status` (id `propuesta`; **entra con animación escalonada al llegar a ella** —`useInView` + clase `.status--in`; antes las animaciones corrían al cargar y la sección aparecía "de golpe"—; **título "La propuesta"**, pensada para inversionistas: encabezado corto "Propuesta y MVP en definición" + una frase honesta + 3 pestañas: **Go-to-market** (por defecto; pitch del autor ante SONDA, siempre rotulado como **hipótesis del equipo**: jóvenes de 18 a 24 años (decisión del autor, 29-nov-2026: por ahora no se apunta a menores de edad), red de pasajeros con consentimiento y ley de protección de datos, conductor en la red, masa crítica sin cifra, aviso de saldo; con simulación en `components/status/NetworkWidget.tsx`), **Piloto** (3 fases clicables con grupo de control) y **Qué construimos** (8 entregables). **Decisión del autor (29-nov-2026):** se quitó el filtro "hecho / meta de diseño / por confirmar" (21 tarjetas con borde izquierdo) y la pestaña "Fuera de alcance": son material para una reunión técnica posterior, no para la página de inversionistas; ese contenido sigue en este archivo. No llenar esta sección de contenido: mantenerla corta. Faltan datos del autor para completar la página de inversionistas: tamaño de la oportunidad, modelo de ingresos, la petición/uso de fondos y el equipo; **no inventarlos**) → `Contact` (**oculta**, ver `SHOW_CONTACT`) → `Footer` (**rediseñado**: es el final del recorrido —"Fin del recorrido · Gracias por recorrer TRAZO."—; **mapa de ruta** navegable con una parada por sección que se dibuja al llegar (lista compartida en `src/sections.ts`, la misma que usa `ScrollProgress`); marca y aviso de estado —TRAZO no reemplaza ni es producto de SONDA/ATTT/Metro/MiBus—; insignias "Escenas generadas con IA" y "Maquetas con datos simulados"; botón "Volver arriba"; © 2026; marca "TRAZO" grande en contorno de fondo; estilos en `styles/footer.css`; en móvil el mapa pasa a vertical). Estilos en `src/styles/trazo.css`. `BgVideo` reproduce solo en pantalla, sin audio, y respeta `prefers-reduced-motion`/ahorro de datos (queda el póster).
- **Assets TRAZO** en `public/media/trazo/`: pósters JPG 1600 px optimizados (115–180 KB) y 3 clips MP4 copiados tal cual de `trazo-presentation/Video-assets/clips` (c3, c7, c13; ~29 MB en total, **sin comprimir**). Pendiente: comprimir los MP4 (objetivo ≤ 2–3 MB c/u, 1280 px, H.264/WebM, sin audio) con ffmpeg (`winget install Gyan.FFmpeg`) antes de publicar. El video completo de 1:45 (`trazo-video.mp4`, ~198 MB) **no va en el repo**: alojarlo en YouTube/Vimeo/Cloudflare Stream y enlazarlo/embeberlo con carga diferida.
- **Reglas con las escenas de Marisol:** son imágenes/video generados con IA → mantener el rótulo "Escenas ilustrativas generadas con IA" y **verificar la licencia de uso comercial de la herramienta de generación (Higgsfield) antes de publicar**. No usar escenas que insinúen inseguridad del barrio; no recrear marcas reales. Maquetas del teléfono = "datos simulados".
- Logo TRAZO: `public/media/trazo/logo-trazo*.svg` y componente `TrazoMark`; colores en tokens `--trazo-teal/#19B5A5`, `--trazo-navy/#0F1B2D`, `--trazo-amber/#F5A623`.
- `src/components/*` — una por sección; `src/pages/Landing.tsx` las ensambla; `src/main.tsx` usa `vite-react-ssg/single-page` (**sin react-router**, una sola página).
- **Kit de marca provisional** (`src/brand/`, estilos en `brand.css`, solo usa tokens): `Logo`/`LogoMark` (K + arco de salto), `Roo` (silueta poligonal, cruda), `JumpArc` (arco que se dibuja), `JumpText` (titular cuyas letras saltan, agrupado por palabra), `OutbackScene` (sol + dunas SVG con parallax de mouse), `Marquee`, `PhoneMock` (pantallas TRAZO ETA/alerta/saldo, datos ilustrativos), `AssetSlot` (marcador con el prompt a generar en Artlist). Verlo: `pnpm dev` → `/brand.html` (página **solo de desarrollo**, `noindex`, no entra al build). Todo es reemplazable por assets definitivos; respetan `prefers-reduced-motion`.
- **Orden de CSS (trampa):** `main.tsx` importa `global.css` DESPUÉS de los CSS que cargan los componentes, así que `.section`/`.section--paper` pisan reglas de una sola clase. Para sobrescribir padding/fondo de una sección usar `.section.mi-seccion` (como `.section.features`).
- Para verificar el diseño final sin esperar transiciones, capturar con Chrome headless y `--force-prefers-reduced-motion`.
- **Páginas solo de desarrollo** (no entran al build): `/brand.html` (kit de marca) y `/transitions.html` (comparador de las 5 opciones A–E de la transición Reveal → Features; se eligió la E y ya está aplicada; la página queda como referencia por si se quiere cambiar).
- **Unión Features → Dawn:** la versión con líneas (re-unión de caminos + conector) se descartó por fea y se eliminó; se aplicó J5 + D1 (elegidas en `/dawn-options.html`, que queda como referencia).
- **Coherencia pendiente (pitch vs. widgets):** el pitch dice que el conductor debe estar en la red y que hace falta masa crítica; el widget de Solución (Capa 1) dice "según el diseño, 1–2 usuarios por bus bastan (por validar en el piloto)" (de los documentos del reto). No son necesariamente contradictorios (1–2 usuarios bastan para dar la posición de un bus ya identificado), pero conviene que el autor confirme el mensaje oficial y se unifique.
- Todo código con `window`/GSAP va en `useEffect` (el prerender corre en Node).
- Seguridad de dependencias (estado verificado): `pnpm audit` → sin vulnerabilidades conocidas (se eliminó `react-router-dom`, que tenía avisos sin parche compatible). Si algún día se necesitan varias rutas, usar el modo con router solo con `react-router-dom` >= 7.18 y revisar compatibilidad con `vite-react-ssg`.
- `react-helmet-async@1.x` (dependencia de `vite-react-ssg`) declara peer hasta React 18: aceptado y documentado en `pnpm-workspace.yaml` (`peerDependencyRules`). Verificado: build, prerender y carga en Chrome headless sin errores en consola. Revisar cuando `vite-react-ssg` lo actualice.
- Tras cambiar dependencias, correr: `pnpm audit`, `pnpm peers check`, `pnpm typecheck`, `pnpm build`.

## Identidad visual

Kanguro Labs tiene identidad propia; TRAZO hereda el arco **azul frío → amanecer cálido** del video, que además encaja con el ocre cálido de Kanguro. **Paleta provisional** (validar con el socio; definir como variables en un único archivo de tokens, sin colores hardcodeados en componentes):

| Token | Propuesta | Uso |
|---|---|---|
| `--night` | azul noche profundo (~`#0B1530`) | inicio de página, fondos oscuros |
| `--dawn` | ámbar/ocre cálido (~`#F2A43A`) | color de marca Kanguro, CTA, resplandor |
| `--sunrise` | coral/naranja suave | transición |
| `--ink` | casi negro azulado | texto |
| `--paper` | crema/blanco cálido | secciones claras |
| `--signal` | teal/azul claro | acento frío, datos, línea de ruta |

Tipografía: 1 display con carácter + 1 sans de lectura (por elegir; Google Fonts, máx. 2 familias). Logo: por crear (idea: salto de canguro simplificado para Kanguro; "trazo" como línea continua para TRAZO). No usar stock genérico. Contraste AA, mobile-first (360 px), 16 px de gutter.

## Trabajo con IA — licencia Artlist

- **Logo de Kanguro Labs:** el monograma "K" actual (`src/brand/Logo.tsx`) es provisional y demasiado simple. Prompts y checklist para generarlo en Artlist en [assets/logo-prompts.md](assets/logo-prompts.md) (símbolo sin texto; el logotipo se compone con tipografía; vectorizar después; ojo con la semejanza con Qantas y con la protección de marca de imágenes de IA).


Licencia verificada (PDF del autor): **Artlist · "AI Suite 40K"**, licencia **FZ6EMQ**, titular Angel Hernández, vigente **10-nov-2026 a 9-dic-2026**. (El nombre correcto es **Artlist**, no AIrlist.)

- **La licencia vence el 9-dic-2026.** Generar y descargar todos los assets de IA (imágenes, video, música) **antes de esa fecha** y guardarlos en el repo/carpeta de assets.
- El PDF dice "sujeto a los términos de uso" y no detalla uso comercial ni qué pasa con lo generado tras el vencimiento: **leer los términos de Artlist antes de publicar** y no asumir derechos más allá de lo escrito. Guardar el PDF de la licencia fuera del repo (contiene datos personales; no versionarlo).
- Registrar en `assets/prompts.md`: prompt, herramienta/modelo, fecha y archivo resultante.
- Sin texto ni logos dentro de imágenes/video generados; los mockups de UI se hacen aparte. No recrear marcas reales (Metro, MiBus, SONDA).
- Optimizar antes de usar en web: imágenes WebP/AVIF, video corto en MP4/WebM comprimido con `poster`, lazy-load.

## TRAZO — datos de producto

**Una frase:** capa de integración y servicio **sobre** lo que Panamá ya opera (recaudo SONDA ABT, GPS de MiBus, Metro). **No reemplaza nada**: no cobra, no despacha, no vende pasajes, no procesa pagos. Entrega información verificada a **pasajero, operador y ATTT**.

**Principio:** TRAZO construye solo lo que hoy no existe; lo que ya está en producción se consume o se menciona.

**Origen:** propuesta para el *Desafío SONDA Mobility Panamá* (https://www.sonda.com/landings/desafio-mobility-panama). Definición 25-oct-2026; propuesta MVP 6-nov-2026.

**Problema:** información fragmentada por modo; sin feed GTFS oficial publicado (existe un dataset comunitario, Panatrans, por verificar); nadie avisa a tiempo de choques, protestas, huelgas o cierres; la recarga depende del efectivo y de filas en máquinas; no hay indicador común de regularidad para operador/ATTT.

**Solución (3 capas + 2 extensiones):**
1. **Datos** — feed GTFS + GTFS-Realtime abierto y API. Prioridad de posición: GPS oficial MiBus → ubicación compartida por usuarios ("voy en este bus") → horarios. Preparada para sumar Línea 3 y teleférico.
2. **Pasajero** — app con planificador Metro + MiBus, ETAs, alertas y **reportes ciudadanos confirmados** (se confirman cruzándolos con GPS/validaciones; el pasajero cambia de ruta, TRAZO no redirige buses).
3. **Coordinación** — regularidad, huecos de frecuencia y agrupamiento para operador y ATTT (en el MVP, con datos simulados).
4. **Ext. A · Recarga digital y aviso de saldo** — aviso de saldo bajo con botón "Recargar", mapa de puntos de recarga. No procesa pagos ni guarda dinero. Premio único opcional pagado por banco/billetera socio.
5. **Ext. B · Flujo en estaciones** — conteo anónimo por BLE entre teléfonos, sin hardware nuevo, 0 identificadores almacenados; TRAZO solo *recomienda*.

**Los 3 aportes destacados:** datos propios con respaldo · reportes confirmados + cambio de ruta · recarga digital y aviso de saldo.

**Inclusión financiera:** que quien usa efectivo dé un primer paso digital (recargar por canal digital). Neutral entre bancos y wallets. Sin línea base **no se inventan cifras**.

**Stack MVP (solo a nivel alto en la landing):** Flutter, Python/FastAPI, PostgreSQL+PostGIS, AWS, Terraform.

**Piloto:** 3 fases con grupo de control (línea base → aviso de saldo + mapa → premio único). Métricas: % recargas digitales, recargas en máquina en hora de fila, repetición a 30/60 días, cuentas abiertas (socio).

**Fuera de alcance (no prometer):** quitar al segundo tripulante, scoring crediticio, control de torniquetes, puntos por viaje, custodia de pagos, reemplazar SONDA/MiBus/Metro, interior del país.

### Reglas de redacción (heredadas de TRAZO, obligatorias)

- Distinguir siempre **meta de diseño** vs. **dato verificado** vs. **por confirmar**. Las metas (p95 ≤ 300 ms, 99,9 %, alerta ≤ 60 s, etc.) **no son mediciones**: nunca como logros.
- **No inventar cifras** (inclusión, tamaño del piloto, usuarios, ahorros, CAPEX/OPEX).
- TRAZO **"recomienda"**, no "controla".
- No afirmar integraciones no confirmadas: GPS de MiBus, API de saldo SONDA, SAE de MiBus, Línea 3, teleférico. Decir "tiempos de llegada" en general.
- Tono neutral con protestas/huelgas; "premio único" ≠ descuento en pasaje.
- No mostrar ni insinuar que un barrio es inseguro.
- No presentar TRAZO como producto de SONDA, ATTT, Metro o MiBus ni usar sus logos sin permiso. Estado honesto: **propuesta / MVP en definición**.
- Cifras de la simulación 3D de San Miguelito: rotular "simulación".
- Los .md de `trazo-presentation` son conversiones de PDF; ante duda, el PDF manda.

### Assets reutilizables de `trazo-presentation` (copiar solo si aportan)

Narrativa del video (Marisol, 5 a.m., San Miguelito), mockups de app (`mockups-video.html`, `tarjetas-video.html`), maquetas 3D HTML (opcionales y pesadas; usar como enlace/demo, no en el hero).

## Lineamientos de implementación

- Meta de rendimiento (**es una meta, medirla antes de afirmarla**): LCP < 2,5 s en móvil de gama media. Código dividido, 3D y video con carga diferida, fuentes con `font-display: swap`.
- Accesible: HTML semántico, `alt`, foco visible, teclado, `prefers-reduced-motion`.
- SEO: `lang="es-PA"`, title, description, Open Graph, sitemap, favicon.
- Sin tracking ni cookies de terceros hasta decidirlo; si se agrega analítica, que respete privacidad y se avise.
- Formulario de contacto: validación cliente y servidor, aviso de privacidad (Ley 81/2019 como referencia), sin guardar datos sin consentimiento.
- Secretos en `.env`, nunca en el repo.

## TODO / pendientes del autor

Resueltos: stack (Vite+React+TS), relación TRAZO↔Kanguro (producto de Kanguro), reglas de redacción, lineamientos, licencia de IA (Artlist, vence 9-dic-2026).

Abiertos (no inventar; dejar `TODO` visible en la página hasta que se definan):
1. Nombre de dominio y hosting.
2. Paleta, tipografías y logo definitivos (validar con el socio).
3. Canal del CTA: correo, WhatsApp, formulario o agenda.
4. Descripción oficial de Kanguro Labs, misión, equipo (nombre y rol del autor y del socio) y otros productos.
5. Razón social / estructura legal para el footer (aún no existe).
6. Términos de uso de Artlist: confirmar uso comercial y qué ocurre con lo generado tras el 9-dic-2026.
7. ¿Se enlaza el video hook o la presentación en la landing? (el video dura 2:13 y es del reto SONDA).
8. Versión en inglés.

## Reglas al trabajar este repo

- Colores solo vía tokens; componentes sin valores hardcodeados.
- Si falta información, `TODO` visible en vez de inventar.
- Commits pequeños y descriptivos; no commitear sin que el autor lo pida.
- **Git: nunca agregar a Claude como co-autor** ni ninguna firma/atribución de Claude en commits o PR (sin `Co-Authored-By: Claude`, sin "Generated with Claude Code"). Los commits van solo a nombre del autor, por tipo (`feat`, `fix`, `style`, `docs`, `chore`, `refactor`). Pedir confirmación antes de reescribir historial o hacer `push --force`.
- **Formato de commits:** los mensajes van **en inglés**. Los paquetes de commits se entregan como **comandos válidos de PowerShell** (`git add ...` + `git commit -m "type: message"`), uno por paquete y en orden de dependencia; si un archivo mezcla cambios, indicar `git add -p`.
- **Animaciones por llegada:** para que una sección anime cuando el usuario llega a ella (no al cargar la página) usar el hook `useInView` (`src/hooks/useInView.ts`) y activar las transiciones con una clase tipo `--in`; así se mantiene la sensación de avanzar por la página.
- **Progreso de lectura:** `ScrollProgress` (barra superior + línea de ruta fija a la derecha en pantallas ≥ 1180 px con una parada por sección: Inicio, El problema, Tres aportes, La solución, La propuesta; cada parada enlaza a su sección y la línea se llena con el scroll). Si se agrega una sección nueva a la navegación, añadirla a `STOPS` en `src/components/ScrollProgress.tsx` y darle `id`.
- Pendientes detallados en [TODO.md](TODO.md); guía de arranque local en [docs/setup-local.md](docs/setup-local.md).
- **Demo en vivo:** `DEMO_URL` en `src/config.ts` (https://trazo-web.web.app/#/mapa); botón "Ver demo en vivo" en el hero y enlace en el pie.
- Actualizar este archivo cuando se cierren pendientes.
