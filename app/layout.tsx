import type { Viewport } from "next"
import localFont from "next/font/local"
import { NextIntlClientProvider } from "next-intl"

import type { ChildOnlyProp } from "@/lib/types"

import ThemeProvider from "@/components/ThemeProvider"
import { TooltipProvider } from "@/components/ui/tooltip"

import { LOCALE } from "@/lib/constants"

import "@/styles/global.css"

import { BaseLayout } from "@/layouts/BaseLayout"

// Schriften liegen im Projekt: kein Abruf bei Google, kein Cookie-Banner nötig
const inter = localFont({
  src: "../src/fonts/inter-latin-wght-normal.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
})
const plexMono = localFont({
  src: "../src/fonts/ibm-plex-mono-latin-400-normal.woff2",
  variable: "--font-mono",
  weight: "400",
  display: "swap",
  preload: false,
})

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
}

const RootLayout = ({ children }: ChildOnlyProp) => (
  <html
    lang={LOCALE}
    className={`${inter.variable} ${plexMono.variable}`}
    data-scroll-behavior="smooth"
    suppressHydrationWarning
  >
    <body>
      <NextIntlClientProvider>
        <ThemeProvider>
          <TooltipProvider>
            <BaseLayout>{children}</BaseLayout>
          </TooltipProvider>
        </ThemeProvider>
      </NextIntlClientProvider>
    </body>
  </html>
)

export default RootLayout
