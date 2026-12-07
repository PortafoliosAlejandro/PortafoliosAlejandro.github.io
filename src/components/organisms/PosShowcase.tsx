import { ArrowLeftRight, Check, Mail } from 'lucide-react'
import { Button } from '../atoms/Button'
import { GithubIcon } from '../atoms/GithubIcon'
import { Tag } from '../atoms/Tag'
import { TechLogo } from '../atoms/TechLogo'
import { Reveal } from '../molecules/Reveal'
import { mailto } from '../../data/profile'
import { sistemaPos } from '../../data/projects'
import { tech } from '../../data/tech'
import { ShotGallery } from './ShotGallery'
import styles from './Showcase.module.css'

/** Segundo producto: Sistema POS de escritorio, conectado al Marketplace. */
export function PosShowcase() {
  return (
    <article id={sistemaPos.id} className={`${styles.showcase} ${styles.reverse}`} aria-labelledby="pos-title">
      <Reveal className={styles.info}>
        <span className={`${styles.badge} ${styles.badgeGreen}`}>{sistemaPos.badge}</span>
        <h3 id="pos-title" className={styles.title}>
          {sistemaPos.title}
        </h3>
        <p className={styles.tagline}>{sistemaPos.tagline}</p>
        <p className={styles.description}>{sistemaPos.description}</p>

        <ul className={styles.highlights}>
          {sistemaPos.highlights?.map((item) => (
            <li key={item}>
              <Check size={16} aria-hidden="true" className={styles.check} />
              {item}
            </li>
          ))}
        </ul>

        <ul className={styles.tags} aria-label="Tecnologías del proyecto">
          {sistemaPos.tech.map((id) => (
            <Tag key={id}>
              <TechLogo id={id} size={13} />
              {tech[id].name}
            </Tag>
          ))}
        </ul>

        <div className={styles.actions}>
          {sistemaPos.repo ? (
            <Button href={sistemaPos.repo} external icon={GithubIcon}>
              {sistemaPos.repoLabel}
            </Button>
          ) : null}
          <Button href={mailto('Quiero el Sistema POS para mi negocio')} variant="outline" icon={Mail}>
            Lo quiero en mi negocio
          </Button>
        </div>
      </Reveal>

      <Reveal delay={0.1} className={styles.media}>
        <ShotGallery
          shots={sistemaPos.gallery ?? []}
          bar={(caption) => `Herrajes Don Tomás · POS — ${caption}`}
          label="Capturas del Sistema POS"
        />
        <div className={styles.sync}>
          <ArrowLeftRight size={18} aria-hidden="true" />
          <span>
            Mismo inventario y clientes que el <a href="#marketplace">Marketplace</a>
          </span>
        </div>
      </Reveal>
    </article>
  )
}
