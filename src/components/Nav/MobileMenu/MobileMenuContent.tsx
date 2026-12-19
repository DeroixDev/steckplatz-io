"use client"

import { SheetFooter } from "@/components/ui/sheet"

import DrillDownNav from "./DrillDownNav"
import ThemeToggleFooterButton from "./ThemeToggleFooterButton"

/** Inhalt des mobilen Menüs, wird erst beim ersten Öffnen geladen */
const MobileMenuContent = () => (
  <div className="flex min-h-0 flex-1 flex-col">
    <DrillDownNav className="min-h-0 flex-1 overflow-y-auto" />
    <SheetFooter className="h-24 shrink-0 items-center justify-center border-t border-body-light px-4 py-0 sm:justify-center">
      <ThemeToggleFooterButton />
    </SheetFooter>
  </div>
)

export default MobileMenuContent
