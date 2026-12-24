import type { ReactNode } from 'react'
import styles from './Title.module.css'

type TitleProps = {
  children: ReactNode
  as?: 'h1' | 'h2' | 'h3' | 'h4'
  /** `xl` para secciones, `lg` para proyectos principales y `md` para el resto. */
  size?: 'xl' | 'lg' | 'md'
  className?: string
  id?: string
}

export function Title({ children, as: Tag = 'h2', size = 'xl', className, id }: TitleProps) {
  return (
    <Tag className={[styles[size], className].filter(Boolean).join(' ')} id={id}>
      {children}
    </Tag>
  )
}
