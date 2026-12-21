import type { NavSectionKey } from "@/components/Nav/types"

/** Arbeitstitel. Hier ändern, dann ändert er sich überall. */
export const SITE_TITLE = "Steckplatz"
export const SITE_CLAIM = "Der PC-Guide zum Mitbauen"

/** Öffentliche Adresse, im Deployment per NEXT_PUBLIC_SITE_URL setzen */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"

/** Optional: Repo-Adresse blendet "Seite bearbeiten" und den GitHub-Link ein */
export const REPO_URL = process.env.NEXT_PUBLIC_REPO_URL || ""

/** Optional: Adresse für Fehlermeldungen unter jedem Artikel */
export const KONTAKT_MAIL = process.env.NEXT_PUBLIC_KONTAKT_MAIL || ""

export const LOCALE = "de"
export const CONTENT_DIR = "public/content"
export const CONTENT_IMAGES_MAX_WIDTH = 800
export const MAIN_CONTENT_ID = "main-content"
export const COLOR_MODE_STORAGE_KEY = "theme"

// Navigation
export const MAIN_NAV_ID = "main-navigation"
export const HAMBURGER_BUTTON_ID = "mobile-menu-button"
export const SECTION_LABELS: NavSectionKey[] = [
  "grundlagen",
  "kaufen",
  "bauen",
  "fehler",
  "news",
  "nachschlagen",
]

// Quiz
export const PROGRESS_BAR_GAP = "4px"
export const PASSING_QUIZ_SCORE = 65
export const USER_STATS_KEY = "quiz-stats"

// Codeblock
export const LINES_BEFORE_COLLAPSABLE = 8
