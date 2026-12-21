"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"

import { zaehleAufruf } from "@/lib/statistik"

/** Meldet jeden Seitenwechsel, auch die ohne Neuladen */
const Statistik = () => {
  const pfad = usePathname()
  useEffect(() => {
    zaehleAufruf(pfad)
  }, [pfad])
  return null
}

export default Statistik
