import type { ReactNode } from 'react'
import styles from './WindowFrame.module.css'

type WindowFrameProps = {
  /** `web` se dibuja como navegador; `desktop`, como ventana de Windows. */
  platform: 'web' | 'desktop'
  title: string
  children: ReactNode
  className?: string
}

/** Marco de ventana para las capturas. */
export function WindowFrame({ platform, title, children, className }: WindowFrameProps) {
  return (
    <div className={[styles.window, styles[platform], className].filter(Boolean).join(' ')}>
      <span className={styles.bar} aria-hidden="true">
        <span className={styles.title}>{title}</span>
        {platform === 'desktop' ? (
          <span className={styles.controls}>
            <svg width="46" height="10" viewBox="0 0 46 10" fill="none" stroke="currentColor">
              <path d="M0 5.5h9M18.5.5h9v9h-9zM37 .5l9 9M46 .5l-9 9" />
            </svg>
          </span>
        ) : null}
      </span>
      {children}
    </div>
  )
}
