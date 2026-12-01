import { Reveal } from '../molecules/Reveal'
import { SectionHeading } from '../molecules/SectionHeading'
import { ServiceCard } from '../molecules/ServiceCard'
import { services } from '../../data/services'
import styles from './Services.module.css'

export function Services() {
  return (
    <section id="servicios" className="section" aria-labelledby="servicios-title">
      <div className="container">
        <SectionHeading
          eyebrow="$ ./servicios --negocios"
          title={
            <>
              Soluciones listas para <span className="gradient-text">tu negocio</span>
            </>
          }
          description="Software que ya funciona y se adapta a tu marca, o un desarrollo a medida. Escríbeme y te cuento cómo quedaría en tu caso."
          titleId="servicios-title"
        />

        <div className={styles.grid}>
          {services.map((service, index) => (
            <Reveal key={service.id} delay={index * 0.08}>
              <ServiceCard service={service} index={index} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
