export type TimelineEntry = {
  id: string
  period: string
  title: string
  place: string
  description?: string
}

/**
 * Experiencia en desarrollo. El contrato de aprendizaje sale de la hoja de
 * vida; los productos propios, de los repositorios públicos.
 */
export const experience: TimelineEntry[] = [
  {
    id: 'productos',
    period: '2026 a hoy',
    title: 'Marketplace y Sistema POS',
    place: 'Productos propios',
    description:
      'Diseño y desarrollo de una tienda en línea (Node.js, Express, EJS y MySQL) y de un punto de venta de escritorio (Python y Flet) que comparten inventario y clientes: pedidos, pagos, roles, reportes y documentos PDF.',
  },
  {
    id: 'aprendizaje',
    period: 'Abr a oct 2026',
    title: 'Desarrollador de software',
    place: 'Contrato de aprendizaje',
    description:
      'Desarrollo e integración de módulos para un sistema POS: ventas, compras, remisiones, inventario y consultas. Pruebas, validación de procesos y corrección de errores.',
  },
  {
    id: 'apirest',
    period: '2026',
    title: 'Aplicaciones fullstack con roles y autenticación',
    place: 'Proyecto personal, Apirest',
    description:
      'CRUD completo de productos y usuarios, autenticación, control de roles y vistas EJS sobre MySQL.',
  },
]

/** Formación. */
export const education: TimelineEntry[] = [
  {
    id: 'tecnologo',
    period: '2026',
    title: 'Tecnólogo en Análisis y Desarrollo de Software',
    place: 'SENA',
  },
  {
    id: 'tecnico',
    period: '2022 a 2023',
    title: 'Técnico en Programación de Software',
    place: 'Formación técnica',
  },
  {
    id: 'continua',
    period: 'Continua',
    title: 'React 19, Express 5, TypeScript, JWT y Atomic Design',
    place: 'Estudio autodidacta y cursos',
  },
]
