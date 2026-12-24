import { Text } from '../atoms/Text'
import { Title } from '../atoms/Title'
import { Reveal } from '../molecules/Reveal'
import { orderFlow } from '../../data/projects'
import styles from './OrderFlow.module.css'

/** Cómo viaja un pedido de la tienda a la caja: une los dos proyectos principales. */
export function OrderFlow() {
  return (
    <Reveal className={styles.flow}>
      <ol className={styles.steps} aria-label="Recorrido de un pedido entre los dos productos">
        {orderFlow.map((step) => (
          <li key={step.title} className={`${styles.step} ${styles[step.where]}`}>
            <Title as="h4" size="md">
              {step.title}
            </Title>
            <Text muted className={styles.text}>
              {step.text}
            </Text>
          </li>
        ))}
      </ol>
    </Reveal>
  )
}
