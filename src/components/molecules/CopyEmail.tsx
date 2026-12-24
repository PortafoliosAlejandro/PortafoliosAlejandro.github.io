import { useEffect, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { profile } from '../../data/profile'
import styles from './CopyEmail.module.css'

/** Copia el correo: útil cuando el equipo no tiene una aplicación de correo configurada. */
export function CopyEmail() {
  const [status, setStatus] = useState<'idle' | 'copied' | 'error'>('idle')

  useEffect(() => {
    if (status === 'idle') return
    const id = window.setTimeout(() => setStatus('idle'), 2400)
    return () => window.clearTimeout(id)
  }, [status])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setStatus('copied')
    } catch {
      setStatus('error')
    }
  }

  const copied = status === 'copied'
  const Icon = copied ? Check : Copy

  return (
    <button
      type="button"
      className={[styles.button, copied && styles.done].filter(Boolean).join(' ')}
      onClick={copy}
    >
      <Icon size={17} aria-hidden="true" />
      <span aria-live="polite">
        {copied ? 'Correo copiado' : status === 'error' ? 'Selecciónalo y cópialo' : 'Copiar correo'}
      </span>
    </button>
  )
}
