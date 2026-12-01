# TODO — Landing de TRAZO · Kanguro Labs

Pendientes del proyecto, separados de [CLAUDE.md](CLAUDE.md) (que guarda el contexto y las decisiones).
Regla: si falta información, no se inventa; se deja `TODO` visible o se omite.

Última revisión: 30-nov-2026.

## Antes de publicar (bloqueantes)

- [ ] **Comprimir los 3 MP4** de `public/media/trazo/` (c3, c7, c13; hoy ~29 MB sin comprimir). Objetivo ≤ 2–3 MB c/u, 1280 px, H.264/WebM, sin audio (ffmpeg: `winget install Gyan.FFmpeg`).
- [ ] **Licencia de IA:** leer los términos de Artlist (uso comercial y qué pasa con lo generado tras el vencimiento) y verificar la licencia de uso comercial de Higgsfield (escenas de Marisol).
- [ ] **Descargar todos los assets de IA antes del 9-dic-2026** (vence la licencia Artlist AI Suite 40K) y registrar prompts en `assets/prompts.md` (prompt, herramienta/modelo, fecha, archivo).
- [ ] **Medir rendimiento** (LCP < 2,5 s en móvil de gama media es una meta, no un hecho) y accesibilidad (contraste AA, teclado, foco, `prefers-reduced-motion`).
- [ ] **Dominio y hosting definitivos** (hoy: GitHub Pages vía `.github/workflows/deploy.yml`). Actualizar `canonical`, OG y sitemap cuando exista el dominio.
- [ ] SEO: sitemap, favicon, imagen OG, revisar `description`/`og:title` en `index.html`.

## Contenido que falta del autor (no inventar)

- [ ] **Canal del CTA:** correo, WhatsApp, formulario o agenda → luego `SHOW_CONTACT = true` en `src/config.ts` y apuntar el CTA del hero a `#contacto`.
- [ ] Página de inversionistas ("La propuesta"): tamaño de la oportunidad, modelo de ingresos, petición/uso de fondos y equipo.
- [ ] **Coherencia pitch vs. widgets:** confirmar el mensaje oficial (conductor en la red / masa crítica vs. "1–2 usuarios por bus bastan") y unificar.
- [ ] Descripción oficial de Kanguro Labs, misión, equipo (nombre y rol del autor y del socio) y otros productos.
- [ ] Razón social / estructura legal para el footer.
- [ ] ¿Se enlaza el video hook (1:45 / 2:13) o la presentación? Si sí, alojarlo en YouTube/Vimeo/Cloudflare Stream (no va en el repo) con carga diferida.
- [ ] Verificar el estado de lo "por confirmar": GPS de MiBus, API de saldo SONDA, SAE de MiBus, dataset Panatrans.

## Demo en vivo

- [x] Enlace a la demo (`DEMO_URL` en `src/config.ts`): botón en el hero y enlace en el pie.
- [ ] Rotular en la landing que la demo es un **prototipo con datos simulados**, si aplica.
- [ ] Decidir si el enlace también va en la sección "La propuesta" o en `ScrollProgress`.

## Kanguro Labs (en pausa: `SHOW_KANGURO = false`)

- [ ] Al reactivar: `SHOW_KANGURO = true` y **restaurar a mano** `description` y `og:title` en `index.html` ("un producto de Kanguro Labs").
- [ ] Paleta "Outback Voltage", tipografías y logo definitivos (validar con el socio; prompts en `assets/logo-prompts.md`).
- [ ] Servicios (confirmar con el socio), casos (ninguno hasta tenerlos), equipo, FAQ y CTA "Agenda una sesión".
- [ ] Foto/video de marca generados en Artlist (antes del 9-dic).
- [ ] Versión en inglés (la estructura está lista para i18n; falta traducir).

## Mejoras técnicas

- [ ] Formulario de contacto (cuando haya canal): validación cliente y servidor, aviso de privacidad (Ley 81/2019), sin guardar datos sin consentimiento.
- [ ] Analítica respetuosa de la privacidad (solo si se decide; avisar al usuario).
- [ ] Revisar `react-helmet-async` (peer hasta React 18) cuando `vite-react-ssg` lo actualice.
- [ ] Tras cambiar dependencias: `pnpm audit`, `pnpm peers check`, `pnpm typecheck`, `pnpm build`.
