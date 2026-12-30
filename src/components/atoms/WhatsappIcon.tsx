import { siWhatsapp } from 'simple-icons'

type WhatsappIconProps = {
  size?: number
  className?: string
}

/** Icono de WhatsApp en un solo color (hereda `currentColor`), igual que GithubIcon. */
export function WhatsappIcon({ size = 20, className }: WhatsappIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path d={siWhatsapp.path} />
    </svg>
  )
}
