"use client"

import { ThemeProvider as NextThemesProvider } from "next-themes"
import type { ThemeProviderProps } from "next-themes/dist/types"

import { COLOR_MODE_STORAGE_KEY } from "@/lib/constants"

const ThemeProvider = ({ children }: Pick<ThemeProviderProps, "children">) => {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      disableTransitionOnChange
      storageKey={COLOR_MODE_STORAGE_KEY}
    >
      {children}
    </NextThemesProvider>
  )
}

export default ThemeProvider
