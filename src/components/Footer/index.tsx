import { BrandMark, Wordmark } from "@/components/Brand"
import Github from "@/components/icons/github.svg"
import { BaseLink } from "@/components/ui/Link"
import { List, ListItem } from "@/components/ui/list"

import { cn } from "@/lib/utils/cn"
import { formatDate } from "@/lib/utils/date"

import { REPO_URL, SITE_TITLE } from "@/lib/constants"

import GoToTopButton from "./GoToTopButton"

import { FOOTER_LEGAL, FOOTER_SECTIONS } from "@/lib/nav"

const linkClasses =
  "text-body-medium no-underline hover:text-primary hover:after:text-primary"

const Footer = () => (
  <footer className="border-t *:px-page">
    <div className="flex flex-wrap items-center justify-center gap-8 py-4 md:justify-between">
      <p className="text-sm text-body-medium italic">
        Zuletzt aktualisiert: {formatDate(new Date().toISOString())}
      </p>

      <GoToTopButton label="Nach oben" />
    </div>

    <div className="py-4">
      <BaseLink
        href="/"
        aria-label={SITE_TITLE}
        className="inline-flex items-center gap-4 no-underline"
      >
        <BrandMark className="size-12" />
        <Wordmark className="h-5 sm:h-7" />
      </BaseLink>
    </div>

    <div className="grid auto-cols-auto justify-between gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
      {FOOTER_SECTIONS.map(({ title, links }) => (
        <div key={title}>
          <h3 className="my-5 text-sm">{title}</h3>
          <List className="m-0 mb-4 list-none text-sm">
            {links.map(({ href, text }) => (
              <ListItem key={href} className="mb-4">
                <BaseLink
                  href={href}
                  className={linkClasses}
                  isPartiallyActive={false}
                >
                  {text}
                </BaseLink>
              </ListItem>
            ))}
          </List>
        </div>
      ))}
    </div>

    <div className="flex flex-col items-center justify-center bg-background-highlight py-6 text-sm">
      {REPO_URL && (
        <BaseLink
          href={REPO_URL}
          hideArrow
          className="text-body hover:text-primary"
        >
          <Github aria-hidden="true" className="size-9" />
          <span className="sr-only">GitHub</span>
        </BaseLink>
      )}
      <List className="m-0 flex list-none flex-col flex-wrap justify-center p-5 text-sm font-normal sm:flex-row sm:justify-between md:justify-center">
        {FOOTER_LEGAL.map(({ href, text }) => (
          <ListItem key={href} className="px-2 text-center">
            <BaseLink
              href={href}
              className={cn("w-full sm:w-auto", linkClasses)}
              isPartiallyActive={false}
            >
              {text}
            </BaseLink>
          </ListItem>
        ))}
      </List>
      <p className="max-w-xl px-4 text-center text-xs text-body-medium">
        Der Quellcode basiert auf der Website von ethereum.org (MIT-Lizenz).
        Dieses Projekt steht in keiner Verbindung zu Ethereum.
      </p>
    </div>
  </footer>
)

export default Footer
