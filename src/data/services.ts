export type Service = {
  id: string
  title: string
  description: string
  points: string[]
  /** Asunto del correo que se abre al pedir información. */
  subject: string
  /** Proyecto de ejemplo (ancla en la página). */
  example?: { label: string; href: string }
}

/** Lo que ofrezco a negocios y equipos. */
export const services: Service[] = [
  {
    id: 'tienda',
    title: 'Tienda en línea para tu negocio',
    description:
      'Catálogo, pedidos, pagos en tienda y panel de administración. Lista para ferreterías, tiendas de barrio, distribuidoras y fruvers.',
    points: ['Personalizada con tu marca', 'Panel con estadísticas', 'Funciona en el celular'],
    subject: 'Quiero una tienda en línea para mi negocio',
    example: { label: 'Ver Marketplace', href: '#marketplace' },
  },
  {
    id: 'pos',
    title: 'Punto de venta e inventario',
    description:
      'Caja rápida con atajos, facturas y tickets térmicos, compras, remisiones e inventario en tiempo real, conectado con tu tienda web.',
    points: ['Un solo inventario', 'Multiusuario con roles', 'Instalador para Windows'],
    subject: 'Quiero un sistema de punto de venta',
    example: { label: 'Ver Sistema POS', href: '#sistema-pos' },
  },
  {
    id: 'medida',
    title: 'Aplicaciones web a medida',
    description:
      'Paneles internos, APIs REST y sistemas con usuarios y roles, con React en el frontend y Node.js y MySQL en el backend.',
    points: ['Autenticación y permisos', 'Base de datos bien modelada', 'Código mantenible'],
    subject: 'Tengo un proyecto web',
  },
]
