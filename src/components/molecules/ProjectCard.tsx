import { ArrowUpRight, ExternalLink } from 'lucide-react'
import { GithubIcon } from '../atoms/GithubIcon'
import { Tag } from '../atoms/Tag'
import { TechLogo } from '../atoms/TechLogo'
import { Text } from '../atoms/Text'
import { Title } from '../atoms/Title'
import { tech } from '../../data/tech'
import type { Project } from '../../data/projects'
import styles from './ProjectCard.module.css'

type ProjectCardProps = {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  const [mainTech] = project.tech

  return (
    <article className={styles.card} aria-labelledby={`${project.id}-title`}>
      <div className={styles.top}>
        <span className={styles.icon}>
          <TechLogo id={mainTech} size={26} />
        </span>
        <span className={styles.badge}>{project.badge}</span>
      </div>

      <div className={styles.body}>
        <Title as="h3" size="md" id={`${project.id}-title`}>
          {project.title}
        </Title>
        <p className={styles.tagline}>{project.tagline}</p>
        <Text size="sm" muted className={styles.description}>
          {project.description}
        </Text>
      </div>

      <ul className={styles.tags} aria-label="Tecnologías del proyecto">
        {project.tech.map((id) => (
          <Tag key={id}>
            <TechLogo id={id} size={13} />
            {tech[id].name}
          </Tag>
        ))}
      </ul>

      <div className={styles.actions}>
        {project.repo ? (
          <a className={styles.action} href={project.repo} target="_blank" rel="noopener noreferrer">
            <GithubIcon size={17} />
            {project.repoLabel ?? 'Ver código'}
            <ArrowUpRight size={15} aria-hidden="true" className={styles.arrow} />
          </a>
        ) : null}

        {project.demo ? (
          <a className={styles.action} href={project.demo} target="_blank" rel="noopener noreferrer">
            <ExternalLink size={17} aria-hidden="true" />
            Demo
          </a>
        ) : null}
      </div>
    </article>
  )
}
