import type { CSSProperties } from 'react'
import { tech } from '../../data/tech'
import type { TechId } from '../../data/tech'
import styles from './TechLogo.module.css'

type TechLogoProps = {
  id: TechId
  size?: number
  className?: string
  /** Si es `true`, el logo se anuncia con el nombre de la tecnología. */
  labelled?: boolean
}

/** Logo de una tecnología en su color de marca (o monograma si no hay logo). */
export function TechLogo({ id, size = 24, className, labelled = false }: TechLogoProps) {
  const item = tech[id]
  const a11y = labelled
    ? { role: 'img' as const, 'aria-label': item.name }
    : { 'aria-hidden': true as const }

  if ('logo' in item && item.logo) {
    return (
      <svg
        viewBox={'viewBox' in item ? item.viewBox : '0 0 24 24'}
        width={size}
        height={size}
        fill={item.color}
        className={className}
        focusable="false"
        {...a11y}
      >
        <path d={item.logo.path} />
      </svg>
    )
  }

  const style = {
    '--logo-color': item.color,
    width: size,
    height: size,
    fontSize: size * 0.42,
  } as CSSProperties

  return (
    <span className={[styles.mono, className].filter(Boolean).join(' ')} style={style} {...a11y}>
      {'abbr' in item ? item.abbr : item.name.slice(0, 2)}
    </span>
  )
}
