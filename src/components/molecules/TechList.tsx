import { TechLogo } from '../atoms/TechLogo'
import { tech } from '../../data/tech'
import type { TechId } from '../../data/tech'
import styles from './TechList.module.css'

type TechListProps = {
  items: TechId[]
  label?: string
  size?: 'md' | 'lg'
}

/** Tecnologías en línea: logo y nombre, sin cajas. */
export function TechList({ items, label = 'Tecnologías del proyecto', size = 'md' }: TechListProps) {
  return (
    <ul className={`${styles.list} ${styles[size] ?? ''}`} aria-label={label}>
      {items.map((id) => (
        <li key={id} className={styles.item}>
          <TechLogo id={id} size={size === 'lg' ? 20 : 17} />
          {tech[id].name}
        </li>
      ))}
    </ul>
  )
}
