"use client"

import * as React from "react"

import { ErrorBoundary } from "@/components/ui/error-boundary"
import { PersistentPanel } from "@/components/ui/persistent-panel"
import { Sheet } from "@/components/ui/sheet"
import { Skeleton } from "@/components/ui/skeleton"

import { SECTION_LABELS, SITE_TITLE } from "@/lib/constants"

import { useTranslations } from "@/i18n/t"

// Lazy-load the menu content to avoid including it in initial RSC payload
// This saves ~82KB by not SSR'ing navigation data that's hidden behind a click
const lazyImport = () => import("./MobileMenuContent")
const MobileMenuContent = React.lazy(lazyImport)

function MobileMenuContentSkeleton() {
  return (
    <div className="flex flex-1 flex-col">
      {/* Header: site title and Close */}
      <div className="flex h-19 shrink-0 items-center justify-between border-b border-body-light px-6">
        <Skeleton className="h-5 w-32" />
        <Skeleton className="h-5 w-12" />
      </div>

      {/* Sections: icon, label and description, chevron */}
      <div className="flex-1">
        {Array.from({ length: SECTION_LABELS.length }).map((_, i) => (
          <div
            key={i}
            className="flex items-center gap-4 border-b border-body-light px-6 py-4"
          >
            <Skeleton className="size-6 shrink-0" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-5 w-28" />
              <Skeleton className="h-3.5 w-full" />
              <Skeleton className="h-3.5 w-2/3" />
            </div>
            <Skeleton className="size-5 shrink-0" />
          </div>
        ))}
      </div>

      {/* Footer (3-column grid) */}
      <div className="grid h-[108px] shrink-0 grid-cols-3 border-t border-body-light px-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="flex flex-col items-center justify-center gap-2"
          >
            <Skeleton className="h-8 w-8 rounded-full" />
            <Skeleton className="h-3 w-16" />
          </div>
        ))}
      </div>
    </div>
  )
}

type MobileMenuPanelProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  triggerRef: React.RefObject<HTMLButtonElement | null>
}

/**
 * Das Menü selbst. Wird erst beim ersten Öffnen geladen, damit Radix Dialog
 * und die Menüdaten nicht auf jeder Seite im ersten Laden stecken.
 */
const MobileMenuPanel = ({
  open,
  onOpenChange,
  triggerRef,
}: MobileMenuPanelProps) => {
  const t = useTranslations("common")
  const handleOpenChange = onOpenChange

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <PersistentPanel
        open={open}
        side="left"
        className="flex flex-col"
        onOpenChange={onOpenChange}
        triggerRef={triggerRef}
        aria-label={SITE_TITLE}
        data-testid="mobile-menu-dialog"
      >
        <ErrorBoundary
          fallback={() => (
            <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
              <p className="text-body-medium">{t("loading-error-refresh")}</p>
              <div className="flex gap-3">
                <button
                  className="rounded-md bg-primary px-4 py-2 text-sm text-white hover:bg-primary-hover"
                  onClick={() => window.location.reload()}
                >
                  {t("refresh")}
                </button>
                <button
                  className="rounded-md border border-body-light px-4 py-2 text-sm text-body hover:bg-background-highlight"
                  onClick={() => handleOpenChange(false)}
                >
                  {t("close")}
                </button>
              </div>
            </div>
          )}
        >
          <React.Suspense fallback={<MobileMenuContentSkeleton />}>
            <MobileMenuContent />
          </React.Suspense>
        </ErrorBoundary>
      </PersistentPanel>
    </Sheet>
  )
}

export default MobileMenuPanel
