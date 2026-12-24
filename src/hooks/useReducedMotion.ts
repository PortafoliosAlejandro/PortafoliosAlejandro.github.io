import { useMediaQuery } from './useMediaQuery'

/**
 * Indica si el usuario pidió reducir el movimiento a nivel de sistema.
 * Se usa para desactivar el efecto de escritura y los desplazamientos suaves.
 */
export function useReducedMotion(): boolean {
  return useMediaQuery('(prefers-reduced-motion: reduce)')
}
