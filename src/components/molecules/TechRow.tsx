import { TechLogo } from '../atoms/TechLogo'
import { usedIn } from '../../data/skills'
import type { Skill } from '../../data/skills'
import { tech } from '../../data/tech'
import styles from './TechRow.module.css'

/** Una tecnología con su nivel y los proyectos donde se puede comprobar. */
export function TechRow({ skill }: { skill: Skill }) {
  return (
    <li className={styles.row}>
      <TechLogo id={skill.tech} size={20} />
      <span className={styles.name}>{tech[skill.tech].name}</span>
      <span className={styles.level}>{skill.level}</span>
      <span className={styles.used}>{usedIn(skill)}</span>
    </li>
  )
}
