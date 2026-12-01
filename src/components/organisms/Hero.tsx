import { motion } from 'motion/react'
import { ArrowDown, ArrowRight, MapPin, MessageSquare } from 'lucide-react'
import { Button } from '../atoms/Button'
import { TechLogo } from '../atoms/TechLogo'
import { Reveal } from '../molecules/Reveal'
import { TypingText } from '../molecules/TypingText'
import { heroStats, profile, terminalLines } from '../../data/profile'
import type { TechId } from '../../data/tech'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import styles from './Hero.module.css'

/** Logos que flotan alrededor de la terminal. */
const floatingLogos: { id: TechId; className: string }[] = [
  { id: 'react', className: styles.f1 },
  { id: 'node', className: styles.f2 },
  { id: 'mysql', className: styles.f3 },
  { id: 'python', className: styles.f4 },
]

export function Hero() {
  const reduced = useReducedMotion()

  return (
    <section id="inicio" className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.aurora} aria-hidden="true">
        <span className={styles.blobA} />
        <span className={styles.blobB} />
        <span className={styles.blobC} />
      </div>

      <div className={`container ${styles.inner}`}>
        <div className={styles.content}>
          <Reveal className={styles.badges}>
            <span className={styles.available}>
              <span className={styles.pulse} aria-hidden="true" />
              Disponible para proyectos y empleo
            </span>
            <span className={styles.location}>
              <MapPin size={14} aria-hidden="true" />
              {profile.location}
            </span>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 id="hero-title" className={styles.title}>
              Hola, soy <span className="gradient-text">{profile.name}</span>
              <span className={styles.subtitle}>{profile.role}</span>
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className={styles.lead}>
              Construyo <strong>tiendas en línea</strong>, <strong>sistemas de punto de venta</strong> y{' '}
              <strong>aplicaciones web a medida</strong> para negocios reales, de la base de datos a la
              interfaz.
            </p>
          </Reveal>

          <Reveal delay={0.15} className={styles.buttons}>
            <Button href="#proyectos" icon={ArrowRight} size="lg">
              Ver proyectos
            </Button>
            <Button href="#contacto" variant="outline" icon={MessageSquare} size="lg">
              Hablemos
            </Button>
          </Reveal>

          <Reveal delay={0.2}>
            <dl className={styles.stats}>
              {heroStats.map((stat) => (
                <div key={stat.label} className={styles.stat}>
                  <dt className={styles.statLabel}>{stat.label}</dt>
                  <dd className={styles.statValue}>{stat.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal delay={0.2} className={styles.visual}>
          <div className={styles.terminalWrap}>
            <TypingText lines={terminalLines} />
            {floatingLogos.map((logo) => (
              <span key={logo.id} className={`${styles.floating} ${logo.className}`} aria-hidden="true">
                <TechLogo id={logo.id} size={28} />
              </span>
            ))}
          </div>
        </Reveal>
      </div>

      <a className={styles.scroll} href="#tecnologias-cinta" aria-label="Seguir bajando">
        <motion.span
          className={styles.scrollIcon}
          animate={reduced ? undefined : { y: [0, 7, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={18} aria-hidden="true" />
        </motion.span>
      </a>
    </section>
  )
}
