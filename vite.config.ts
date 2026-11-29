import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Prerender (SSG) lo hace vite-react-ssg en `npm run build`.
  ssgOptions: {
    script: 'async',
    formatting: 'none',
  },
})
