import { useCallback, useEffect, useState } from "react"

import type { UserStats } from "@/lib/types"

import { USER_STATS_KEY } from "@/lib/constants"

const EMPTY: UserStats = { score: 0, average: [], completed: {} }

/** Ergebnisse liegen nur im Browser, nichts davon verlässt das Gerät */
export const useQuizStats = () => {
  const [stats, setStats] = useState<UserStats>(EMPTY)

  useEffect(() => {
    try {
      const saved = localStorage.getItem(USER_STATS_KEY)
      if (saved) setStats(JSON.parse(saved))
    } catch {
      // Speicher gesperrt oder Inhalt kaputt: ohne Verlauf weitermachen
    }
  }, [])

  const save = useCallback((id: string, correct: number, total: number) => {
    setStats((current) => {
      const best = current.completed[id]?.[1] ?? 0
      const next: UserStats = {
        score: current.score + Math.max(0, correct - best),
        average: [...current.average, Math.round((correct / total) * 100)],
        completed: {
          ...current.completed,
          [id]: [Math.max(best, correct) === total, Math.max(best, correct)],
        },
      }
      try {
        localStorage.setItem(USER_STATS_KEY, JSON.stringify(next))
      } catch {
        // Dann zählt das Ergebnis nur für diesen Besuch
      }
      return next
    })
  }, [])

  return { stats, save }
}
