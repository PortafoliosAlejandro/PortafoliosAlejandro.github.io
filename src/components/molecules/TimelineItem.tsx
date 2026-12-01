import { Briefcase, GraduationCap } from 'lucide-react'
import { Icon } from '../atoms/Icon'
import { Text } from '../atoms/Text'
import { Reveal } from './Reveal'
import type { TimelineEntry } from '../../data/experience'
import styles from './TimelineItem.module.css'

type TimelineItemProps = {
  entry: TimelineEntry
  /** Retardo de la animación de entrada (segundos). */
  delay?: number
}

export function TimelineItem({ entry, delay = 0 }: TimelineItemProps) {
  const isFormacion = entry.kind === 'formacion'

  return (
    <Reveal as="li" delay={delay} className={styles.item}>
      <span
        className={[styles.marker, isFormacion && styles.formacion].filter(Boolean).join(' ')}
        aria-hidden="true"
      >
        <Icon icon={isFormacion ? GraduationCap : Briefcase} size={16} />
      </span>
      <div className={styles.content}>
        <span className={styles.period}>{entry.period}</span>
        <h3 className={styles.title}>{entry.title}</h3>
        <span className={styles.place}>{entry.place}</span>
        <Text size="sm" muted className={styles.description}>
          {entry.description}
        </Text>
      </div>
    </Reveal>
  )
}
