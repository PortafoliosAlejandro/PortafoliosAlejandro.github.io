export type TimelineEntry = {
  id: string
  period: string
  title: string
  place: string
  description: string
  /** Distingue formación de experiencia (proyectos y productos). */
  kind: 'experiencia' | 'formacion'
}

/**
 * Trayectoria basada en los proyectos publicados en GitHub.
 * Agrega aquí empleos o estudios formales con sus fechas reales.
 */
export const timeline: TimelineEntry[] = [
  {
    id: 'productos',
    period: '2026 — Presente',
    title: 'Desarrollador de producto: Marketplace + Sistema POS',
    place: 'Proyecto propio',
    description:
      'Diseño y desarrollo de una tienda en línea (Node.js, Express, EJS, MySQL) y de un punto de venta de escritorio (Python, Flet) que comparten inventario y clientes. Pedidos, pagos, roles, reportes y documentos PDF.',
    kind: 'experiencia',
  },
  {
    id: 'fullstack',
    period: '2026',
    title: 'Aplicaciones fullstack con roles y autenticación',
    place: 'Proyectos personales · Apirest',
    description:
      'CRUD completo de productos y usuarios, autenticación, control de roles y vistas EJS sobre MySQL. Práctica de arquitectura, APIs REST y buenas prácticas.',
    kind: 'experiencia',
  },
  {
    id: 'formacion',
    period: 'Continua',
    title: 'Formación en desarrollo web',
    place: 'Estudio autodidacta y cursos',
    description:
      'De HTML, CSS y JavaScript hasta Node.js + MySQL. Hoy: React 19, Express 5, TypeScript, JWT y Atomic Design.',
    kind: 'formacion',
  },
]
