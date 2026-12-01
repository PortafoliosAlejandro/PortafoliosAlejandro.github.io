import type { CSSProperties } from 'react'
import { TechLogo } from '../atoms/TechLogo'
import { tech } from '../../data/tech'
import { levelSteps } from '../../data/skills'
import type { Skill } from '../../data/skills'
import styles from './TechTile.module.css'

type TechTileProps = {
  skill: Skill
}

/** Tecnología con su logo, nombre y nivel (3 segmentos). */
export function TechTile({ skill }: TechTileProps) {
  const item = tech[skill.tech]
  const steps = levelSteps[skill.level]

  return (
    <li className={styles.tile} style={{ '--brand': item.color } as CSSProperties}>
      <span className={styles.logo}>
        <TechLogo id={skill.tech} size={26} />
      </span>
      <span className={styles.info}>
        <span className={styles.name}>{item.name}</span>
        <span className={styles.level}>
          <span className={styles.steps} aria-hidden="true">
            {[1, 2, 3].map((step) => (
              <span key={step} className={step <= steps ? styles.on : styles.off} />
            ))}
          </span>
          {skill.level}
        </span>
      </span>
    </li>
  )
}
