import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Expand } from 'lucide-react'
import { Lightbox } from '../molecules/Lightbox'
import type { Shot } from '../../data/projects'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import styles from './Showcase.module.css'

type Props = {
  shots: Shot[]
  /** Texto de la barra de arriba para cada captura (ruta del navegador o título de la ventana). */
  bar: (caption: string) => string
  label: string
}

/** Capturas en una ventana con miniaturas, recorrido automático y visor ampliado. */
export function ShotGallery({ shots, bar, label }: Props) {
  const reduced = useReducedMotion()
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [userPicked, setUserPicked] = useState(false)
  const [lightbox, setLightbox] = useState<number | null>(null)
  const desktopShots = shots.filter((shot) => shot.device !== 'mobile')
  const mobileIndex = shots.findIndex((shot) => shot.device === 'mobile')

  // Recorre las capturas solo hasta que la persona elige una.
  const autoplay = !reduced && !paused && !userPicked && lightbox === null
  useEffect(() => {
    if (!autoplay) return
    const id = window.setInterval(() => {
      setActive((value) => (value + 1) % desktopShots.length)
    }, 4500)
    return () => window.clearInterval(id)
  }, [autoplay, desktopShots.length])

  const current = desktopShots[active]
  const pick = (index: number) => {
    setUserPicked(true)
    setActive(index)
  }

  return (
    <>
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
            <span className={styles.url}>{bar(current.caption)}</span>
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

      <div className={styles.thumbs} role="group" aria-label={label}>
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

      <Lightbox shots={shots} index={lightbox} onClose={() => setLightbox(null)} onChange={setLightbox} label={label} />
    </>
  )
}
