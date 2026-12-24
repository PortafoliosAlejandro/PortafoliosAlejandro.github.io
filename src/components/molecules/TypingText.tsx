import { useInView } from 'react-intersection-observer'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useTyping } from '../../hooks/useTyping'
import styles from './TypingText.module.css'

type TypingTextProps = {
  lines: string[]
}

function TerminalLine({ text, cursor }: { text: string; cursor?: boolean }) {
  const isPrompt = text.startsWith('$')

  return (
    <p className={`${styles.line} ${isPrompt ? styles.prompt : styles.output}`}>
      {text}
      {cursor ? <span className={styles.cursor} /> : null}
    </p>
  )
}

/**
 * Bloque de terminal que escribe las líneas una a una al entrar en pantalla.
 * Con movimiento reducido muestra todas las líneas de golpe.
 */
export function TypingText({ lines }: TypingTextProps) {
  const reduced = useReducedMotion()
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.4 })
  const { completed, partial, done } = useTyping(lines, { enabled: !reduced, start: inView })

  return (
    <div ref={ref} className={styles.terminal} role="img" aria-label={lines.join('. ')}>
      <div className={styles.header} aria-hidden="true">
        bash
      </div>

      <div className={styles.body} aria-hidden="true">
        <div className={styles.sizer}>
          {lines.map((line) => (
            <TerminalLine key={line} text={line} />
          ))}
        </div>
        <div>
          {completed.map((line, index) => (
            <TerminalLine key={line} text={line} cursor={done && index === lines.length - 1} />
          ))}
          {partial ? <TerminalLine text={partial} cursor /> : null}
        </div>
      </div>
    </div>
  )
}
