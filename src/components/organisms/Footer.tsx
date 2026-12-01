import { Mail } from 'lucide-react'
import { GithubIcon } from '../atoms/GithubIcon'
import { navItems, profile } from '../../data/profile'
import styles from './Footer.module.css'

// El año se calcula al cargar el módulo (no durante el render).
const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brand}>
          <span className={styles.mark} aria-hidden="true">
            A
          </span>
          <div>
            <p className={styles.name}>{profile.name}</p>
            <p className={styles.role}>
              {profile.role} · {profile.location}
            </p>
          </div>
        </div>

        <nav aria-label="Secciones">
          <ul className={styles.links}>
            {navItems.map((item) => (
              <li key={item.id}>
                <a href={`${import.meta.env.BASE_URL}#${item.id}`}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.social}>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <GithubIcon size={20} />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Enviar correo">
            <Mail size={20} aria-hidden="true" />
          </a>
        </div>
      </div>
      <p className={`container ${styles.copy}`}>
        <span className="mono">© {year}</span> {profile.name}. Hecho con React, Vite y TypeScript.
      </p>
    </footer>
  )
}
