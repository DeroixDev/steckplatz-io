import {
  BookOpen,
  Hammer,
  Library,
  type LucideIcon,
  Newspaper,
  ShoppingCart,
  Stethoscope,
} from "lucide-react"

import type { NavSectionKey } from "./types"

import { NAVIGATION } from "@/lib/nav"

export const NAV_SECTION_ICONS: Record<NavSectionKey, LucideIcon> = {
  grundlagen: BookOpen,
  kaufen: ShoppingCart,
  bauen: Hammer,
  fehler: Stethoscope,
  news: Newspaper,
  nachschlagen: Library,
}

export const useNavigation = () => ({ linkSections: NAVIGATION })
