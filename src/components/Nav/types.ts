import type { SectionKey } from "@/data/guide"

export type NavSectionKey = SectionKey | "news" | "nachschlagen"

export type NavLink = {
  label: string
  href: string
  description?: string
}

export type NavGroup = {
  id: string
  label: string
  /** Übersichtsseite der Gruppe, macht die Überschrift zum Link */
  href?: string
  items: NavLink[]
}

export type NavFeatured = NavLink & {
  eyebrow: string
  description: string
}

export type NavSectionDetail = {
  label: string
  hub: NavLink & { description: string }
  featured?: NavFeatured
  groups: NavGroup[]
}

export type NavSections = Record<NavSectionKey, NavSectionDetail>
