import { ServiceRow } from '../molecules/ServiceRow'
import { services } from '../../data/services'
import { Section } from '../templates/Section'

export function Services() {
  return (
    <Section
      id="servicios"
      command="ls servicios/"
      title="Soluciones para tu negocio"
      description="Software que ya funciona y se adapta a tu marca, o un desarrollo a medida. Escríbeme y te cuento cómo quedaría en tu caso."
    >
      <ul>
        {services.map((service) => (
          <ServiceRow key={service.id} service={service} />
        ))}
      </ul>
    </Section>
  )
}
