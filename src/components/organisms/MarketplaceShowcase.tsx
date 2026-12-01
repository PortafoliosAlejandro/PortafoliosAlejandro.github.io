import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Check, Expand, Mail } from 'lucide-react'
import { Button } from '../atoms/Button'
import { GithubIcon } from '../atoms/GithubIcon'
import { Tag } from '../atoms/Tag'
import { TechLogo } from '../atoms/TechLogo'
import { Lightbox } from '../molecules/Lightbox'
import { Reveal } from '../molecules/Reveal'
import { mailto } from '../../data/profile'
import { marketplace } from '../../data/projects'
import { tech } from '../../data/tech'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import styles from './Showcase.module.css'

const shots = marketplace.gallery ?? []
const desktopShots = shots.filter((shot) => shot.device !== 'mobile')
const mobileIndex = shots.findIndex((shot) => shot.device === 'mobile')

/** Ruta decorativa para la barra del navegador: "Mis pedidos (cliente)" → "mis-pedidos-cliente". */
const slug = (text: string) =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

/** Proyecto estrella: Marketplace, con galería de capturas y visor ampliado. */
export function MarketplaceShowcase() {
  const reduced = useReducedMotion()
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [userPicked, setUserPicked] = useState(false)
  const [lightbox, setLightbox] = useState<number | null>(null)

  // Recorre las capturas solo hasta que la persona elige una.
  const autoplay = !reduced && !paused && !userPicked && lightbox === null
  useEffect(() => {
    if (!autoplay) return
    const id = window.setInterval(() => {
      setActive((value) => (value + 1) % desktopShots.length)
    }, 4500)
    return () => window.clearInterval(id)
  }, [autoplay])

  const current = desktopShots[active]
  const pick = (index: number) => {
    setUserPicked(true)
    setActive(index)
  }

  return (
    <article id={marketplace.id} className={styles.showcase} aria-labelledby="marketplace-title">
      <Reveal className={styles.info}>
        <span className={styles.badge}>{marketplace.badge}</span>
        <h3 id="marketplace-title" className={styles.title}>
          {marketplace.title}
        </h3>
        <p className={styles.tagline}>{marketplace.tagline}</p>
        <p className={styles.description}>{marketplace.description}</p>

        <ul className={styles.highlights}>
          {marketplace.highlights?.map((item) => (
            <li key={item}>
              <Check size={16} aria-hidden="true" className={styles.check} />
              {item}
            </li>
          ))}
        </ul>

        <ul className={styles.tags} aria-label="Tecnologías del proyecto">
          {marketplace.tech.map((id) => (
            <Tag key={id}>
              <TechLogo id={id} size={13} />
              {tech[id].name}
            </Tag>
          ))}
        </ul>

        <div className={styles.actions}>
          <Button href={mailto('Quiero una demo del Marketplace')} icon={Mail}>
            Solicitar demo
          </Button>
          {marketplace.repo ? (
            <Button href={marketplace.repo} external variant="outline" icon={GithubIcon}>
              {marketplace.repoLabel}
            </Button>
          ) : null}
        </div>
      </Reveal>

      <Reveal delay={0.1} className={styles.media}>
        <div
          className={styles.stage}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div className={styles.browser}>
            <div className={styles.browserBar} aria-hidden="true">
              <span className={styles.dots}>
                <span />
                <span />
                <span />
              </span>
              <span className={styles.url}>herrajes-don-tomas.tienda/{slug(current.caption)}</span>
            </div>
            <button
              type="button"
              className={styles.screen}
              onClick={() => setLightbox(shots.indexOf(current))}
              aria-label={`Ampliar captura: ${current.caption}`}
            >
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.img
                  key={current.src}
                  src={current.src}
                  alt={current.alt}
                  width={current.width}
                  height={current.height}
                  className={styles.screenImg}
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduced ? 0 : 0.45, ease: 'easeOut' }}
                />
              </AnimatePresence>
              <span className={styles.zoom} aria-hidden="true">
                <Expand size={16} />
                Ampliar
              </span>
            </button>
          </div>

          {mobileIndex >= 0 ? (
            <button
              type="button"
              className={styles.phone}
              onClick={() => setLightbox(mobileIndex)}
              aria-label={`Ampliar captura: ${shots[mobileIndex].caption}`}
            >
              <img
                src={shots[mobileIndex].src}
                alt={shots[mobileIndex].alt}
                width={shots[mobileIndex].width}
                height={shots[mobileIndex].height}
                loading="lazy"
              />
            </button>
          ) : null}
        </div>

        <div className={styles.thumbs} role="group" aria-label="Capturas de Marketplace">
          {desktopShots.map((shot, index) => (
            <button
              key={shot.src}
              type="button"
              className={[styles.thumb, index === active && styles.thumbActive].filter(Boolean).join(' ')}
              onClick={() => pick(index)}
              aria-pressed={index === active}
              aria-label={shot.caption}
              title={shot.caption}
            >
              <img src={shot.src} alt="" width={shot.width} height={shot.height} loading="lazy" />
            </button>
          ))}
        </div>
        <p className={styles.caption} aria-live="polite">
          {current.caption}
        </p>
      </Reveal>

      <Lightbox
        shots={shots}
        index={lightbox}
        onClose={() => setLightbox(null)}
        onChange={setLightbox}
        label="Capturas de Marketplace"
      />
    </article>
  )
}
