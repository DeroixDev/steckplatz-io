"use client"

import { useRef, useState } from "react"
import { useTranslations } from "next-intl"

import { ChevronNext } from "@/components/Chevron"
import { Button } from "@/components/ui/buttons/Button"
import { BaseLink } from "@/components/ui/Link"

import { cn } from "@/lib/utils/cn"
import { isHrefActive } from "@/lib/utils/url"

import { SECTION_LABELS } from "@/lib/constants"

import { FeaturedCard, GroupHeading, HubCard } from "../Menu/MenuPanel"
import type { NavSectionKey } from "../types"
import { NAV_SECTION_ICONS, useNavigation } from "../useNavigation"

import MenuHeader from "./MenuHeader"

import { usePathname } from "@/i18n/navigation"
import { getNavSectionForPath } from "@/lib/nav"

const rowClasses =
  "flex h-auto w-full items-center justify-start gap-4 rounded-none px-6 py-4 text-start whitespace-normal text-body no-underline hover:bg-background-highlight"

type View = {
  key: NavSectionKey | null
  /** Section the user just came back from, to return focus to its row */
  from: NavSectionKey | null
  /** Side the level slides in from: 1 the end, -1 the start, 0 none (first render) */
  direction: number
  path: string
}

/**
 * Mobile navigation as a two-level drill-down: sections, then one section with
 * every link visible. Any page is two taps from the menu.
 */
const DrillDownNav = ({ className }: { className?: string }) => {
  const t = useTranslations("common")
  const pathname = usePathname() || ""
  const { linkSections } = useNavigation()
  const currentSection = getNavSectionForPath(pathname)
  const scrollRef = useRef<HTMLElement>(null)
  const [view, setView] = useState<View>({
    key: null,
    from: null,
    direction: 0,
    path: pathname,
  })
  // A navigation resets the menu to its first level, so Back/Forward doesn't restore a section
  if (view.path !== pathname)
    setView({ key: null, from: null, direction: 0, path: pathname })
  const activeKey = view.key

  const go = (key: NavSectionKey | null) => {
    setView({
      key,
      from: key ? null : activeKey,
      direction: key ? 1 : -1,
      path: pathname,
    })
    scrollRef.current?.scrollTo({ top: 0 })
  }

  const section = activeKey ? linkSections[activeKey] : null

  return (
    <>
      {activeKey && section ? (
        <MenuHeader title={section.label} onBack={() => go(null)} />
      ) : (
        <MenuHeader />
      )}
      <nav
        ref={scrollRef}
        aria-label={t("nav-primary")}
        className={cn("relative overflow-x-hidden", className)}
      >
        {/* CSS-only slide-in: an exit animation would keep both levels mounted
            and restyle the page, which made the tap slow */}
        <div
          key={activeKey ?? "root"}
          className={cn(
            view.direction > 0 &&
              "motion-safe:ltr:animate-nav-drill-in-from-right motion-safe:rtl:animate-nav-drill-in-from-left",
            view.direction < 0 &&
              "motion-safe:ltr:animate-nav-drill-in-from-left motion-safe:rtl:animate-nav-drill-in-from-right"
          )}
        >
          {activeKey && section ? (
            <div className="space-y-8 px-6 py-6">
              <div className="grid gap-3">
                <HubCard sectionKey={activeKey} hub={section.hub} />
                {section.featured && (
                  <FeaturedCard featured={section.featured} />
                )}
              </div>

              {section.groups.map((group, index) => {
                const headingId = `mobile-nav-${group.id.replace("/", "-")}`
                return (
                  <div key={group.id}>
                    <GroupHeading
                      group={group}
                      headingId={headingId}
                      index={index}
                    />
                    <ul
                      aria-labelledby={headingId}
                      className="m-0 mt-2 list-none border-s border-border"
                    >
                      {group.items.map(({ label, href }) => {
                        const isActive = isHrefActive(href, pathname, false)
                        return (
                          <li key={href} className="mb-0">
                            <BaseLink
                              href={href}
                              isPartiallyActive={false}
                              activeClassName=""
                              aria-current={isActive ? "page" : undefined}
                              className={cn(
                                "flex min-h-11 items-center border-s-2 border-transparent py-2 ps-3 text-body no-underline hover:border-copper-500",
                                isActive &&
                                  "border-primary font-bold text-primary"
                              )}
                            >
                              {label}
                            </BaseLink>
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                )
              })}
            </div>
          ) : (
            <ul className="m-0 list-none pt-4">
              {SECTION_LABELS.map((key) => {
                const { label, hub } = linkSections[key]
                const Icon = NAV_SECTION_ICONS[key]
                const isCurrent = currentSection === key
                const content = (
                  <>
                    {/* Nummerierter Steckplatz statt Symbol */}
                    <span
                      aria-hidden
                      className={cn(
                        "grid size-10 shrink-0 place-items-center rounded-lg border font-mono text-sm font-bold",
                        isCurrent
                          ? "border-transparent bg-primary text-white"
                          : "border-copper-500/40 bg-copper-500/10 text-copper-700 dark:text-copper-300"
                      )}
                    >
                      <Icon className="size-5" />
                    </span>
                    <span className="flex-1">
                      <span
                        className={cn(
                          "block text-lg leading-snug font-bold",
                          isCurrent && "text-primary"
                        )}
                      >
                        {label}
                      </span>
                      <span className="block text-sm leading-snug font-normal text-body-medium">
                        {hub.description}
                      </span>
                    </span>
                    <ChevronNext
                      className="size-5 shrink-0 text-body-medium"
                      aria-hidden
                    />
                  </>
                )

                return (
                  <li
                    key={key}
                    className="mx-4 mb-2 overflow-hidden rounded-xl border"
                  >
                    <Button
                      variant="ghost"
                      className={rowClasses}
                      onClick={() => go(key)}
                      autoFocus={view.from === key}
                      data-testid={`mobile-menu-section-${key}`}
                    >
                      {content}
                    </Button>
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      </nav>
    </>
  )
}

export default DrillDownNav
