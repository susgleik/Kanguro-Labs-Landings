# Setup local

Guía para correr la landing de TRAZO en tu máquina.

## Requisitos

| Herramienta | Versión | Nota |
|---|---|---|
| Node.js | >= 22 | `node -v` |
| pnpm | >= 11 (el repo fija `pnpm@11.1.2`) | **Único gestor permitido**: no usar `npm`, `yarn` ni `npx` |
| Git | cualquiera reciente | |

Si no tienes pnpm, activa Corepack (viene con Node) y respeta la versión del `package.json`:

```powershell
corepack enable
corepack prepare pnpm@11.1.2 --activate
pnpm -v
```

## Primer arranque

```powershell
git clone <url-del-repo> kanguro-labs-landing
cd kanguro-labs-landing
pnpm install
pnpm dev
```

`pnpm dev` levanta Vite (por defecto en http://localhost:5173).

> Si `pnpm install` pide aprobar scripts de instalación, **no los apruebes** (`pnpm approve-builds`) sin entender qué hacen.

## Comandos

| Comando | Qué hace |
|---|---|
| `pnpm dev` | Servidor de desarrollo con recarga en caliente |
| `pnpm typecheck` | Revisión de tipos (`tsc --noEmit`) |
| `pnpm build` | Build de producción con prerender (SSG con `vite-react-ssg`) en `dist/` |
| `pnpm preview` | Sirve `dist/` localmente para probar el build |
| `pnpm audit` | Vulnerabilidades conocidas de dependencias |
| `pnpm peers check` | Revisa peer dependencies |

Tras cambiar dependencias, correr en orden: `pnpm audit`, `pnpm peers check`, `pnpm typecheck`, `pnpm build`.

## Páginas solo de desarrollo

Con `pnpm dev` están disponibles (no entran al build):

- `/brand.html` — kit de marca provisional de Kanguro Labs.
- `/transitions.html` — comparador de transiciones (se eligió la E).
- `/dawn-options.html` — opciones de la sección Dawn (se eligió J5 + D1).

## Interruptores y configuración

En [src/config.ts](../src/config.ts):

| Constante | Hoy | Efecto |
|---|---|---|
| `SHOW_KANGURO` | `false` | Oculta las menciones visibles de Kanguro Labs |
| `SHOW_CONTACT` | `false` | Oculta la sección Contacto (el CTA del hero lleva a "Cómo funciona") |
| `DEMO_URL` | `https://trazo-web.web.app/#/mapa` | Enlace a la demo en vivo (hero y pie) |

Colores y tipografías viven **solo** en `src/styles/tokens.css`.

## Probar el build como en producción

```powershell
pnpm build
pnpm preview
```

En GitHub Pages el sitio vive en `/<repo>/`; el workflow define `BASE_PATH`. Para simularlo en local:

```powershell
$env:BASE_PATH = "/kanguro-labs-landing/"
pnpm build
pnpm preview
Remove-Item Env:BASE_PATH
```

## Despliegue

Cada push a `main` dispara `.github/workflows/deploy.yml`: `pnpm install --frozen-lockfile` → `pnpm typecheck` → `pnpm build` → GitHub Pages.

## Compartir el servidor local (opcional)

Vite acepta subdominios de `trycloudflare.com`:

```powershell
cloudflared tunnel --url http://localhost:5173
```

## Problemas frecuentes

- **`window is not defined` en `pnpm build`:** el prerender corre en Node; todo código con `window`/GSAP va dentro de `useEffect`.
- **Una regla CSS de sección no aplica:** `global.css` se importa después de los CSS de componentes; usa `.section.mi-seccion` para ganar especificidad.
- **Comprobar el diseño sin esperar animaciones:** Chrome headless con `--force-prefers-reduced-motion`.
- **Se creó `package-lock.json`:** bórralo; solo se versiona `pnpm-lock.yaml`.

## Convenciones de commits

Mensajes en inglés, tipo `feat|fix|style|docs|chore|refactor` (`git commit -m "type: message"`). Más reglas en [CLAUDE.md](../CLAUDE.md).
