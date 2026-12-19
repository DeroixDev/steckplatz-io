import { useCallback, useSyncExternalStore } from "react"

const listeners = new Map<string, Set<() => void>>()
const cache = new Map<string, { raw: string | null; value: unknown }>()

const read = (key: string) => {
  try {
    return localStorage.getItem(key)
  } catch {
    return cache.get(key)?.raw ?? null
  }
}

/**
 * Zustand, der im Browser gespeichert bleibt und auf der ganzen Seite gleich
 * ist. Ohne Speicherzugriff gilt er nur für diesen Besuch. `initial` muss eine
 * feste Referenz sein.
 */
export const useStored = <T>(key: string, initial: T) => {
  const subscribe = useCallback(
    (listener: () => void) => {
      const set = listeners.get(key) ?? new Set()
      listeners.set(key, set.add(listener))
      window.addEventListener("storage", listener)
      return () => {
        set.delete(listener)
        window.removeEventListener("storage", listener)
      }
    },
    [key]
  )

  const snapshot = () => {
    const raw = read(key)
    const known = cache.get(key)
    if (known && known.raw === raw) return known.value as T
    let value = initial
    try {
      if (raw) value = JSON.parse(raw) as T
    } catch {
      // Kaputter Eintrag: von vorn anfangen
    }
    cache.set(key, { raw, value })
    return value
  }

  const value = useSyncExternalStore(subscribe, snapshot, () => initial)

  const setValue = useCallback(
    (next: T) => {
      const raw = JSON.stringify(next)
      try {
        localStorage.setItem(key, raw)
      } catch {
        // Speicher gesperrt, der Zwischenspeicher genügt für diesen Besuch
      }
      cache.set(key, { raw, value: next })
      listeners.get(key)?.forEach((listener) => listener())
    },
    [key]
  )

  return [value, setValue] as const
}
