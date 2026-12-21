"use client"

import { useEffect } from "react"

import { asset } from "@/lib/utils/asset"

/**
 * Meldet public/sw.js an, damit Bauanleitung, Fehlercodes und Fehlerfinder
 * auch ohne Netz laden. Nur im fertigen Build, in der Entwicklung würde der
 * Cache neue Stände verdecken. Erst wenn die Seite fertig geladen ist.
 */
const ServiceWorker = () => {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return
    if (!("serviceWorker" in navigator)) return
    const anmelden = () => {
      try {
        navigator.serviceWorker
          .register(asset("/sw.js"), { scope: asset("/") })
          .catch(() => {})
      } catch {
        // Manche Browser verbieten Service Worker, etwa im privaten Modus
      }
    }
    if (document.readyState === "complete") anmelden()
    else {
      window.addEventListener("load", anmelden, { once: true })
      return () => window.removeEventListener("load", anmelden)
    }
  }, [])
  return null
}

export default ServiceWorker
