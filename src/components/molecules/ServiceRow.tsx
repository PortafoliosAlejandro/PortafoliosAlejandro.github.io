import { Mail } from 'lucide-react'
import { Button } from '../atoms/Button'
import { Text } from '../atoms/Text'
import { Title } from '../atoms/Title'
import { mailto } from '../../data/profile'
import type { Service } from '../../data/services'
import styles from './ServiceRow.module.css'

export function ServiceRow({ service }: { service: Service }) {
  return (
    <li className={styles.row}>
      <div className={styles.text}>
        <Title as="h3" size="md">
          {service.title}
        </Title>
        <Text muted>{service.description}</Text>
      </div>

      <ul className={styles.points}>
        {service.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>

      <div className={styles.actions}>
        <Button
          href={mailto(service.subject)}
          variant="outline"
          size="sm"
          icon={Mail}
          ariaLabel={`Cotizar: ${service.title}`}
        >
          Cotizar
        </Button>
        {service.example ? (
          <a className={`text-link ${styles.example}`} href={service.example.href}>
            {service.example.label}
          </a>
        ) : null}
      </div>
    </li>
  )
}
