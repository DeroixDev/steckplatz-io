"use client"

import { useEffect, useRef } from "react"
import { CircleCheck } from "lucide-react"

import { cn } from "@/lib/utils/cn"

import { useReadState } from "@/hooks/useReadState"

/**
 * Unsichtbare Marke am Artikelende. Sobald sie im Bild war oder schon darüber
 * liegt, gilt der Artikel als gelesen. Geprüft wird beim Scrollen, damit auch
 * ein Sprung ans Seitenende zählt.
 */
export const ReadMarker = ({ href }: { href: string }) => {
  const ref = useRef<HTMLDivElement>(null)
  const { isRead, markRead } = useReadState()
  const done = isRead(href)

  useEffect(() => {
    const node = ref.current
    if (!node || done) return
    let frame = 0
    const check = () => {
      frame = 0
      if (node.getBoundingClientRect().top < window.innerHeight) markRead(href)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check)
    }
    check()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [href, done, markRead])

  return <div ref={ref} aria-hidden className="h-px" data-flow="skip" />
}

/** Haken hinter einer Artikelzeile, nur wenn gelesen */
export const ReadCheck = ({
  href,
  className,
}: {
  href: string
  className?: string
}) => {
  const { isRead } = useReadState()
  if (!isRead(href)) return null
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 text-sm font-bold text-success",
        className
      )}
    >
      <CircleCheck className="size-4" aria-hidden />
      Gelesen
    </span>
  )
}

/** „3 von 5 gelesen“, erscheint erst ab dem ersten gelesenen Artikel */
export const ReadCount = ({
  hrefs,
  className,
}: {
  hrefs: string[]
  className?: string
}) => {
  const { countRead } = useReadState()
  const count = countRead(hrefs)
  if (!count) return null
  const all = count === hrefs.length
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 text-sm font-bold",
        all ? "text-success" : "text-body-medium",
        className
      )}
    >
      <CircleCheck className="size-4" aria-hidden />
      {count} von {hrefs.length} gelesen
    </span>
  )
}
