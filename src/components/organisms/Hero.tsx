import { ArrowDown, Download, Mail } from 'lucide-react'
import { Button } from '../atoms/Button'
import { TechList } from '../molecules/TechList'
import { WindowFrame } from '../molecules/WindowFrame'
import { cvFileName, cvUrl, profile } from '../../data/profile'
import { heroShots, marketplace, sistemaPos } from '../../data/projects'
import { mainStack } from '../../data/tech'
import styles from './Hero.module.css'

const [firstName, lastName] = profile.name.split(' ')

/** Quién soy, qué hago y con qué, junto a los dos productos conectados. */
export function Hero() {
  return (
    <section id="inicio" className={styles.hero} aria-labelledby="hero-title">
      <div className="container">
        <p className={styles.meta}>
          <span className={styles.available}>{profile.availability}</span>
          <span>{profile.location}</span>
        </p>

        <h1 id="hero-title" className={styles.name}>
          <span>{firstName} </span>
          <span>
            {lastName}
            <i className={styles.cursor} aria-hidden="true" />
          </span>
        </h1>

        <div className={styles.grid}>
          <div className={styles.content}>
            <p className={styles.role}>{profile.role}</p>
            <p className={styles.lead}>
              Construí una tienda en línea y un punto de venta de escritorio que comparten inventario.
              Hago la base de datos, el servidor y la interfaz.
            </p>

            <div className={styles.buttons}>
              <Button href="#proyectos" icon={ArrowDown} size="lg">
                Ver proyectos
              </Button>
              <Button href="#contacto" variant="outline" icon={Mail} size="lg">
                Contactarme
              </Button>
            </div>
            {cvUrl ? (
              <a className={`text-link ${styles.cv}`} href={cvUrl} download={cvFileName}>
                <Download size={18} aria-hidden="true" />
                Descargar CV
              </a>
            ) : null}
          </div>

          <div className={styles.stage}>
            <a
              className={`${styles.window} ${styles.web}`}
              href={`#${marketplace.id}`}
              aria-label={`${marketplace.windowTitle}: ver el proyecto Marketplace`}
            >
              <WindowFrame platform="web" title={marketplace.windowTitle}>
                <img
                  {...heroShots.web}
                  sizes="(min-width: 1240px) 560px, (min-width: 1024px) 46vw, 90vw"
                  fetchPriority="high"
                />
              </WindowFrame>
            </a>

            <div className={styles.lower}>
              <a
                className={`${styles.window} ${styles.desktop}`}
                href={`#${sistemaPos.id}`}
                aria-label="Punto de venta: ver el proyecto Sistema POS"
              >
                <WindowFrame platform="desktop" title="Punto de venta">
                  <img {...heroShots.desktop} sizes="(min-width: 1024px) 290px, 52vw" />
                </WindowFrame>
              </a>
              <div className={styles.join}>
                <span className={styles.lineDown} aria-hidden="true" />
                <span className={styles.lineIn} aria-hidden="true" />
                <p className={styles.joinLabel}>
                  <strong>Un solo inventario</strong>
                  Web y caja, misma base
                </p>
              </div>
            </div>
          </div>

          <div className={styles.stack}>
            <TechList items={mainStack} size="lg" label="Tecnologías principales" />
          </div>
        </div>
      </div>
    </section>
  )
}
