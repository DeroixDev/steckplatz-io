"use client"

import { useEffect, useState } from "react"
import { Search as SearchIcon } from "lucide-react"
import dynamic from "next/dynamic"

import { Button } from "@/components/ui/buttons/Button"
import KBD from "@/components/ui/kbd"

import { cn } from "@/lib/utils/cn"

const SearchDialog = dynamic(() => import("./SearchDialog"))

const isTyping = (target: EventTarget | null) =>
  target instanceof HTMLElement &&
  (target.isContentEditable ||
    ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))

const Search = () => {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const chord =
        event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)
      const slash = event.key === "/" && !isTyping(event.target)
      if (!chord && !slash) return
      event.preventDefault()
      setOpen(true)
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [])

  const compactOnly = "group-data-[density=compact]/navbar:inline-flex!"

  return (
    <>
      <Button
        variant="ghost"
        isSecondary
        aria-label="Suche öffnen"
        onClick={() => setOpen(true)}
        className={cn(
          "px-2 xl:hidden [&>svg]:transition-transform [&>svg]:duration-500 [&>svg]:hover:rotate-12",
          compactOnly
        )}
      >
        <SearchIcon />
      </Button>
      <Button
        variant="ghost"
        onClick={() => setOpen(true)}
        className="me-3 min-w-44 justify-start rounded-full bg-background-highlight px-4 text-body-medium group-data-[density=compact]/navbar:hidden! hover:bg-background-medium hover:text-body max-xl:hidden [&>svg]:size-4"
      >
        <SearchIcon />
        Suche
        <KBD className="ms-auto">/</KBD>
      </Button>
      {open && <SearchDialog open={open} onOpenChange={setOpen} />}
    </>
  )
}

export default Search
