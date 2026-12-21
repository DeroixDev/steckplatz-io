import { useCallback } from "react"

import { useStored } from "./useStored"

/** Schlüssel im lokalen Speicher, steht so auch in der Datenschutzerklärung */
export const READ_STATE_KEY = "gelesen"

const NONE: string[] = []

/**
 * Welche Artikel bis zum Ende gelesen wurden, als Liste von Adressen. Der Stand
 * liegt nur im lokalen Speicher dieses Browsers. Ist der gesperrt, gilt er nur
 * für diesen Besuch (`useStored` fängt das ab).
 */
export const useReadState = () => {
  const [read, setRead] = useStored<string[]>(READ_STATE_KEY, NONE)

  const markRead = useCallback(
    (href: string) => {
      if (!read.includes(href)) setRead([...read, href])
    },
    [read, setRead]
  )

  const isRead = useCallback((href: string) => read.includes(href), [read])

  const countRead = useCallback(
    (hrefs: string[]) => hrefs.filter((href) => read.includes(href)).length,
    [read]
  )

  return { read, isRead, markRead, countRead, reset: () => setRead(NONE) }
}
