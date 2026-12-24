import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.tsx'
import './styles/fonts.css'
import './styles/variables.css'
import './styles/global.css'

// `BASE_URL` es "/" porque el sitio se publica en la raíz de <org>.github.io.
const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <BrowserRouter basename={basename}>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// En producción el HTML ya viene generado (ver `scripts/prerender.mjs`).
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
