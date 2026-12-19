import { type RefObject, useEffect, useRef } from "react"

const jump = (top: number) => window.scrollTo({ top, behavior: "instant" })

/**
 * Vollbild für ein Element, das selbst `fixed inset-0` trägt, solange `open`
 * gilt. Wo der Browser echtes Vollbild erlaubt, kommt das dazu, auf dem iPhone
 * nicht. Sperrt das Scrollen, hält den Fokus und stellt danach beides zurück.
 */
export const useFullView = (
  ref: RefObject<HTMLElement | null>,
  open: boolean,
  onClose: () => void
) => {
  const close = useRef(onClose)
  close.current = onClose

  useEffect(() => {
    const root = ref.current
    if (!open || !root) return
    const page = document.documentElement
    const before = page.style.overflow
    const top = window.scrollY
    const opener = document.activeElement as HTMLElement | null
    page.style.overflow = "hidden"
    if (!root.contains(opener)) root.focus({ preventScroll: true })
    root.requestFullscreen?.().catch(() => {})

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close.current()
      if (e.key !== "Tab") return
      // Mit Tab in der Steuerung bleiben
      const items = [
        ...root.querySelectorAll<HTMLElement>("button,input,a[href]"),
      ].filter((el) => el.getClientRects().length && !el.matches(":disabled"))
      const [first, last] = [items[0], items[items.length - 1]]
      if (document.activeElement !== (e.shiftKey ? first : last)) return
      e.preventDefault()
      ;(e.shiftKey ? last : first)?.focus()
    }
    const onChange = () => {
      if (!document.fullscreenElement) close.current()
    }
    document.addEventListener("keydown", onKey)
    document.addEventListener("fullscreenchange", onChange)
    return () => {
      document.removeEventListener("keydown", onKey)
      document.removeEventListener("fullscreenchange", onChange)
      page.style.overflow = before
      const back = () => {
        jump(top)
        opener?.focus({ preventScroll: true })
      }
      if (document.fullscreenElement) {
        // Erst danach hat die Seite wieder ihre alte Höhe
        document.addEventListener(
          "fullscreenchange",
          () => requestAnimationFrame(back),
          { once: true }
        )
        document.exitFullscreen().catch(() => {})
      }
      requestAnimationFrame(back)
    }
  }, [open, ref])
}
