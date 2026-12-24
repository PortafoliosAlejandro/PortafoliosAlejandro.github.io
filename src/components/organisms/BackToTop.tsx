import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import { ArrowUp } from 'lucide-react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useScrolled } from '../../hooks/useScrolled'
import styles from './BackToTop.module.css'

/** Botón flotante que aparece al bajar y vuelve al inicio. */
export function BackToTop() {
  const scrolled = useScrolled(1400)
  const reduced = useReducedMotion()

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
  }

  return (
    <AnimatePresence>
      {scrolled ? (
        <m.button
          type="button"
          className={styles.button}
          onClick={handleClick}
          aria-label="Volver arriba"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          whileTap={reduced ? undefined : { scale: 0.94 }}
          transition={{ duration: reduced ? 0 : 0.22, ease: 'easeOut' }}
        >
          <ArrowUp size={20} aria-hidden="true" />
        </m.button>
      ) : null}
    </AnimatePresence>
  )
}
