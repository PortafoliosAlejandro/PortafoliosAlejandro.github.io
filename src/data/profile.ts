/** Datos personales y enlaces del perfil. */
export const profile = {
  name: 'Alejandro García',
  role: 'Desarrollador web fullstack',
  location: 'Villavicencio, Colombia',
  availability: 'Disponible para empleo y proyectos',
  email: 'alejogarcia0324@gmail.com',
  /** Con el indicativo del país y sin signos, como lo pide wa.me. */
  whatsapp: '573124282291',
  github: 'https://github.com/pulposky',
  githubUser: 'pulposky',
  /** URL pública del portafolio (canónica). */
  siteUrl: 'https://portafoliosalejandro.github.io/',
  /** Código de este sitio. */
  siteRepo: 'https://github.com/PortafoliosAlejandro/PortafoliosAlejandro.github.io',
} as const

/** Crea un enlace `mailto:` con asunto prellenado. */
export function mailto(subject?: string): string {
  return `mailto:${profile.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`
}

/** Abre un chat de WhatsApp con el mensaje ya escrito. */
export const whatsappUrl = `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent('Hola Alejandro, vi tu portafolio y quiero hablar contigo.')}`

/**
 * Ancla a una sección. Incluye la raíz (`/#seccion`) para que también funcione
 * desde otras rutas, como la página 404.
 */
export function sectionHref(id: string): string {
  return `${import.meta.env.BASE_URL}#${id}`
}

/** Enlaces de navegación, en el mismo orden de las secciones en la página. */
export type NavItem = { id: string; label: string }

export const navItems: NavItem[] = [
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'tecnologias', label: 'Tecnologías' },
  { id: 'trayectoria', label: 'Trayectoria' },
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'contacto', label: 'Contacto' },
]

/** Párrafos de la sección "Sobre mí". */
export const aboutParagraphs: string[] = [
  'Soy desarrollador web en Villavicencio. Empecé con HTML, CSS y JavaScript, seguí con Node.js y MySQL, y hoy construyo productos completos: una tienda en línea con panel de administración y un punto de venta de escritorio que comparten el mismo inventario.',
  'Me enfoco en consolidarme como desarrollador fullstack con React y Vite en el frontend, y Express 5 y Knex en el backend. También hago aplicaciones de escritorio con Python y Flet.',
]

/** Cualidades de la sección "Sobre mí". */
export type Attribute = { label: string; description: string }

export const attributes: Attribute[] = [
  { label: 'Colaborativo', description: 'Disfruto trabajar en equipo y compartir lo que aprendo.' },
  { label: 'Responsable', description: 'Cumplo con lo que asumo y cuido la calidad del detalle.' },
  { label: 'Honesto', description: 'Comunico con claridad y asumo mis errores a tiempo.' },
  { label: 'Aprendizaje rápido', description: 'Asimilo nuevas herramientas y las pongo en práctica.' },
]

/** Líneas del efecto de escritura de la terminal. */
export const terminalLines: string[] = [
  '$ whoami',
  'Alejandro García, desarrollador web fullstack',
  '$ cat formacion.txt',
  'Tecnólogo en Análisis y Desarrollo de Software',
  '$ ls productos/',
  'marketplace/  sistema-pos/',
  '$ status',
  'Disponible para empleo y proyectos ✔',
]

/**
 * URL del CV. El archivo vive en `public/`, así que se sirve desde la raíz del
 * sitio. Al reemplazar el archivo, conserva el mismo nombre o actualiza esta ruta.
 * Si `cvUrl` es `null`, el botón "Descargar CV" se muestra deshabilitado.
 */
export const cvUrl: string | null = `${import.meta.env.BASE_URL}hoja_de_vida.pdf`

/** Nombre con el que se descarga el CV (atributo `download`). */
export const cvFileName = 'CV-Alejandro-Garcia.pdf'
