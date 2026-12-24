import { ArrowLeft } from 'lucide-react'
import { Button } from '../components/atoms/Button'
import { Text } from '../components/atoms/Text'
import { Title } from '../components/atoms/Title'
import styles from './NotFound.module.css'

export function NotFound() {
  return (
    <section className={styles.wrapper} aria-labelledby="notfound-title">
      <div className="container">
        <p className={styles.code} aria-hidden="true">
          <span>$</span> cd: 404, no existe esa ruta
        </p>
        <Title as="h1" id="notfound-title" className={styles.title}>
          Página no encontrada
        </Title>
        <Text muted size="lg" className={styles.text}>
          La ruta que buscas no existe. Vuelve al inicio para seguir explorando el portafolio.
        </Text>
        <Button href={import.meta.env.BASE_URL} icon={ArrowLeft} className={styles.action}>
          Volver al inicio
        </Button>
      </div>
    </section>
  )
}
