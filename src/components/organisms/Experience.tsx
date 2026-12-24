import { TimelineItem } from '../molecules/TimelineItem'
import { education, experience } from '../../data/experience'
import { Section } from '../templates/Section'
import styles from './Experience.module.css'

const groups = [
  { title: 'Experiencia', entries: experience },
  { title: 'Formación', entries: education },
]

export function Experience() {
  return (
    <Section id="trayectoria" command="git log" title="Trayectoria y formación">
      <div className={styles.groups}>
        {groups.map((group) => (
          <div key={group.title}>
            <h3 className={styles.groupTitle}>{group.title}</h3>
            <ol>
              {group.entries.map((entry) => (
                <TimelineItem key={entry.id} entry={entry} />
              ))}
            </ol>
          </div>
        ))}
      </div>
    </Section>
  )
}
