import { useStored } from "./useStored"

const NONE: string[] = []

/** Erledigte Schritte der Bauanleitung, gespeichert nur in diesem Browser */
export const useBuildDone = () => {
  const [done, setDone] = useStored<string[]>("bauanleitung", NONE)
  return {
    done,
    toggle: (id: string) =>
      setDone(
        done.includes(id) ? done.filter((item) => item !== id) : [...done, id]
      ),
    reset: () => setDone(NONE),
  }
}
