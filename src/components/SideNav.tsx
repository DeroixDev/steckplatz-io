"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

import { BaseLink } from "@/components/ui/Link"

import { cn } from "@/lib/utils/cn"

import {
  categoryHref,
  type GuideCategory,
  type GuideSection,
} from "@/data/guide"

type CategoryProps = {
  section: GuideSection
  category: GuideCategory
  path: string
}

const Category = ({ section, category, path }: CategoryProps) => {
  const href = categoryHref(section.key, category.slug)
  const isCurrent = path.startsWith(href)
  const [isOpen, setIsOpen] = useState(isCurrent)
  const listId = `seitennavi-${category.slug}`

  return (
    <li className="m-0">
      <div className="flex items-center justify-between gap-2 py-2 ps-8 pe-4 hover:bg-background-highlight">
        <BaseLink
          href={href}
          isPartiallyActive={false}
          className={cn(
            "w-full text-body no-underline hover:text-primary",
            isCurrent && "font-bold"
          )}
        >
          {category.title}
        </BaseLink>
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={listId}
          aria-label={`${category.title} ${isOpen ? "einklappen" : "ausklappen"}`}
          onClick={() => setIsOpen(!isOpen)}
          className="grid size-8 shrink-0 cursor-pointer place-items-center rounded hover:text-primary"
        >
          <ChevronRight
            className={cn(
              "size-5 text-body-medium transition-transform motion-reduce:transition-none",
              isOpen && "rotate-90"
            )}
          />
        </button>
      </div>
      <ul id={listId} hidden={!isOpen} className="m-0 mb-2 list-none text-sm">
        {category.articles.map(({ slug, title }) => {
          const articleHref = `${href}${slug}/`
          return (
            <li key={slug} className="m-0">
              <BaseLink
                href={articleHref}
                isPartiallyActive={false}
                aria-current={path === articleHref ? "page" : undefined}
                activeClassName="border-primary bg-primary-low-contrast font-bold text-primary-high-contrast"
                className="ms-8 block border-s-2 border-border py-1.5 ps-4 pe-4 text-body-medium no-underline hover:border-primary hover:text-primary"
              >
                {title}
              </BaseLink>
            </li>
          )
        })}
      </ul>
    </li>
  )
}

type SideNavProps = { section: GuideSection; path: string }

export const SideNavList = ({ section, path }: SideNavProps) => (
  <>
    <BaseLink
      href={`/${section.key}/`}
      isPartiallyActive={false}
      className="flex items-center gap-1 py-2 ps-7 pe-4 text-sm text-body-medium no-underline hover:text-primary"
    >
      <ChevronLeft className="size-4" />
      {section.title}
    </BaseLink>
    <ul className="m-0 list-none">
      {section.categories.map((category) => (
        <Category
          key={category.slug}
          section={section}
          category={category}
          path={path}
        />
      ))}
    </ul>
  </>
)

const SideNav = (props: SideNavProps) => (
  <nav
    className="sticky top-19 h-[calc(100vh-76px)] w-[calc((100%-1448px)/2+280px)] min-w-72 overflow-y-auto border-e-2 bg-background pt-8 pb-16 max-lg:hidden"
    aria-label={`Artikel in ${props.section.title}`}
  >
    <SideNavList {...props} />
  </nav>
)

export default SideNav
