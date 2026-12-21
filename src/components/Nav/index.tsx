import { getTranslations } from "next-intl/server"

import { BrandMark, Wordmark } from "@/components/Brand"

import ClientOnly from "../ClientOnly"
import { BaseLink } from "../ui/Link"

import CrawlableNav from "./CrawlableNav"
import DesktopNav from "./DesktopNav"
import { DesktopNavLoading, MobileNavLoading } from "./loading"
import MobileNav from "./MobileNav"
import ResponsiveNav from "./ResponsiveNav"

const Nav = async () => {
  const t = await getTranslations("common")

  return (
    <>
      <nav
        className="sticky top-0 z-sticky flex h-19 w-full print:hidden max-w-screen-2xl items-center justify-between border-b bg-background p-4 before:absolute before:inset-x-0 before:top-0 before:h-[3px] before:bg-[linear-gradient(90deg,var(--color-brand-600)_0_70%,var(--color-copper-500)_70%)] lg:items-stretch lg:justify-normal xl:px-8"
        aria-label={t("nav-primary")}
      >
        <BaseLink
          href="/"
          aria-label={t("home")}
          // Kein Vorabladen der Startseite: deren Daten ziehen sonst die große
          // Startillustration auf jeder Seite mit
          prefetch={false}
          className="inline-flex shrink-0 items-center gap-2.5 no-underline"
          activeClassName=""
        >
          <BrandMark />
          <Wordmark className="h-4.5 max-[359px]:h-3.5 sm:h-5.5 lg:max-xl:h-4.5" />
        </BaseLink>

        <div className="ms-3 flex w-full min-w-0 justify-end xl:ms-6">
          <ClientOnly
            fallback={
              <>
                <DesktopNavLoading />
                <MobileNavLoading />
              </>
            }
          >
            <ResponsiveNav desktop={<DesktopNav />} mobile={<MobileNav />} />
          </ClientOnly>
        </div>
      </nav>

      <CrawlableNav />
    </>
  )
}

export default Nav
