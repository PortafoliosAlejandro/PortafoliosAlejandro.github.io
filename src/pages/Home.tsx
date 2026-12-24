import { About } from '../components/organisms/About'
import { Contact } from '../components/organisms/Contact'
import { Experience } from '../components/organisms/Experience'
import { Hero } from '../components/organisms/Hero'
import { Projects } from '../components/organisms/Projects'
import { Services } from '../components/organisms/Services'
import { Skills } from '../components/organisms/Skills'

/**
 * Página única del portafolio. El orden sigue las preguntas de quien llega:
 * quién es, qué ha construido, con qué, dónde lo aprendió y cómo contactarlo.
 */
export function Home() {
  return (
    <>
      <Hero />
      <Projects />
      <Skills />
      <Experience />
      <About />
      <Services />
      <Contact />
    </>
  )
}
