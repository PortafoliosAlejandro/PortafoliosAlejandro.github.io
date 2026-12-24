import { useCallback, useEffect, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { Expand } from 'lucide-react'
import { useInView } from 'react-intersection-observer'
import { WindowFrame } from '../molecules/WindowFrame'
import type { Shot } from '../../data/projects'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import styles from './ShotGallery.module.css'

type ShotGalleryProps = {
  id: string
  shots: Shot[]
  platform: 'web' | 'desktop'
  windowTitle: string
  label: string
  reverse?: boolean
  onZoom: (index: number) => void
}

const SIZES = '(min-width: 1240px) 954px, (min-width: 1024px) 74vw, 94vw'

/**
 * Capturas en una ventana. En el celular se deslizan con el dedo; en escritorio
 * se eligen con pestañas (flechas, Inicio y Fin con el teclado).
 */
export function ShotGallery({ id, shots, platform, windowTitle, label, reverse, onZoom }: ShotGalleryProps) {
  const reduced = useReducedMotion()
  const [active, setActive] = useState(0)
  const track = useRef<HTMLDivElement>(null)
  const tabs = useRef<HTMLDivElement>(null)
  // Destino de un desplazamiento pedido por una pestaña; evita parpadeos intermedios.
  const target = useRef<number | null>(null)
  const { ref: viewRef, inView } = useInView({ triggerOnce: true, rootMargin: '300px 0px' })

  // Mantiene a la vista la pestaña activa cuando la fila es deslizable.
  useEffect(() => {
    const row = tabs.current
    const tab = row?.children[active] as HTMLElement | undefined
    if (!row || !tab || row.scrollWidth <= row.clientWidth) return
    row.scrollTo({
      left: tab.offsetLeft - row.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2,
      behavior: reduced ? 'auto' : 'smooth',
    })
  }, [active, reduced])

  // Al cambiar el ancho de la ventana, la captura activa sigue alineada.
  useEffect(() => {
    const element = track.current
    if (!element) return
    const observer = new ResizeObserver(() => {
      setActive((index) => {
        element.scrollTo({ left: index * element.clientWidth, behavior: 'instant' })
        return index
      })
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const go = useCallback(
    (index: number) => {
      const element = track.current
      if (!element) return
      const near = Math.abs(index * element.clientWidth - element.scrollLeft) <= element.clientWidth * 1.1
      target.current = index
      setActive(index)
      element.scrollTo({
        left: index * element.clientWidth,
        behavior: near && !reduced ? 'smooth' : 'instant',
      })
    },
    [reduced],
  )

  const handleScroll = () => {
    const element = track.current
    if (!element || element.clientWidth === 0) return
    const index = Math.round(element.scrollLeft / element.clientWidth)
    if (target.current !== null) {
      if (Math.abs(element.scrollLeft - target.current * element.clientWidth) < 2) target.current = null
      return
    }
    setActive(index)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = shots.length - 1
    const next: Record<string, number> = {
      ArrowDown: active === last ? 0 : active + 1,
      ArrowRight: active === last ? 0 : active + 1,
      ArrowUp: active === 0 ? last : active - 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }
    const index = next[event.key]
    if (index === undefined) return
    event.preventDefault()
    go(index)
    const tab = event.currentTarget.children[index] as HTMLElement
    tab.focus({ preventScroll: true })
  }

  const current = shots[active]

  return (
    <div ref={viewRef} className={[styles.gallery, reverse && styles.reverse].filter(Boolean).join(' ')}>
      <div ref={tabs} className={styles.tabs} role="tablist" aria-label={label} onKeyDown={handleKeyDown}>
        {shots.map((shot, index) => (
          <button
            key={shot.src}
            type="button"
            role="tab"
            id={`${id}-tab-${index}`}
            aria-selected={index === active}
            aria-controls={`${id}-panel`}
            tabIndex={index === active ? 0 : -1}
            className={styles.tab}
            onClick={() => go(index)}
          >
            {shot.label}
            {shot.shortcut ? <kbd className={styles.key}>{shot.shortcut}</kbd> : null}
          </button>
        ))}
      </div>

      <div
        id={`${id}-panel`}
        className={styles.stage}
        role="tabpanel"
        aria-labelledby={`${id}-tab-${active}`}
      >
        <WindowFrame platform={platform} title={windowTitle}>
          <div
            ref={track}
            className={styles.track}
            tabIndex={-1}
            onScroll={handleScroll}
            onPointerDown={() => {
              target.current = null
            }}
          >
            {shots.map((shot, index) => {
              // Solo se descargan la captura visible y sus vecinas.
              const near = inView && Math.abs(index - active) <= 1
              return (
                <button
                  key={shot.src}
                  type="button"
                  className={styles.slide}
                  onClick={() => onZoom(index)}
                  aria-label={`Ampliar captura: ${shot.label}`}
                  aria-hidden={index !== active}
                  tabIndex={index === active ? 0 : -1}
                >
                  <img
                    src={shot.src}
                    srcSet={shot.srcSet}
                    sizes={SIZES}
                    alt={shot.alt}
                    width={shot.width}
                    height={shot.height}
                    loading={near ? 'eager' : 'lazy'}
                    decoding="async"
                  />
                  <span className={styles.zoom} aria-hidden="true">
                    <Expand size={15} />
                    Ampliar
                  </span>
                </button>
              )
            })}
          </div>
        </WindowFrame>
        <p className={styles.caption}>
          <span aria-live="polite">{current.detail}</span>
          <span className={styles.count} aria-label={`Captura ${active + 1} de ${shots.length}`}>
            {active + 1} / {shots.length}
          </span>
        </p>
      </div>
    </div>
  )
}
