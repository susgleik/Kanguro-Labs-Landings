import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// En GitHub Pages el sitio vive en /<repo>/; el workflow define BASE_PATH. En local queda en /.
const base = process.env.BASE_PATH ?? '/'

export default defineConfig({
  base,
  plugins: [react()],
  // Prerender (SSG) lo hace vite-react-ssg en `pnpm build`.
  ssgOptions: {
    script: 'async',
    formatting: 'none',
  },
  // Permite abrir el servidor local a través de un túnel de Cloudflare (`cloudflared tunnel --url ...`).
  // Solo se aceptan subdominios de trycloudflare.com; cualquier otro host sigue bloqueado.
  server: { allowedHosts: ['.trycloudflare.com'] },
  preview: { allowedHosts: ['.trycloudflare.com'] },
})
