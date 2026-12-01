import { TechLogo } from '../atoms/TechLogo'
import { marqueeTech, tech } from '../../data/tech'
import styles from './TechMarquee.module.css'

/** Cinta infinita con los logos de las tecnologías que uso. */
export function TechMarquee() {
  return (
    <section id="tecnologias-cinta" className={styles.band} aria-label="Tecnologías con las que trabajo">
      <p className={styles.label}>Tecnologías con las que construyo</p>
      <div className={styles.viewport}>
        <div className={styles.track}>
          {[0, 1].map((copy) => (
            <ul key={copy} className={styles.list} aria-hidden={copy === 1 ? true : undefined}>
              {marqueeTech.map((id) => (
                <li key={id} className={styles.item}>
                  <TechLogo id={id} size={26} />
                  <span>{tech[id].name}</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  )
}
