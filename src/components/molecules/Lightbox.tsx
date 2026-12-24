import { useEffect, useRef } from 'react'
import type { KeyboardEvent, MouseEvent } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { Shot } from '../../data/projects'
import styles from './Lightbox.module.css'

type LightboxProps = {
  shots: Shot[]
  /** Índice de la captura abierta, o `null` si el visor está cerrado. */
  index: number | null
  onClose: () => void
  onChange: (index: number) => void
  label: string
}

/**
 * Visor de capturas a pantalla completa sobre `<dialog>` nativo:
 * Escape cierra, las flechas navegan y el foco queda dentro del diálogo.
 */
export function Lightbox({ shots, index, onClose, onChange, label }: LightboxProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const viewport = useRef<HTMLDivElement>(null)
  const open = index !== null

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  // Bloquea el scroll de la página mientras el visor está abierto.
  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [open])

  const go = (step: number) => {
    if (index === null) return
    onChange((index + step + shots.length) % shots.length)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === 'ArrowRight') go(1)
    if (event.key === 'ArrowLeft') go(-1)
  }

  // Clic fuera de la imagen (sobre el fondo) cierra el visor.
  const handleClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) onClose()
  }

  // Cada captura empieza desde su esquina superior izquierda.
  useEffect(() => {
    viewport.current?.scrollTo({ left: 0, top: 0, behavior: 'instant' })
  }, [index])

  const shot = index !== null ? shots[index] : null

  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      aria-label={label}
      onClose={onClose}
      onKeyDown={handleKeyDown}
    >
      {shot ? (
        <>
          <button type="button" className={`${styles.control} ${styles.close}`} onClick={onClose} aria-label="Cerrar">
            <X size={22} aria-hidden="true" />
          </button>
          <div ref={viewport} className={styles.viewport} onClick={handleClick}>
            <img
              key={shot.src}
              src={shot.src}
              alt={shot.alt}
              width={shot.width}
              height={shot.height}
              className={shot.height > shot.width ? styles.tall : styles.image}
            />
          </div>
          <div className={styles.footer}>
            <p className={styles.caption} aria-live="polite">
              <strong>
                {shot.label} ({(index ?? 0) + 1} de {shots.length})
              </strong>
              {shot.detail}
            </p>
            <div className={styles.controls}>
              <button type="button" className={styles.control} onClick={() => go(-1)} aria-label="Captura anterior">
                <ChevronLeft size={24} aria-hidden="true" />
              </button>
              <button type="button" className={styles.control} onClick={() => go(1)} aria-label="Captura siguiente">
                <ChevronRight size={24} aria-hidden="true" />
              </button>
            </div>
          </div>
        </>
      ) : null}
    </dialog>
  )
}
