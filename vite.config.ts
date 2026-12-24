import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// El sitio se publica como <org>.github.io, por lo que se sirve desde la raíz.
// https://vite.dev/config/
export default defineConfig({
  base: '/',
  plugins: [react()],
  define: { __BUILD_YEAR__: new Date().getFullYear() },
  // Los .webp del sitio van siempre como archivo, para que se puedan guardar en caché.
  build: { assetsInlineLimit: 0 },
})
