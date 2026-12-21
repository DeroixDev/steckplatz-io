"use client"

import {
  Children,
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react"

import { ChevronNext, ChevronPrev } from "@/components/Chevron"

import { cn } from "@/lib/utils/cn"

import { Button } from "./buttons/Button"

type CarouselProps = {
  children: ReactNode
  /** Name der Reihe für Screenreader */
  label: string
  className?: string
}

/**
 * Waagerechte Reihe mit Einrasten, Pfeilen und Punkten. Wischen und Scrollen
 * erledigt der Browser selbst, das Skript zählt nur mit, welche Folie zu sehen
 * ist. Ersetzt Swiper auf der Startseite.
 */
const Carousel = ({ children, label, className }: CarouselProps) => {
  const track = useRef<HTMLUListElement>(null)
  const slides = Children.toArray(children)
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const node = track.current
    if (!node) return
    let frame = 0
    const update = () => {
      frame = 0
      setCurrent(Math.round(node.scrollLeft / Math.max(node.clientWidth, 1)))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    node.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      node.removeEventListener("scroll", onScroll)
    }
  }, [])

  const go = useCallback(
    (index: number) => {
      const node = track.current
      if (!node) return
      const target = Math.max(0, Math.min(slides.length - 1, index))
      node.scrollTo({ left: target * node.clientWidth, behavior: "smooth" })
    },
    [slides.length]
  )

  return (
    <div className={cn("flex flex-col gap-6", className)}>
      <ul
        ref={track}
        tabIndex={0}
        aria-label={label}
        className="m-0 flex snap-x snap-mandatory [scrollbar-width:none] list-none items-start overflow-x-auto overscroll-x-contain p-0 motion-safe:scroll-smooth [&::-webkit-scrollbar]:hidden"
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") go(current + 1)
          else if (event.key === "ArrowLeft") go(current - 1)
          else return
          event.preventDefault()
        }}
      >
        {slides.map((slide, i) => (
          <li
            key={i}
            className="m-0 w-full shrink-0 snap-start px-px"
            aria-roledescription="Folie"
            aria-label={`${i + 1} von ${slides.length}`}
            inert={i !== current ? true : undefined}
          >
            {slide}
          </li>
        ))}
      </ul>
      <div className="mx-auto flex h-6 w-fit items-center gap-4 rounded-full bg-background-highlight">
        <Button
          variant="ghost"
          className="px-2"
          aria-label="Zurück"
          disabled={current === 0}
          onClick={() => go(current - 1)}
        >
          <ChevronPrev />
        </Button>
        <div className="flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Folie ${i + 1}`}
              aria-current={i === current ? "true" : undefined}
              onClick={() => go(i)}
              className={cn(
                "size-2 rounded-full",
                i === current
                  ? "bg-primary-hover"
                  : "bg-primary-high-contrast opacity-40"
              )}
            />
          ))}
        </div>
        <Button
          variant="ghost"
          className="px-2"
          aria-label="Weiter"
          disabled={current === slides.length - 1}
          onClick={() => go(current + 1)}
        >
          <ChevronNext />
        </Button>
      </div>
    </div>
  )
}

export default Carousel
