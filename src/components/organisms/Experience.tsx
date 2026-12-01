import { SectionHeading } from '../molecules/SectionHeading'
import { TimelineItem } from '../molecules/TimelineItem'
import { timeline } from '../../data/experience'
import styles from './Experience.module.css'

export function Experience() {
  return (
    <section id="trayectoria" className="section" aria-labelledby="trayectoria-title">
      <div className="container">
        <SectionHeading
          eyebrow="$ git log --oneline"
          title={
            <>
              Trayectoria y <span className="gradient-text">formación</span>
            </>
          }
          titleId="trayectoria-title"
        />

        <ol className={styles.timeline}>
          {timeline.map((entry, index) => (
            <TimelineItem key={entry.id} entry={entry} delay={index * 0.08} />
          ))}
        </ol>
      </div>
    </section>
  )
}
