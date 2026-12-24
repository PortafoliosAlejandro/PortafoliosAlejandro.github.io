# Portafolio de Alejandro García

Sitio personal publicado en <https://portafoliosalejandro.github.io/>.

React 19, TypeScript, Vite y CSS Modules, con Atomic Design. El HTML se genera al compilar, así que se lee completo aunque JavaScript tarde o falle.

## Correrlo

```bash
npm install
npm run dev      # desarrollo
npm run build    # compila en dist/ y genera index.html y 404.html
npm run preview  # revisa lo compilado
npm run lint
```

Cada push a `main` publica el sitio con GitHub Actions.

## Dónde cambiar cada cosa

| Quiero cambiar | Archivo |
| --- | --- |
| Nombre, enlaces, "Sobre mí", terminal y frase del pie | `src/data/profile.ts` |
| Proyectos, capturas y fichas técnicas | `src/data/projects.ts` |
| Tecnologías y niveles | `src/data/skills.ts` (los proyectos donde se usan salen solos) |
| Experiencia y formación | `src/data/experience.ts` |
| Servicios | `src/data/services.ts` |
| Colores, tamaños de letra y espacios | `src/styles/variables.css` |
| Hoja de vida | `public/hoja_de_vida.pdf` (conserva el nombre) |
| Título y descripción para buscadores y redes | `index.html` |

## Agregar una captura

1. Guarda la imagen en `src/assets/<proyecto>/` como `nombre.webp` y una copia de 800 px de ancho como `nombre-800.webp`.
2. Agrégala a `gallery` en `src/data/projects.ts` con su etiqueta, una frase y el texto alternativo.
