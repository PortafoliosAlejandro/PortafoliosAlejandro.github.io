import { Check, Mail } from 'lucide-react'
import { Button } from '../atoms/Button'
import { GithubIcon } from '../atoms/GithubIcon'
import { Tag } from '../atoms/Tag'
import { TechLogo } from '../atoms/TechLogo'
import { Reveal } from '../molecules/Reveal'
import { mailto } from '../../data/profile'
import { marketplace } from '../../data/projects'
import { tech } from '../../data/tech'
import { ShotGallery } from './ShotGallery'
import styles from './Showcase.module.css'

/** Ruta decorativa para la barra del navegador: "Mis pedidos (cliente)" → "mis-pedidos-cliente". */
const slug = (text: string) =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

/** Proyecto estrella: Marketplace, con galería de capturas y visor ampliado. */
export function MarketplaceShowcase() {
  return (
    <article id={marketplace.id} className={styles.showcase} aria-labelledby="marketplace-title">
      <Reveal className={styles.info}>
        <span className={styles.badge}>{marketplace.badge}</span>
        <h3 id="marketplace-title" className={styles.title}>
          {marketplace.title}
        </h3>
        <p className={styles.tagline}>{marketplace.tagline}</p>
        <p className={styles.description}>{marketplace.description}</p>

        <ul className={styles.highlights}>
          {marketplace.highlights?.map((item) => (
            <li key={item}>
              <Check size={16} aria-hidden="true" className={styles.check} />
              {item}
            </li>
          ))}
        </ul>

        <ul className={styles.tags} aria-label="Tecnologías del proyecto">
          {marketplace.tech.map((id) => (
            <Tag key={id}>
              <TechLogo id={id} size={13} />
              {tech[id].name}
            </Tag>
          ))}
        </ul>

        <div className={styles.actions}>
          <Button href={mailto('Quiero una demo del Marketplace')} icon={Mail}>
            Solicitar demo
          </Button>
          {marketplace.repo ? (
            <Button href={marketplace.repo} external variant="outline" icon={GithubIcon}>
              {marketplace.repoLabel}
            </Button>
          ) : null}
        </div>
      </Reveal>

      <Reveal delay={0.1} className={styles.media}>
        <ShotGallery
          shots={marketplace.gallery ?? []}
          bar={(caption) => `herrajes-don-tomas.tienda/${slug(caption)}`}
          label="Capturas de Marketplace"
        />
      </Reveal>
    </article>
  )
}
