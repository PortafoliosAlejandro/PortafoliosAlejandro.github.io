import { ArrowUpRight, Briefcase, Download, Mail, Store } from 'lucide-react'
import { Button } from '../atoms/Button'
import { GithubIcon } from '../atoms/GithubIcon'
import { Reveal } from '../molecules/Reveal'
import { SectionHeading } from '../molecules/SectionHeading'
import { cvFileName, cvUrl, mailto, profile } from '../../data/profile'
import styles from './Contact.module.css'

/** Atajos de contacto según lo que busca la persona. */
const intents = [
  {
    icon: Briefcase,
    title: 'Tengo una oferta laboral',
    text: 'Busco sumarme a un equipo como desarrollador fullstack.',
    subject: 'Oferta laboral para Alejandro',
  },
  {
    icon: Store,
    title: 'Quiero software para mi negocio',
    text: 'Tienda en línea, punto de venta o un desarrollo a medida.',
    subject: 'Quiero cotizar un proyecto',
  },
]

export function Contact() {
  return (
    <section id="contacto" className="section" aria-labelledby="contacto-title">
      <div className="container">
        <Reveal className={styles.card}>
          <div className={styles.glow} aria-hidden="true" />
          <SectionHeading
            eyebrow="$ contact --now"
            title={
              <>
                ¿Construimos algo <span className="gradient-text">juntos</span>?
              </>
            }
            description="Respondo rápido. Elige una opción y se abre tu correo con el asunto listo."
            titleId="contacto-title"
            align="center"
          />

          <ul className={styles.intents}>
            {intents.map(({ icon: IntentIcon, title, text, subject }) => (
              <li key={title}>
                <a className={styles.intent} href={mailto(subject)}>
                  <span className={styles.intentIcon}>
                    <IntentIcon size={22} aria-hidden="true" />
                  </span>
                  <span className={styles.intentText}>
                    <strong>{title}</strong>
                    <span>{text}</span>
                  </span>
                  <ArrowUpRight size={18} aria-hidden="true" className={styles.intentArrow} />
                </a>
              </li>
            ))}
          </ul>

          <div className={styles.actions}>
            <Button href={`mailto:${profile.email}`} icon={Mail} size="lg">
              {profile.email}
            </Button>
            <Button href={profile.github} external icon={GithubIcon} variant="outline" size="lg">
              GitHub
            </Button>
            <Button
              href={cvUrl ?? undefined}
              download={cvUrl ? cvFileName : undefined}
              disabled={!cvUrl}
              variant="outline"
              icon={Download}
              size="lg"
            >
              Descargar CV
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
