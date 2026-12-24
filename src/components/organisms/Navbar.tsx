import { useEffect, useState } from 'react'
import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import { Download, Mail, Menu, X } from 'lucide-react'
import { Button } from '../atoms/Button'
import { NavLink } from '../molecules/NavLink'
import { cvFileName, cvUrl, mailto, navItems, sectionHref } from '../../data/profile'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useScrolled } from '../../hooks/useScrolled'
import styles from './Navbar.module.css'

const HOME = 'inicio'
const sectionIds = [HOME, ...navItems.map((item) => item.id)]

function CvButton({ size = 'sm', className }: { size?: 'sm' | 'lg'; className?: string }) {
  return (
    <Button
      href={cvUrl ?? undefined}
      download={cvUrl ? cvFileName : undefined}
      disabled={!cvUrl}
      icon={Download}
      size={size}
      className={className}
    >
      Descargar CV
    </Button>
  )
}

export function Navbar() {
  const [open, setOpen] = useState(false)
  const scrolled = useScrolled(24)
  const activeId = useActiveSection(sectionIds)
  const reduced = useReducedMotion()
  const path = activeId && activeId !== HOME ? activeId : 'alejandro'

  // Mientras el menú móvil está abierto: bloquea el scroll, deja el resto de la
  // página fuera del teclado, cierra con Escape y también si la ventana pasa a
  // tamaño escritorio.
  useEffect(() => {
    if (!open) return
    const background = document.querySelectorAll<HTMLElement>('main, footer')
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    background.forEach((element) => {
      element.inert = true
    })

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const desktop = window.matchMedia('(min-width: 1024px)')
    const handleResize = () => {
      if (desktop.matches) setOpen(false)
    }

    window.addEventListener('keydown', handleKey)
    desktop.addEventListener('change', handleResize)
    return () => {
      document.body.style.overflow = previous
      background.forEach((element) => {
        element.inert = false
      })
      window.removeEventListener('keydown', handleKey)
      desktop.removeEventListener('change', handleResize)
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <header
      className={[styles.header, (scrolled || open) && styles.scrolled].filter(Boolean).join(' ')}
    >
      <nav className={`container ${styles.nav}`} aria-label="Navegación principal">
        <a href={sectionHref(HOME)} className={styles.logo} onClick={close}>
          <span className="visually-hidden">Ir al inicio</span>
          <span className={styles.logoMark} aria-hidden="true">
            A
          </span>
          <span className={styles.path} aria-hidden="true">
            ~/<span>{path}</span>
          </span>
        </a>

        <ul className={styles.links}>
          {navItems.map((item) => (
            <li key={item.id}>
              <NavLink href={sectionHref(item.id)} label={item.label} active={activeId === item.id} />
            </li>
          ))}
        </ul>

        <div className={styles.actions}>
          <CvButton />
        </div>

        <button
          type="button"
          className={styles.toggle}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
        </button>
      </nav>

      <AnimatePresence>
        {open ? (
          <m.div
            id="mobile-menu"
            className={styles.mobile}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: reduced ? 0 : 0.22, ease: 'easeOut' }}
          >
            <ul className={styles.mobileLinks}>
              {navItems.map((item) => (
                <li key={item.id}>
                  <NavLink
                    href={sectionHref(item.id)}
                    label={item.label}
                    active={activeId === item.id}
                    onClick={close}
                    className={styles.mobileLink}
                  />
                </li>
              ))}
            </ul>
            <div className={styles.mobileActions}>
              <CvButton size="lg" />
              <Button href={mailto()} variant="outline" icon={Mail} size="lg">
                Escribirme
              </Button>
            </div>
          </m.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
