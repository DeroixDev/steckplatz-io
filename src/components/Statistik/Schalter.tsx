"use client"

import { useEffect, useState } from "react"

import { Button } from "@/components/ui/buttons/Button"

import { AUS_SCHLUESSEL, messungAus } from "@/lib/statistik"

/** Reichweitenmessung für diesen Browser ab- und wieder einschalten */
const StatistikSchalter = () => {
  const [aus, setAus] = useState<boolean | null>(null)
  useEffect(() => setAus(messungAus()), [])

  const umschalten = () => {
    try {
      if (aus) window.localStorage.removeItem(AUS_SCHLUESSEL)
      else window.localStorage.setItem(AUS_SCHLUESSEL, "1")
      setAus(!aus)
    } catch {
      setAus(aus)
    }
  }

  if (aus === null) return null
  return (
    <div className="my-6 flex flex-col gap-3 rounded-2xl border p-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="m-0" role="status">
        {aus
          ? "Die Messung ist für diesen Browser abgeschaltet."
          : "Die Messung ist für diesen Browser eingeschaltet."}
      </p>
      <Button variant="outline" onClick={umschalten}>
        {aus ? "Wieder einschalten" : "Für diesen Browser abschalten"}
      </Button>
    </div>
  )
}

export default StatistikSchalter
