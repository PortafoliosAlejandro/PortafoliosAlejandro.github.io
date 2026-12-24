import type { ReactNode } from 'react'
import { Text } from '../atoms/Text'
import { Title } from '../atoms/Title'
import { Reveal } from '../molecules/Reveal'
import styles from './Section.module.css'

type SectionProps = {
  id: string
  /** Comando de terminal que identifica la sección, sin el `$`. */
  command: string
  title: string
  description?: string
  /** El contenido ocupa todo el ancho en lugar de alinearse con el título. */
  wide?: boolean
  children: ReactNode
}

/** Sección con riel: el comando a la izquierda, título y contenido en el mismo eje. */
export function Section({ id, command, title, description, wide = false, children }: SectionProps) {
  return (
    <section id={id} className={styles.section} aria-labelledby={`${id}-title`}>
      <div className={`container ${styles.inner}`}>
        <p className={`${styles.command} ${wide ? '' : styles.follow}`} aria-hidden="true">
          <span>$</span> {command}
        </p>
        <div>
          <Title id={`${id}-title`}>{title}</Title>
          {description ? (
            <Text muted size="lg" className={styles.description}>
              {description}
            </Text>
          ) : null}
          {wide ? null : <Reveal className={styles.content}>{children}</Reveal>}
        </div>
        {wide ? <div className={`${styles.content} ${styles.wide}`}>{children}</div> : null}
      </div>
    </section>
  )
}
