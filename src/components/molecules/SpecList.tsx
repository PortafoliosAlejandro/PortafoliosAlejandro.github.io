import { ChevronDown } from 'lucide-react'
import type { Spec } from '../../data/projects'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import styles from './SpecList.module.css'

type SpecListProps = {
  specs: Spec[]
  /** `columns` en tres columnas; `rows` con el título a la izquierda. */
  layout: 'columns' | 'rows'
}

/** Ficha técnica. En el celular se pliega para no alargar el recorrido. */
export function SpecList({ specs, layout }: SpecListProps) {
  const compact = useMediaQuery('(max-width: 719px)')

  return (
    <div className={`${styles.specs} ${styles[layout]}`}>
      {specs.map((spec, index) => {
        const items = (
          <ul className={styles.items}>
            {spec.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )
        return compact ? (
          <details key={spec.title} className={styles.fold} open={index === 0}>
            <summary>
              <h4 className={styles.title}>{spec.title}</h4>
              <ChevronDown size={20} aria-hidden="true" className={styles.chevron} />
            </summary>
            {items}
          </details>
        ) : (
          <section key={spec.title} className={styles.spec}>
            <h4 className={styles.title}>{spec.title}</h4>
            {items}
          </section>
        )
      })}
    </div>
  )
}
