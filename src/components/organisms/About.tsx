import { Text } from '../atoms/Text'
import { TypingText } from '../molecules/TypingText'
import { aboutParagraphs, attributes, terminalLines } from '../../data/profile'
import { Section } from '../templates/Section'
import styles from './About.module.css'

export function About() {
  return (
    <Section id="sobre-mi" command="whoami" title="Sobre mí">
      <div className={styles.grid}>
        <div className={styles.text}>
          {aboutParagraphs.map((paragraph) => (
            <Text key={paragraph} size="lg">
              {paragraph}
            </Text>
          ))}
        </div>
        <TypingText lines={terminalLines} />
      </div>

      <dl className={styles.attributes}>
        {attributes.map((attribute) => (
          <div key={attribute.label} className={styles.attribute}>
            <dt>{attribute.label}</dt>
            <dd>{attribute.description}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
