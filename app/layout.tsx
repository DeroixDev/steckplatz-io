import type { Viewport } from "next"
import localFont from "next/font/local"

import type { ChildOnlyProp } from "@/lib/types"

import ThemeProvider from "@/components/ThemeProvider"

import { asset } from "@/lib/utils/asset"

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

/**
 * Meldet public/sw.js an, damit Bauanleitung, Fehlercodes und Fehlerfinder
 * ohne Netz laden. Nur im fertigen Build, in der Entwicklung würde der Cache
 * neue Stände verdecken. Als kleines Skript im HTML statt als Komponente,
 * so kostet es kein zusätzliches JavaScript zum Herunterladen.
 */
const SW_ANMELDEN = `(function(){try{if(!("serviceWorker" in navigator))return;var a=function(){navigator.serviceWorker.register(${JSON.stringify(asset("/sw.js"))},{scope:${JSON.stringify(asset("/"))}}).catch(function(){})};if(document.readyState==="complete")a();else addEventListener("load",a,{once:true})}catch(e){}})()`

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#e7efec" },
    { media: "(prefers-color-scheme: dark)", color: "#141b1e" },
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
      {/* Ohne NextIntlClientProvider: Client-Texte kommen aus src/i18n/t.ts */}
      <ThemeProvider>
        <BaseLayout>{children}</BaseLayout>
      </ThemeProvider>
      {process.env.NODE_ENV === "production" && (
        <script dangerouslySetInnerHTML={{ __html: SW_ANMELDEN }} />
      )}
    </body>
  </html>
)

export default RootLayout
