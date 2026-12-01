import { ArrowUpRight } from 'lucide-react'
import { GithubIcon } from '../atoms/GithubIcon'
import { ProjectCard } from '../molecules/ProjectCard'
import { Reveal } from '../molecules/Reveal'
import { SectionHeading } from '../molecules/SectionHeading'
import { profile } from '../../data/profile'
import { projects } from '../../data/projects'
import { MarketplaceShowcase } from './MarketplaceShowcase'
import { PosShowcase } from './PosShowcase'
import styles from './Projects.module.css'

export function Projects() {
  return (
    <section id="proyectos" className="section" aria-labelledby="proyectos-title">
      <div className="container">
        <SectionHeading
          eyebrow="$ ls proyectos/"
          title={
            <>
              Proyectos <span className="gradient-text">destacados</span>
            </>
          }
          description="Dos productos que trabajan juntos (tienda en línea y punto de venta) y proyectos donde practico y exploro."
          titleId="proyectos-title"
        />

        <div className={styles.featured}>
          <MarketplaceShowcase />
          <PosShowcase />
        </div>

        <h3 className={styles.subheading}>Más proyectos</h3>
        <div className={styles.grid}>
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.1} className={styles.item}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
          <Reveal delay={projects.length * 0.1} className={styles.item}>
            <a className={styles.more} href={profile.github} target="_blank" rel="noopener noreferrer">
              <GithubIcon size={34} />
              <span className={styles.moreTitle}>Todo mi código en GitHub</span>
              <span className={styles.moreUser}>
                @{profile.githubUser}
                <ArrowUpRight size={16} aria-hidden="true" />
              </span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
