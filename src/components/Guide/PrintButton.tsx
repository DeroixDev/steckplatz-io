"use client"

import { useEffect, useState } from "react"
import { Printer } from "lucide-react"

import { Button } from "@/components/ui/buttons/Button"

/** Holt die Standbilder der Druckfassung und wartet, bis sie da sind */
const ladeBilder = () => {
  const bilder = [
    ...document.querySelectorAll<HTMLImageElement>("#druckansicht img"),
  ]
  return Promise.all(
    bilder.map((bild) => {
      bild.loading = "eager"
      if (bild.complete) return Promise.resolve()
      return new Promise<void>((fertig) => {
        bild.addEventListener("load", () => fertig(), { once: true })
        bild.addEventListener("error", () => fertig(), { once: true })
      })
    })
  )
}

/**
 * Druckt die Bauanleitung auf wenigen Seiten. Auch Strg+P lädt die Bilder
 * an, der Knopf wartet zusätzlich, bis alle da sind.
 */
const PrintButton = () => {
  const [laedt, setLaedt] = useState(false)

  useEffect(() => {
    const vorDruck = () => void ladeBilder()
    window.addEventListener("beforeprint", vorDruck)
    return () => window.removeEventListener("beforeprint", vorDruck)
  }, [])

  return (
    <Button
      variant="outline"
      disabled={laedt}
      onClick={async () => {
        setLaedt(true)
        // Höchstens zehn Sekunden warten, bei schlechtem Netz lieber ohne Bild
        await Promise.race([
          ladeBilder(),
          new Promise((weiter) => setTimeout(weiter, 10000)),
        ])
        setLaedt(false)
        window.print()
      }}
    >
      <Printer aria-hidden />
      {laedt ? "Bilder werden geladen" : "Drucken"}
    </Button>
  )
}

export default PrintButton
