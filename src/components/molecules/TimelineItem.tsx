import { Text } from '../atoms/Text'
import { Title } from '../atoms/Title'
import type { TimelineEntry } from '../../data/experience'
import styles from './TimelineItem.module.css'

export function TimelineItem({ entry }: { entry: TimelineEntry }) {
  return (
    <li className={styles.item}>
      <p className={styles.period}>{entry.period}</p>
      <div>
        <Title as="h4" size="md">
          {entry.title}
        </Title>
        <p className={styles.place}>{entry.place}</p>
        {entry.description ? (
          <Text muted className={styles.description}>
            {entry.description}
          </Text>
        ) : null}
      </div>
    </li>
  )
}
