import {
  siCss,
  siEjs,
  siExpress,
  siGit,
  siGithub,
  siGsap,
  siHtml5,
  siJavascript,
  siJsonwebtokens,
  siKnexdotjs,
  siLeaflet,
  siMysql,
  siNodedotjs,
  siPython,
  siReact,
  siReactrouter,
  siThreedotjs,
  siTypescript,
  siVite,
} from 'simple-icons'

/** Datos mínimos de un logo: el `path` SVG (viewBox 24×24) de Simple Icons. */
export type LogoPath = { path: string }

export type Tech = {
  name: string
  /** Logo oficial (Simple Icons). Si falta, se muestra un monograma. */
  logo?: LogoPath
  /** Recorte del SVG, para logos que en pequeño no se leen completos. */
  viewBox?: string
  /** Color del logo, ajustado para verse bien sobre fondo oscuro. */
  color: string
  /** Monograma cuando no hay logo oficial. */
  abbr?: string
}

/**
 * Catálogo de tecnologías con su logo y color de marca.
 * Las marcas con color negro se muestran en blanco para que se lean sobre el fondo oscuro.
 */
export const tech = {
  html: { name: 'HTML5', logo: siHtml5, color: `#${siHtml5.hex}` },
  css: { name: 'CSS3', logo: siCss, color: '#8f6fd8' },
  javascript: { name: 'JavaScript', logo: siJavascript, color: `#${siJavascript.hex}` },
  typescript: { name: 'TypeScript', logo: siTypescript, color: '#4a8fe0' },
  react: { name: 'React', logo: siReact, color: `#${siReact.hex}` },
  reactRouter: { name: 'React Router', logo: siReactrouter, color: '#f44250' },
  vite: { name: 'Vite', logo: siVite, color: '#a78bfa' },
  node: { name: 'Node.js', logo: siNodedotjs, color: `#${siNodedotjs.hex}` },
  express: { name: 'Express', logo: siExpress, color: '#f5f7fb' },
  ejs: { name: 'EJS', logo: siEjs, color: `#${siEjs.hex}` },
  mysql: { name: 'MySQL', logo: siMysql, viewBox: '13.6 2.9 10.2 10.2', color: '#5d9fd6' },
  knex: { name: 'Knex', logo: siKnexdotjs, color: `#${siKnexdotjs.hex}` },
  leaflet: { name: 'Leaflet', logo: siLeaflet, color: '#5cb85c' },
  three: { name: 'Three.js', logo: siThreedotjs, color: '#f5f7fb' },
  gsap: { name: 'GSAP', logo: siGsap, color: `#${siGsap.hex}` },
  jwt: { name: 'JWT', logo: siJsonwebtokens, color: '#f5f7fb' },
  bcrypt: { name: 'Bcrypt', color: '#f59e0b', abbr: 'Bc' },
  python: { name: 'Python', logo: siPython, color: '#4b8bbe' },
  flet: { name: 'Flet', color: '#38bdf8', abbr: 'Fl' },
  pygame: { name: 'Pygame', color: '#facc15', abbr: 'Pg' },
  pyinstaller: { name: 'PyInstaller', color: '#34d399', abbr: 'PI' },
  git: { name: 'Git', logo: siGit, color: `#${siGit.hex}` },
  github: { name: 'GitHub', logo: siGithub, color: '#f5f7fb' },
  atomic: { name: 'Atomic Design', color: '#f472b6', abbr: 'AD' },
} satisfies Record<string, Tech>

export type TechId = keyof typeof tech

/** Tecnologías principales: se muestran en el encabezado. */
export const mainStack: TechId[] = ['node', 'express', 'mysql', 'react', 'python']
