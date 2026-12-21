import { ChevronDown } from "lucide-react"

import { BrandMark, Wordmark } from "@/components/Brand"
import Github from "@/components/icons/github.svg"
import { BaseLink } from "@/components/ui/Link"
import { List, ListItem } from "@/components/ui/list"

import { cn } from "@/lib/utils/cn"
import { formatDate } from "@/lib/utils/date"

import { REPO_URL, SITE_CLAIM, SITE_TITLE } from "@/lib/constants"

import GoToTopButton from "./GoToTopButton"

import { FOOTER_LEGAL, FOOTER_SECTIONS } from "@/lib/nav"

const linkClasses =
  "text-white/70 no-underline hover:text-copper-300 hover:after:text-copper-300 focus-visible:text-copper-300"

/** Dunkler Abschluss wie die Rückseite eines Gehäuses, mit Kupferkante oben */
const Footer = () => (
  <footer className="mt-8 border-t-4 print:hidden border-copper-500 bg-brand-900 text-white *:px-page dark:bg-[#071113]">
    <div className="flex flex-wrap items-start justify-between gap-6 pt-10 pb-4">
      <div className="flex flex-col gap-3">
        <BaseLink
          href="/"
          aria-label={SITE_TITLE}
          prefetch={false}
          className="inline-flex items-center gap-4 no-underline"
        >
          <BrandMark className="size-12" />
          <Wordmark className="h-5 text-white sm:h-7 [&>path:last-child]:fill-copper-300" />
        </BaseLink>
        <p className="m-0 text-sm text-white/70">
          {SITE_CLAIM}. Stand {formatDate(new Date().toISOString())}
        </p>
      </div>

      <GoToTopButton label="Nach oben" />
    </div>

    {/* Am Handy klappt jede Gruppe auf, sonst ist die Fußzeile drei Bildschirme lang */}
    <div className="divide-y divide-white/10 border-y border-white/10 sm:hidden">
      {FOOTER_SECTIONS.map(({ title, links }) => (
        <details key={title} className="group">
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-2 text-sm font-bold text-white [&::-webkit-details-marker]:hidden">
            <span className="flex items-center gap-2">
              <span
                aria-hidden
                className="h-3 w-1 rounded-full bg-copper-500"
              />
              {title}
            </span>
            <ChevronDown
              className="size-4 transition-transform group-open:rotate-180"
              aria-hidden
            />
          </summary>
          <List className="m-0 mb-3 list-none text-sm">
            {links.map(({ href, text }) => (
              <ListItem key={href} className="mb-2">
                <BaseLink
                  href={href}
                  className={linkClasses}
                  isPartiallyActive={false}
                  activeClassName="text-copper-300"
                >
                  {text}
                </BaseLink>
              </ListItem>
            ))}
          </List>
        </details>
      ))}
    </div>

    <div className="grid auto-cols-auto justify-between gap-4 pb-6 max-sm:hidden sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
      {FOOTER_SECTIONS.map(({ title, links }) => (
        <div key={title}>
          <h3 className="my-5 flex items-center gap-2 text-sm text-white">
            <span aria-hidden className="h-3 w-1 rounded-full bg-copper-500" />
            {title}
          </h3>
          <List className="m-0 mb-4 list-none text-sm">
            {links.map(({ href, text }) => (
              <ListItem key={href} className="mb-3">
                <BaseLink
                  href={href}
                  className={linkClasses}
                  isPartiallyActive={false}
                  activeClassName="text-copper-300"
                >
                  {text}
                </BaseLink>
              </ListItem>
            ))}
          </List>
        </div>
      ))}
    </div>

    <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-5 text-sm sm:flex-row">
      <List className="m-0 flex list-none flex-col flex-wrap gap-x-6 gap-y-2 text-sm font-normal sm:flex-row">
        {FOOTER_LEGAL.map(({ href, text }) => (
          <ListItem key={href} className="m-0 text-center">
            <BaseLink
              href={href}
              className={cn("w-full sm:w-auto", linkClasses)}
              isPartiallyActive={false}
              activeClassName="text-copper-300"
            >
              {text}
            </BaseLink>
          </ListItem>
        ))}
      </List>
      {REPO_URL && (
        <BaseLink
          href={REPO_URL}
          hideArrow
          className="text-white/70 hover:text-copper-300"
        >
          <Github aria-hidden="true" className="size-7" />
          <span className="sr-only">GitHub</span>
        </BaseLink>
      )}
    </div>
  </footer>
)

export default Footer
