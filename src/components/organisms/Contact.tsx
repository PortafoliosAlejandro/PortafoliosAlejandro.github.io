import { ArrowRight, Download } from 'lucide-react'
import { Button } from '../atoms/Button'
import { GithubIcon } from '../atoms/GithubIcon'
import { WhatsappIcon } from '../atoms/WhatsappIcon'
import { CopyEmail } from '../molecules/CopyEmail'
import { cvFileName, cvUrl, mailto, profile, whatsappUrl } from '../../data/profile'
import { Section } from '../templates/Section'
import styles from './Contact.module.css'

/** Atajos de contacto según lo que busca la persona. */
const intents = [
  {
    title: 'Tengo una oferta laboral',
    text: 'Busco sumarme a un equipo como desarrollador fullstack.',
    subject: 'Oferta laboral para Alejandro',
  },
  {
    title: 'Quiero software para mi negocio',
    text: 'Tienda en línea, punto de venta o un desarrollo a medida.',
    subject: 'Quiero cotizar un proyecto',
  },
]

export function Contact() {
  return (
    <Section
      id="contacto"
      command="contact --now"
      title="¿Construimos algo juntos?"
      description="Elige una opción y se abre tu correo con el asunto listo, o escríbeme por WhatsApp."
    >
      <ul className={styles.intents}>
        {intents.map(({ title, text, subject }) => (
          <li key={title}>
            <a className={styles.intent} href={mailto(subject)}>
              <span>
                <span className={styles.intentTitle}>{title}</span>
                <span className={styles.intentText}>{text}</span>
              </span>
              <ArrowRight size={24} aria-hidden="true" className={styles.arrow} />
            </a>
          </li>
        ))}
      </ul>

      <div className={styles.direct}>
        <Button href={whatsappUrl} external icon={WhatsappIcon} size="lg">
          Escribirme por WhatsApp
        </Button>
        <a className={`text-link ${styles.email}`} href={mailto()}>
          {profile.email}
        </a>
        <div className={styles.actions}>
          <CopyEmail />
          <Button href={profile.github} external icon={GithubIcon} variant="outline" size="sm">
            GitHub
          </Button>
          <Button
            href={cvUrl ?? undefined}
            download={cvUrl ? cvFileName : undefined}
            disabled={!cvUrl}
            variant="outline"
            icon={Download}
            size="sm"
          >
            Descargar CV
          </Button>
        </div>
      </div>
    </Section>
  )
}
