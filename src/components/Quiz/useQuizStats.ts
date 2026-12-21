import { useCallback, useEffect, useState } from "react"

import type { UserStats } from "@/lib/types"

import { USER_STATS_KEY } from "@/lib/constants"

/** Dazu die Kennungen aller Fragen, die schon einmal richtig beantwortet wurden */
export type QuizStand = UserStats & { solved?: string[] }

const EMPTY: QuizStand = { score: 0, average: [], completed: {}, solved: [] }

/** Liest den Stand direkt, etwa um eine Runde passend zu ziehen */
export const readQuizStats = (): QuizStand => {
  try {
    const saved = localStorage.getItem(USER_STATS_KEY)
    if (saved) return { ...EMPTY, ...JSON.parse(saved) }
  } catch {
    // Speicher gesperrt oder Inhalt kaputt: ohne Verlauf weitermachen
  }
  return EMPTY
}

/** Ergebnisse liegen nur im Browser, nichts davon verlässt das Gerät */
export const useQuizStats = () => {
  const [stats, setStats] = useState<QuizStand>(EMPTY)

  useEffect(() => setStats(readQuizStats()), [])

  /** `solved` sind die Fragen dieser Runde, die richtig beantwortet wurden */
  const save = useCallback(
    (id: string, correct: number, total: number, solved: string[] = []) => {
      setStats((current) => {
        const best = current.completed[id]?.[1] ?? 0
        const all = [...new Set([...(current.solved ?? []), ...solved])]
        const next: QuizStand = {
          // Der Punktestand zählt jede Frage einmal, egal in welcher Runde
          score: all.length,
          average: [...current.average, Math.round((correct / total) * 100)],
          completed: {
            ...current.completed,
            [id]: [Math.max(best, correct) === total, Math.max(best, correct)],
          },
          solved: all,
        }
        try {
          localStorage.setItem(USER_STATS_KEY, JSON.stringify(next))
        } catch {
          // Dann zählt das Ergebnis nur für diesen Besuch
        }
        return next
      })
    },
    []
  )

  return { stats, solved: stats.solved ?? [], save }
}
