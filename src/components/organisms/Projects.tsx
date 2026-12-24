import { Title } from '../atoms/Title'
import { profile } from '../../data/profile'
import { marketplace, sistemaPos } from '../../data/projects'
import { Section } from '../templates/Section'
import { OrderFlow } from './OrderFlow'
import { ProjectShowcase } from './ProjectShowcase'
import { SideProjects } from './SideProjects'
import styles from './Projects.module.css'

export function Projects() {
  return (
    <Section
      id="proyectos"
      command="ls proyectos/"
      title="Dos productos, un solo inventario"
      description="Una tienda en línea y un punto de venta que comparten la misma base de datos. Después, los proyectos donde practico y exploro."
      wide
    >
      <ProjectShowcase project={marketplace} />
      <OrderFlow />
      <ProjectShowcase project={sistemaPos} reverse />

      <Title as="h3" size="lg" className={styles.subheading}>
        Más proyectos
      </Title>
      <SideProjects />
      <p className={styles.more}>
        El resto está en GitHub:{' '}
        <a className="text-link" href={profile.github} target="_blank" rel="noopener noreferrer">
          @{profile.githubUser}
        </a>
      </p>
    </Section>
  )
}
