import type { TechId } from './tech'

/** Captura de pantalla real de un proyecto. */
export type Shot = {
  src: string
  /** Versiones por ancho para que el celular no descargue la imagen grande. */
  srcSet?: string
  width: number
  height: number
  /** Nombre corto: se usa como pestaña de la galería. */
  label: string
  /** Qué se está viendo, en una frase. */
  detail: string
  alt: string
  /** Tecla que abre esa pantalla en la aplicación. */
  shortcut?: string
}

/** Bloque de la ficha técnica de un proyecto principal. */
export type Spec = { title: string; items: string[] }

export type Project = {
  id: string
  title: string
  /** Frase corta que resume el valor del proyecto. */
  tagline: string
  description: string
  tech: TechId[]
  /** URL del repositorio en GitHub. */
  repo?: string
  /** Texto del enlace al repositorio: di lo que la persona va a encontrar. */
  repoLabel?: string
  /** URL de la demo en vivo (opcional). */
  demo?: string
}

/** Proyecto principal: galería de capturas y ficha técnica. */
export type FeaturedProject = Project & {
  /** `web` se dibuja como navegador y `desktop` como ventana de Windows. */
  platform: 'web' | 'desktop'
  /** Qué tipo de proyecto es y cómo se puede ver el código. */
  status: string
  windowTitle: string
  gallery: Shot[]
  /** Capturas verticales de celular. */
  phones?: Shot[]
  specs: Spec[]
  /** Botón para pedir una demo por correo. */
  contact: { label: string; subject: string }
}

/** Proyecto secundario: una sola imagen, o la estructura del código si no hay capturas. */
export type SideProject = Project & {
  image?: { src: string; srcSet?: string; width: number; height: number; alt: string }
  /** Muestra la imagen completa en lugar de recortarla al marco. */
  contain?: boolean
  /** Árbol de carpetas documentado en el repositorio. */
  structure?: { path: string; note: string }[]
}

// Todas las imágenes de `src/assets`, indexadas por ruta.
const files = import.meta.glob<string>('../assets/{marketplace,pos,otros}/*.webp', {
  eager: true,
  import: 'default',
  query: '?url',
})

/** Arma `src` y `srcSet` a partir de `nombre.webp` y, si existe, `nombre-800.webp`. */
function image(path: string, width: number, height: number) {
  const src = files[`../assets/${path}.webp`]
  const small = files[`../assets/${path}-800.webp`]
  return { src, width, height, srcSet: small ? `${small} 800w, ${src} ${width}w` : undefined }
}

const web = (name: string) => image(`marketplace/${name}`, 1366, 800)
const phone = (name: string) => image(`marketplace/${name}`, 390, 844)
const pos = (name: string) => image(`pos/${name}`, 1600, 841)

/** Imágenes del encabezado: la tienda y el cobro en la caja. */
export const heroShots = {
  web: { ...web('inicio'), alt: 'Portada de TecnoMarket, la tienda demo del Marketplace' },
  desktop: {
    ...image('pos/cobrar-detalle', 926, 720),
    srcSet: `${files['../assets/pos/cobrar-detalle-480.webp']} 480w, ${files['../assets/pos/cobrar-detalle.webp']} 926w`,
    alt: 'Cobro en efectivo en el Sistema POS, con el cambio calculado',
  },
}

/** Producto principal: tienda en línea con panel de administración. */
export const marketplace: FeaturedProject = {
  id: 'marketplace',
  title: 'Marketplace',
  tagline: 'Tienda en línea con pedidos, domicilios y panel de administración.',
  description:
    'El cliente encuentra el producto, hace el pedido y paga en efectivo, transferencia, Nequi, Daviplata o datáfono. El negocio administra catálogo, ofertas, pedidos e inventario desde un solo panel. Las capturas son de TecnoMarket, la tienda demo con 2.000 productos.',
  platform: 'web',
  status: 'Producto propio. El repositorio es una presentación; el código es privado.',
  windowTitle: 'TecnoMarket, tienda demo',
  tech: ['node', 'express', 'ejs', 'mysql', 'javascript', 'leaflet'],
  repo: 'https://github.com/pulposky/Marketplace-demo',
  repoLabel: 'Ver en GitHub',
  contact: { label: 'Solicitar demo', subject: 'Quiero una demo del Marketplace' },
  gallery: [
    {
      ...web('inicio'),
      label: 'Portada',
      detail: 'El negocio la arma por bloques desde el panel, con su logo y sus colores.',
      alt: 'Página de inicio de la tienda demo TecnoMarket, con categorías',
    },
    {
      ...web('catalogo'),
      label: 'Catálogo',
      detail: 'Filtros por categoría, precio, ofertas y disponibilidad, con paginación.',
      alt: 'Catálogo de monitores con la lista de categorías a la izquierda',
    },
    {
      ...web('producto'),
      label: 'Producto',
      detail: 'Se vende por unidad, par o caja, y el subtotal se calcula al elegir.',
      alt: 'Detalle de un monitor con presentaciones, cantidad y precio',
    },
    {
      ...web('comparador'),
      label: 'Comparador',
      detail: 'Hasta cuatro productos lado a lado, con la opción de ver solo lo que cambia.',
      alt: 'Tres computadores comparados en una tabla de características',
    },
    {
      ...web('pedidos-cliente'),
      label: 'Mis pedidos',
      detail: 'Seguimiento por pasos, comprobante en PDF y volver a pedir en un clic.',
      alt: 'Pedido en curso con sus pasos y el historial del cliente',
    },
    {
      ...web('panel'),
      label: 'Estadísticas',
      detail: 'Ventas por día, pedidos por confirmar y productos agotados al entrar.',
      alt: 'Panel de administración con ventas por día y estado de los pedidos',
    },
    {
      ...web('panel-productos'),
      label: 'Inventario',
      detail: 'Existencias, precio y visibilidad de cada producto sin salir de la lista.',
      alt: 'Gestión de productos con existencias editables en el panel',
    },
    {
      ...web('cotizacion'),
      label: 'Cotizaciones',
      detail: 'La empresa la pide desde el carrito; el negocio ajusta precios y la convierte en pedido.',
      alt: 'Cotización para una empresa con cantidades y precios especiales',
    },
    {
      ...web('mapa-entregas'),
      label: 'Entregas',
      detail: 'Los domicilios del día en el mapa, ordenados y listos para abrir en Google Maps.',
      alt: 'Mapa con tres paradas numeradas y la lista de domicilios',
    },
  ],
  phones: [
    {
      ...phone('movil'),
      label: 'Tienda en el celular',
      detail: 'La misma tienda, adaptada a la pantalla del cliente.',
      alt: 'Portada de la tienda vista en un celular',
    },
    {
      ...phone('domiciliario'),
      label: 'Cuenta del domiciliario',
      detail: 'Ve sus entregas, la ruta y cuánto cobrar en cada puerta.',
      alt: 'Entregas del domiciliario con mapa y direcciones en un celular',
    },
  ],
  specs: [
    {
      title: 'Para el cliente',
      items: [
        'Buscador con sugerencias, filtros y comparador',
        'Pedido con número, seguimiento y comprobante en PDF',
        'Cupones, domicilio por zonas y presentaciones por producto',
      ],
    },
    {
      title: 'Para el negocio',
      items: [
        'Panel con ventas por día, más vendidos y visitas',
        'Cotizaciones para empresas que pasan a pedido',
        'Ruta de entregas y cuenta para el domiciliario',
      ],
    },
    {
      title: 'Por dentro',
      items: [
        'Node.js y Express con arquitectura MVC y vistas EJS',
        'El stock se descuenta al confirmar el pago y se libera si el pedido se cancela',
        'Sesiones con roles, permisos por sección y protección CSRF',
        'Inventario y clientes compartidos con el Sistema POS',
      ],
    },
  ],
}

/** Segundo producto: punto de venta de escritorio conectado con el Marketplace. */
export const sistemaPos: FeaturedProject = {
  id: 'sistema-pos',
  title: 'Sistema POS',
  tagline: 'Punto de venta de escritorio para cobrar rápido y cuadrar la caja.',
  description:
    'Aplicación para el mostrador: se vende con el teclado o el lector de código de barras, cada cajero abre y cierra su turno, y las compras, remisiones e inventario quedan en el mismo programa. Las capturas son de Herrajes Don Tomás, la tienda demo.',
  platform: 'desktop',
  status: 'Producto propio. El repositorio es una presentación; el código es privado.',
  windowTitle: 'Herrajes Don Tomás, punto de venta',
  tech: ['python', 'flet', 'mysql', 'pyinstaller'],
  repo: 'https://github.com/pulposky/Sistema_POS-demo',
  repoLabel: 'Ver en GitHub',
  contact: { label: 'Solicitar demo', subject: 'Quiero el Sistema POS para mi negocio' },
  gallery: [
    {
      ...pos('vender'),
      label: 'Vender',
      detail: 'Carrito, cliente y total en una sola pantalla, con ventas en espera.',
      alt: 'Pantalla de venta con cuatro productos y el total a cobrar',
    },
    {
      ...pos('buscar-producto'),
      label: 'Buscar producto',
      shortcut: 'F3',
      detail: 'Resultados con precio y existencias mientras se escribe.',
      alt: 'Búsqueda de bisagras con precio y existencias',
    },
    {
      ...pos('cobrar'),
      label: 'Cobrar',
      shortcut: 'F2',
      detail: 'Efectivo con cambio calculado, transferencia, Nequi, tarjeta, mixto o crédito.',
      alt: 'Cobro en efectivo con el cambio calculado',
    },
    {
      ...pos('cierre-caja'),
      label: 'Cierre de caja',
      detail: 'Compara lo esperado con lo contado, dice si cuadra y exporta a Excel.',
      alt: 'Cierre de caja de un turno que cuadra',
    },
    {
      ...pos('facturas'),
      label: 'Facturas',
      detail: 'Búsqueda por número, cliente, cajero, fecha o producto.',
      alt: 'Lista de facturas con filtros y exportación a Excel',
    },
    {
      ...pos('inventario'),
      label: 'Inventario',
      detail: 'Existencias con entradas, compras, ventas y remisiones de cada producto.',
      alt: 'Inventario con existencias y movimientos por producto',
    },
    {
      ...pos('panel-admin'),
      label: 'Administrador',
      detail: 'Ventas del día, últimos siete días, cajas abiertas y productos por agotarse.',
      alt: 'Panel del administrador con ventas de los últimos siete días',
    },
    {
      ...pos('login'),
      label: 'Inicio de sesión',
      detail: 'Cada usuario entra con sus permisos, y el programa lleva la marca del negocio.',
      alt: 'Inicio de sesión con el nombre de la tienda demo',
    },
  ],
  specs: [
    {
      title: 'En la caja',
      items: [
        'Venta con atajos F1 a F12 o lector de código de barras',
        'Caja por turno con cierre que se exporta a Excel',
        'Entrega de los pedidos hechos en el Marketplace',
      ],
    },
    {
      title: 'En la administración',
      items: [
        'Compras, remisiones, cotizaciones e inventario',
        'Permisos por cajero con clave de administrador',
        'Bitácora de quién anuló, editó o autorizó',
      ],
    },
    {
      title: 'Por dentro',
      items: [
        'Python con Flet, multiusuario y con instalador para Windows',
        'MySQL compartido con el Marketplace, en el computador o en la nube',
        'Facturas y remisiones en PDF, ticket térmico de 58 mm y reportes en Excel',
      ],
    },
  ],
}

/** Recorrido de un pedido entre los dos productos. */
export const orderFlow: { title: string; text: string; where: 'web' | 'both' | 'desktop' }[] = [
  { title: 'Pide en la web', text: 'El cliente hace el pedido en el Marketplace.', where: 'web' },
  { title: 'Queda en la misma base', text: 'Productos, clientes y pedidos viven en un solo MySQL.', where: 'both' },
  { title: 'Se entrega en la caja', text: 'El cajero lo abre en el Sistema POS y lo entrega.', where: 'desktop' },
]

/** Otros proyectos. */
export const projects: SideProject[] = [
  {
    id: 'feliz-navidad',
    title: 'Feliz Navidad',
    tagline: 'Una Nochebuena interactiva en 3D que corre en el navegador.',
    description:
      'Una escena de Three.js con 27 pantallas que se recorren con flechas, teclado o el dedo. El árbol y la música se generan con código, y si el equipo es lento la escena baja sola la resolución.',
    tech: ['react', 'three', 'gsap', 'vite'],
    demo: 'https://pulposky.github.io/feliz-navidad/',
    repo: 'https://github.com/pulposky/feliz-navidad',
    repoLabel: 'Ver código',
    image: {
      ...image('otros/feliz-navidad', 1280, 750),
      alt: 'Árbol de Navidad 3D encendido, con regalos, un tren y el letrero Feliz Navidad',
    },
  },
  {
    id: 'arcade2d',
    title: 'Arcade2D',
    tagline: 'Dos juegos 2D para practicar lógica y física.',
    description:
      'Un juego de plataformas con jefes, potenciadores y dificultad creciente, y un blackjack con apuestas donde el crupier juega solo.',
    tech: ['python', 'pygame'],
    repo: 'https://github.com/pulposky/Arcade2D',
    repoLabel: 'Ver código',
    image: {
      ...image('otros/arcade2d', 800, 600),
      alt: 'Juego de plataformas con monedas, enemigos y marcador de puntaje',
    },
    contain: true,
  },
  {
    id: 'apirest',
    title: 'Apirest',
    tagline: 'Gestión de productos y usuarios con control de roles.',
    description:
      'Aplicación web con inicio de sesión, rutas protegidas y CRUD completo sobre MySQL. El administrador gestiona productos y usuarios; el usuario, solo productos.',
    tech: ['node', 'javascript', 'ejs', 'css', 'mysql'],
    repo: 'https://github.com/pulposky/Apirest',
    repoLabel: 'Ver documentación',
    structure: [
      { path: 'controllers/', note: 'lógica de negocio' },
      { path: 'models/', note: 'acceso a MySQL' },
      { path: 'middlewares/', note: 'sesiones y roles' },
      { path: 'routes/', note: 'rutas' },
      { path: 'views/', note: 'plantillas EJS' },
    ],
  },
]
