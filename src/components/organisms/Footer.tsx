import { cvFileName, cvUrl, mailto, navItems, profile, sectionHref, whatsappUrl } from '../../data/profile'
import { marketplace, projects, sistemaPos } from '../../data/projects'
import { useYear } from '../../hooks/useYear'
import styles from './Footer.module.css'

const external = { target: '_blank', rel: 'noopener noreferrer' }

const projectLinks = [
  ...[marketplace, sistemaPos].map(({ id, title }) => ({ id, title, href: sectionHref(id), props: {} })),
  ...projects.map(({ id, title, demo, repo }) => ({ id, title, href: demo ?? repo, props: external })),
]

export function Footer() {
  const year = useYear()

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <div className={styles.signature}>
            <p className={styles.name}>{profile.name}</p>
            <p className={styles.role}>{profile.role}</p>
            <p>{profile.location}</p>
          </div>

          <div className={styles.columns}>
            <nav aria-label="Secciones">
              <h2 className={styles.columnTitle}>Secciones</h2>
              <ul>
                {navItems.map((item) => (
                  <li key={item.id}>
                    <a href={sectionHref(item.id)}>{item.label}</a>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Proyectos">
              <h2 className={styles.columnTitle}>Proyectos</h2>
              <ul>
                {projectLinks.map((link) => (
                  <li key={link.id}>
                    <a href={link.href} {...link.props}>
                      {link.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h2 className={styles.columnTitle}>Contacto</h2>
              <ul>
                <li>
                  <a href={whatsappUrl} {...external}>
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a href={mailto()}>Correo</a>
                </li>
                <li>
                  <a href={profile.github} {...external}>
                    GitHub
                  </a>
                </li>
                {cvUrl ? (
                  <li>
                    <a href={cvUrl} download={cvFileName}>
                      Descargar CV
                    </a>
                  </li>
                ) : null}
              </ul>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>
            © {year} {profile.name}
          </p>
          <p>
            Hecho con React, Vite y TypeScript.{' '}
            <a className="text-link" href={profile.siteRepo} {...external}>
              Ver el código de este sitio
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
