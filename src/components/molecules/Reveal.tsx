import { useInView } from 'react-intersection-observer'
import type { ReactNode } from 'react'
import styles from './Reveal.module.css'

type RevealProps = {
  children: ReactNode
  className?: string
}

/**
 * Entrada discreta la primera vez que un bloque aparece en pantalla.
 * El contenido sale visible en el HTML: solo se oculta lo que está más abajo de
 * la pantalla cuando JavaScript ya cargó, así nada depende de la animación.
 */
export function Reveal({ children, className }: RevealProps) {
  const { ref, inView, entry } = useInView({ triggerOnce: true, rootMargin: '0px 0px -8% 0px' })
  const below = entry !== undefined && entry.boundingClientRect.top > (entry.rootBounds?.bottom ?? 0)

  return (
    <div
      ref={ref}
      className={[styles.reveal, below && !inView && styles.hidden, className].filter(Boolean).join(' ')}
    >
      {children}
    </div>
  )
}
