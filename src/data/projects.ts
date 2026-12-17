import catalogo from '../assets/marketplace/catalogo.webp'
import inicio from '../assets/marketplace/inicio.webp'
import movil from '../assets/marketplace/movil.webp'
import panelProductos from '../assets/marketplace/panel-productos.webp'
import panel from '../assets/marketplace/panel.webp'
import pedidosCliente from '../assets/marketplace/pedidos-cliente.webp'
import producto from '../assets/marketplace/producto.webp'
import posCierre from '../assets/pos/cierre-caja.webp'
import posCobrar from '../assets/pos/cobrar.webp'
import posFacturas from '../assets/pos/facturas.webp'
import posInventario from '../assets/pos/inventario.webp'
import posPanel from '../assets/pos/panel-admin.webp'
import posVender from '../assets/pos/vender.webp'
import type { TechId } from './tech'

/** Captura de pantalla de un proyecto. */
export type Shot = {
  src: string
  alt: string
  caption: string
  width: number
  height: number
  /** `mobile` para capturas verticales de celular. */
  device?: 'desktop' | 'mobile'
}

export type Project = {
  id: string
  title: string
  /** Frase corta que resume el valor del proyecto. */
  tagline: string
  description: string
  /** Lista de funciones destacadas. */
  highlights?: string[]
  tech: TechId[]
  /** URL del repositorio en GitHub. */
  repo?: string
  /** Texto del enlace al repositorio. */
  repoLabel?: string
  /** URL de la demo en vivo (opcional). */
  demo?: string
  /** Etiqueta superior: producto comercial, código abierto, etc. */
  badge: string
  gallery?: Shot[]
}

const desktop = { width: 1366, height: 800, device: 'desktop' } as const
const ventana = { width: 1366, height: 718, device: 'desktop' } as const

/** Producto principal: tienda en línea con panel de administración. */
export const marketplace: Project = {
  id: 'marketplace',
  title: 'Marketplace',
  tagline: 'Tienda en línea con pedidos, pagos en tienda y panel de administración.',
  description:
    'Tus clientes exploran el catálogo, hacen su pedido en segundos y pagan en efectivo, transferencia, Nequi, Daviplata o datáfono. El negocio administra productos, ofertas, pedidos, clientes e inventario desde un panel con estadísticas. Demo: "TecnoMarket", tienda de tecnología con 2.000 productos.',
  highlights: [
    'Catálogo con búsqueda, filtros, ofertas y paginación',
    'Pedidos con número, seguimiento por pasos y comprobante PDF',
    'Cupones, envío a domicilio y presentaciones por producto',
    'Panel con ventas por día, más vendidos y visitas',
    'Roles: administrador, empleados con permisos y clientes',
    'Comparte inventario con el Sistema POS de la tienda',
  ],
  tech: ['node', 'express', 'ejs', 'mysql', 'javascript'],
  repo: 'https://github.com/pulposky/Marketplace-demo',
  repoLabel: 'Ver presentación',
  badge: 'Producto comercial',
  gallery: [
    { src: inicio, alt: 'Página de inicio de la tienda demo TecnoMarket', caption: 'Inicio de la tienda', ...desktop },
    { src: catalogo, alt: 'Catálogo con filtros por categoría, precio y ofertas', caption: 'Catálogo con filtros', ...desktop },
    { src: producto, alt: 'Detalle de producto con presentaciones y precio', caption: 'Detalle del producto', ...desktop },
    { src: pedidosCliente, alt: 'Seguimiento de pedidos del cliente por pasos', caption: 'Mis pedidos (cliente)', ...desktop },
    { src: panel, alt: 'Panel de administración con estadísticas de ventas', caption: 'Panel con estadísticas', ...desktop },
    { src: panelProductos, alt: 'Gestión de productos e inventario en el panel', caption: 'Productos e inventario', ...desktop },
    { src: movil, alt: 'La tienda vista en un celular', caption: 'En el celular', width: 390, height: 844, device: 'mobile' },
  ],
}

/** Segundo producto: punto de venta de escritorio integrado con el Marketplace. */
export const sistemaPos: Project = {
  id: 'sistema-pos',
  title: 'Sistema POS',
  tagline: 'Punto de venta, compras, remisiones e inventario en tiempo real.',
  description:
    'Aplicación de escritorio para la caja diaria: rápida, con atajos de teclado, multiusuario y con documentos listos para imprimir. Comparte la base de datos con el Marketplace, así que inventario y clientes se mantienen sincronizados entre el mostrador y la web.',
  highlights: [
    'Caja ultrarrápida con atajos F1–F12',
    'Caja por turno con cierre que cuadra y se exporta a Excel',
    'Cobro en efectivo, transferencia, Nequi, tarjeta, mixto o crédito',
    'Permisos por cajero con clave de administrador y bitácora',
    'Facturas y remisiones en PDF de 58 mm y ticket térmico',
    'Entrega de apartados hechos en el Marketplace',
    'Reportes de inventario en Excel',
    'Empaquetado como un único .exe',
  ],
  tech: ['python', 'flet', 'mysql', 'pyinstaller'],
  repo: 'https://github.com/pulposky/Sistema_POS-demo',
  repoLabel: 'Ver presentación',
  badge: 'Producto comercial',
  gallery: [
    { src: posVender, alt: 'Pantalla de venta con productos en el carrito y total a cobrar', caption: 'Vender', ...ventana },
    { src: posCobrar, alt: 'Cobro en efectivo con el cambio calculado', caption: 'Cobro con cambio (F2)', ...ventana },
    { src: posCierre, alt: 'Cierre de caja por turno que cuadra', caption: 'Cierre de caja', ...ventana },
    { src: posFacturas, alt: 'Lista de facturas con filtros y exportación a Excel', caption: 'Facturas con filtros', ...ventana },
    { src: posInventario, alt: 'Inventario con stock, entradas, compras y ventas', caption: 'Inventario', ...ventana },
    { src: posPanel, alt: 'Panel del administrador con ventas del día y stock bajo', caption: 'Panel del administrador', ...ventana },
  ],
}

/** Otros proyectos (tarjetas). */
export const projects: Project[] = [
  {
    id: 'apirest',
    title: 'Apirest',
    tagline: 'Gestión de productos y usuarios con control de roles.',
    description:
      'Aplicación web con Node.js y vistas EJS: autenticación de usuarios, sistema de roles y CRUD completo de productos y usuarios conectado a MySQL.',
    tech: ['node', 'javascript', 'ejs', 'css', 'mysql'],
    repo: 'https://github.com/pulposky/Apirest',
    repoLabel: 'Ver código',
    badge: 'Fullstack',
  },
  {
    id: 'arcade2d',
    title: 'Arcade2D',
    tagline: 'Colección de juegos 2D hechos con Python.',
    description:
      'Espacio para practicar lógica, física y bucles de juego: plataformas, cartas, arcade y puzles, cada uno con su código y recursos.',
    tech: ['python', 'pygame', 'git'],
    repo: 'https://github.com/pulposky/Arcade2D',
    repoLabel: 'Ver código',
    badge: 'Experimental',
  },
]
