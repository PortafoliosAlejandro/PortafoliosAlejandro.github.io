import { Boxes, FileText, Receipt, ShoppingCart, Truck } from 'lucide-react'
import styles from './PosMockup.module.css'

const menu = [
  { label: 'Vender', icon: ShoppingCart, active: true },
  { label: 'Facturas', icon: Receipt },
  { label: 'Inventario', icon: Boxes },
  { label: 'Compras', icon: Truck },
  { label: 'Remisiones', icon: FileText },
]

const rows = [
  { name: 'Tornillo madera 8 × 1"', qty: 50, price: '$ 6.000' },
  { name: 'Canto PVC blanco 19 mm', qty: 10, price: '$ 18.500' },
  { name: 'Bisagra cazoleta 35 mm', qty: 8, price: '$ 22.400' },
]

const keys = ['F1', 'F2', 'F4', 'F8', 'F9']

/**
 * Ilustración de la pantalla de venta del Sistema POS, hecha con HTML y CSS.
 * Es decorativa: el contenido real del proyecto se describe en el texto.
 */
export function PosMockup() {
  return (
    <div className={styles.window} aria-hidden="true">
      <div className={styles.bar}>
        <span className={styles.dots}>
          <span />
          <span />
          <span />
        </span>
        <span className={styles.title}>Sistema POS — Caja 1</span>
      </div>

      <div className={styles.app}>
        <ul className={styles.menu}>
          {menu.map(({ label, icon: MenuIcon, active }) => (
            <li key={label} className={active ? styles.active : undefined}>
              <MenuIcon size={15} />
              <span>{label}</span>
            </li>
          ))}
        </ul>

        <div className={styles.main}>
          <div className={styles.search}>Buscar producto o código…</div>
          <div className={styles.table}>
            {rows.map((row) => (
              <div key={row.name} className={styles.row}>
                <span className={styles.name}>{row.name}</span>
                <span className={styles.qty}>×{row.qty}</span>
                <span className={styles.price}>{row.price}</span>
              </div>
            ))}
          </div>
          <div className={styles.total}>
            <span>Total</span>
            <strong>$ 46.900</strong>
          </div>
          <div className={styles.keys}>
            {keys.map((key) => (
              <kbd key={key}>{key}</kbd>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
