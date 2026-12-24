import { LazyMotion } from 'motion/react'
import { Outlet } from 'react-router-dom'
import { BackToTop } from '../organisms/BackToTop'
import { Footer } from '../organisms/Footer'
import { Navbar } from '../organisms/Navbar'
import styles from './MainLayout.module.css'

// Motion se descarga aparte, después de la primera pintura.
const loadMotion = () => import('../../motionFeatures').then((module) => module.default)

/** Estructura común: enlace de salto, navbar, contenido y footer. */
export function MainLayout() {
  return (
    <LazyMotion features={loadMotion} strict>
      <a className={styles.skip} href="#contenido">
        Saltar al contenido
      </a>
      <Navbar />
      <main id="contenido" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <BackToTop />
    </LazyMotion>
  )
}
