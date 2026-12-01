/**
 * Interruptores de la landing.
 *
 * SHOW_KANGURO: por ahora la landing muestra SOLO TRAZO. Con `false` se ocultan todas las menciones
 * visibles de Kanguro Labs en la página pública. Todo lo de Kanguro (kit de marca en src/brand/,
 * tokens, assets, prompts del logo) se conserva intacto; pasar a `true` las vuelve a mostrar.
 *
 * SHOW_CONTACT: la sección de Contacto está oculta hasta definir el canal (correo, WhatsApp, formulario
 * o agenda). Mientras sea `false`, el botón del hero lleva a "Cómo funciona" en vez de a Contacto.
 *

 * Excepción: el pie de página SIEMPRE dice "Creado por Kanguro Labs" (decisión explícita del usuario).
 *
 * Nota: index.html es estático y no lee estos flags; sus textos (description, og:title) se cambiaron a mano.
 * Al reactivar Kanguro, restaurar allí "un producto de Kanguro Labs" (ver CLAUDE.md).
 */
export const SHOW_KANGURO = false
export const SHOW_CONTACT = false

/** Demo en vivo de la app TRAZO (prototipo, mapa). Se abre en pestaña nueva. */
export const DEMO_URL = 'https://trazo-web.web.app/#/mapa'
