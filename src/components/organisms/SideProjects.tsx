import { ExternalLink } from 'lucide-react'
import { GithubIcon } from '../atoms/GithubIcon'
import { Text } from '../atoms/Text'
import { Title } from '../atoms/Title'
import { Reveal } from '../molecules/Reveal'
import { TechList } from '../molecules/TechList'
import { projects } from '../../data/projects'
import type { SideProject } from '../../data/projects'
import styles from './SideProjects.module.css'

function Media({ project }: { project: SideProject }) {
  const { image, structure } = project
  if (image) {
    return (
      <div className={`${styles.media} ${project.contain ? styles.contain : ''}`}>
        <img {...image} alt={image.alt} sizes="(min-width: 768px) 56vw, 94vw" loading="lazy" decoding="async" />
      </div>
    )
  }
  if (structure) {
    return (
      <dl className={styles.structure} aria-label={`Estructura de ${project.title}`}>
        {structure.map(({ path, note }) => (
          <div key={path}>
            <dt>{path}</dt>
            <dd>{note}</dd>
          </div>
        ))}
      </dl>
    )
  }
  return null
}

function Info({ project }: { project: SideProject }) {
  return (
    <div>
      <Title as="h4" size="md" id={`${project.id}-title`}>
        {project.title}
      </Title>
      <p className={styles.tagline}>{project.tagline}</p>
      <Text muted className={styles.description}>
        {project.description}
      </Text>
      <div className={styles.tech}>
        <TechList items={project.tech} />
      </div>
      <div className={styles.links}>
        {project.demo ? (
          <a className="text-link" href={project.demo} target="_blank" rel="noopener noreferrer">
            <ExternalLink size={17} aria-hidden="true" />
            Abrir demo
          </a>
        ) : null}
        {project.repo ? (
          <a className="text-link" href={project.repo} target="_blank" rel="noopener noreferrer">
            <GithubIcon size={17} />
            {project.repoLabel}
          </a>
        ) : null}
      </div>
    </div>
  )
}

/** Proyectos secundarios: imagen arriba si hay captura; si no, texto y estructura. */
export function SideProjects() {
  return (
    <Reveal className={styles.list}>
      {projects.map((project) => (
        <article
          key={project.id}
          className={`${styles.project} ${project.image ? '' : styles.text}`}
          aria-labelledby={`${project.id}-title`}
        >
          {project.image ? (
            <>
              <Media project={project} />
              <Info project={project} />
            </>
          ) : (
            <>
              <Info project={project} />
              <Media project={project} />
            </>
          )}
        </article>
      ))}
    </Reveal>
  )
}
