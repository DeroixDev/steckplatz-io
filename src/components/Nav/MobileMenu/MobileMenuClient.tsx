"use client"

import * as React from "react"

import { cn } from "@/lib/utils/cn"

import HamburgerButton from "./HamburgerButton"

import { useCloseOnNavigate } from "@/hooks/useCloseOnNavigate"

const lazyImport = () => import("./MobileMenuPanel")
const MobileMenuPanel = React.lazy(lazyImport)

type MobileMenuClientProps = {
  className?: string
}

/**
 * Knopf für das Handymenü. Das Menü lädt erst, wenn der Finger oder Zeiger den
 * Knopf berührt, und bleibt danach geladen.
 */
const MobileMenuClient = ({ className }: MobileMenuClientProps) => {
  const [open, setOpen] = useCloseOnNavigate()
  const triggerRef = React.useRef<HTMLButtonElement>(null)
  // Nach dem ersten Öffnen bleibt das Menü im Baum
  const [hasBeenOpened, setHasBeenOpened] = React.useState(false)

  const handleOpenChange = (nextOpen: boolean) => {
    if (nextOpen && !hasBeenOpened) setHasBeenOpened(true)
    setOpen(nextOpen)
  }

  return (
    <>
      <HamburgerButton
        ref={triggerRef}
        className={cn("-me-2", className)}
        isMenuOpen={open}
        aria-haspopup="dialog"
        aria-expanded={open}
        onPointerEnter={() => void lazyImport()}
        onFocus={() => void lazyImport()}
        onClick={() => handleOpenChange(!open)}
      />
      {hasBeenOpened && (
        <React.Suspense fallback={null}>
          <MobileMenuPanel
            open={open}
            onOpenChange={handleOpenChange}
            triggerRef={triggerRef}
          />
        </React.Suspense>
      )}
    </>
  )
}

export default MobileMenuClient
