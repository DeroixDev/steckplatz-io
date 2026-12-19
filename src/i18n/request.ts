import { getRequestConfig } from "next-intl/server"

import { LOCALE } from "@/lib/constants"

import common from "@/intl/de/common.json"

/**
 * Einsprachig, deshalb ohne Sprach-Routing. Für eine zweite Sprache: Ordner
 * unter src/intl anlegen und hier nach Locale laden.
 */
export default getRequestConfig(async () => ({
  locale: LOCALE,
  messages: { common },
  timeZone: "Europe/Berlin",
}))
