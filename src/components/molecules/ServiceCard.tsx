import { ArrowRight, Check, Mail } from 'lucide-react'
import { Icon } from '../atoms/Icon'
import { Text } from '../atoms/Text'
import { mailto } from '../../data/profile'
import type { Service } from '../../data/services'
import styles from './ServiceCard.module.css'

type ServiceCardProps = {
  service: Service
  index: number
}

export function ServiceCard({ service, index }: ServiceCardProps) {
  return (
    <article className={styles.card} aria-labelledby={`servicio-${service.id}`}>
      <div className={styles.head}>
        <span className={styles.icon}>
          <Icon icon={service.icon} size={26} />
        </span>
        <span className={styles.number} aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <h3 id={`servicio-${service.id}`} className={styles.title}>
        {service.title}
      </h3>
      <Text size="sm" muted>
        {service.description}
      </Text>

      <ul className={styles.points}>
        {service.points.map((point) => (
          <li key={point}>
            <Check size={16} aria-hidden="true" className={styles.check} />
            {point}
          </li>
        ))}
      </ul>

      <div className={styles.actions}>
        <a className={styles.primary} href={mailto(service.subject)}>
          <Mail size={16} aria-hidden="true" />
          Cotizar
        </a>
        {service.example ? (
          <a className={styles.link} href={service.example.href}>
            {service.example.label}
            <ArrowRight size={15} aria-hidden="true" />
          </a>
        ) : null}
      </div>
    </article>
  )
}
