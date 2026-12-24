import { Title } from '../atoms/Title'
import { TechRow } from '../molecules/TechRow'
import { skillGroups } from '../../data/skills'
import { Section } from '../templates/Section'
import styles from './Skills.module.css'

export function Skills() {
  return (
    <Section
      id="tecnologias"
      command="cat stack.txt"
      title="Con qué trabajo"
      description="Cada tecnología con mi nivel y el proyecto donde la usé. Los niveles son orientativos."
    >
      <div className={styles.groups}>
        {skillGroups.map((group) => (
          <div key={group.id}>
            <Title as="h3" size="md" className={styles.groupTitle}>
              {group.title}
            </Title>
            <ul className={styles.list}>
              {group.skills.map((skill) => (
                <TechRow key={skill.tech} skill={skill} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
