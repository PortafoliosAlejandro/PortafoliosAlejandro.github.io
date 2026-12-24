import type { ReactNode } from 'react'
import styles from './Text.module.css'

type TextProps = {
  children: ReactNode
  size?: 'lg' | 'md'
  muted?: boolean
  className?: string
}

export function Text({ children, size = 'md', muted = false, className }: TextProps) {
  return (
    <p className={[styles[size], muted && styles.muted, className].filter(Boolean).join(' ')}>
      {children}
    </p>
  )
}
