import { useSyncExternalStore } from 'react'

const noop = () => () => {}

/** Año actual. El HTML sale con el año de compilación y se corrige al hidratar. */
export function useYear(): number {
  return useSyncExternalStore(
    noop,
    () => new Date().getFullYear(),
    () => __BUILD_YEAR__,
  )
}
