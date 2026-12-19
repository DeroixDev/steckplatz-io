"use client"

import { useState } from "react"
import { ChevronRight } from "lucide-react"

import { cn } from "@/lib/utils/cn"

import type { GuideSection } from "@/data/guide"

import { SideNavList } from "./SideNav"

type SideNavMobileProps = { section: GuideSection; path: string; title: string }

/** Klappleiste unter dem Menü, ersetzt auf schmalen Bildschirmen die Seitenleiste */
const SideNavMobile = ({ section, path, title }: SideNavMobileProps) => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="sticky top-19 z-sticky w-full bg-background-highlight lg:hidden">
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full cursor-pointer items-center justify-center gap-1 border-b px-8 py-4 font-medium text-primary"
      >
        <span className="truncate">{title}</span>
        <ChevronRight
          className={cn(
            "size-6 shrink-0 text-body-medium transition-transform motion-reduce:transition-none",
            isOpen && "rotate-90"
          )}
        />
      </button>
      {isOpen && (
        <nav
          aria-label={`Artikel in ${section.title}`}
          className="max-h-[calc(100dvh-140px)] overflow-y-auto border-b bg-background py-2"
        >
          <SideNavList section={section} path={path} />
        </nav>
      )}
    </div>
  )
}

export default SideNavMobile
