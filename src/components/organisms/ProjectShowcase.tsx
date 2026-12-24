import { useState } from 'react'
import { Mail } from 'lucide-react'
import { Button } from '../atoms/Button'
import { GithubIcon } from '../atoms/GithubIcon'
import { Text } from '../atoms/Text'
import { Title } from '../atoms/Title'
import { Lightbox } from '../molecules/Lightbox'
import { Reveal } from '../molecules/Reveal'
import { SpecList } from '../molecules/SpecList'
import { TechList } from '../molecules/TechList'
import { mailto } from '../../data/profile'
import type { FeaturedProject } from '../../data/projects'
import { ShotGallery } from './ShotGallery'
import styles from './ProjectShowcase.module.css'

type ProjectShowcaseProps = {
  project: FeaturedProject
  /** Pone las pestañas de la galería a la derecha. */
  reverse?: boolean
}

/** Proyecto principal: resumen, capturas en grande y ficha técnica. */
export function ProjectShowcase({ project, reverse = false }: ProjectShowcaseProps) {
  const [zoom, setZoom] = useState<number | null>(null)
  const phones = project.phones ?? []
  const shots = [...project.gallery, ...phones]

  return (
    <article
      id={project.id}
      className={`${styles.showcase} ${styles[project.platform]}`}
      aria-labelledby={`${project.id}-title`}
    >
      <Reveal className={styles.head}>
        <div>
          <Title as="h3" size="lg" id={`${project.id}-title`}>
            {project.title}
          </Title>
          <p className={styles.tagline}>{project.tagline}</p>
        </div>
        <div className={styles.facts}>
          <Text className={styles.description}>{project.description}</Text>
          <TechList items={project.tech} />
          <div className={styles.actions}>
            <Button href={mailto(project.contact.subject)} icon={Mail}>
              {project.contact.label}
            </Button>
            {project.repo ? (
              <Button href={project.repo} external variant="outline" icon={GithubIcon}>
                {project.repoLabel}
              </Button>
            ) : null}
          </div>
          <p className={styles.status}>{project.status}</p>
        </div>
      </Reveal>

      <Reveal>
        <ShotGallery
          id={project.id}
          shots={project.gallery}
          platform={project.platform}
          windowTitle={project.windowTitle}
          label={`Capturas de ${project.title}`}
          reverse={reverse}
          onZoom={setZoom}
        />
      </Reveal>

      <Reveal
        className={[styles.details, phones.length > 0 && styles.withPhones].filter(Boolean).join(' ')}
      >
        <SpecList specs={project.specs} layout={phones.length > 0 ? 'rows' : 'columns'} />

        {phones.length > 0 ? (
          <div className={styles.phones}>
            {phones.map((phone, index) => (
              <figure key={phone.src}>
                <button
                  type="button"
                  className={styles.phone}
                  onClick={() => setZoom(project.gallery.length + index)}
                  aria-label={`Ampliar: ${phone.label}`}
                >
                  <img
                    src={phone.src}
                    alt={phone.alt}
                    width={phone.width}
                    height={phone.height}
                    loading="lazy"
                    decoding="async"
                  />
                </button>
                <figcaption className={styles.phoneText}>
                  <strong>{phone.label}</strong>
                  {phone.detail}
                </figcaption>
              </figure>
            ))}
          </div>
        ) : null}
      </Reveal>

      <Lightbox
        shots={shots}
        index={zoom}
        onClose={() => setZoom(null)}
        onChange={setZoom}
        label={`Capturas de ${project.title}`}
      />
    </article>
  )
}
