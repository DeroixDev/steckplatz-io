import { getTranslations } from "next-intl/server"

import { BrandMark } from "@/components/Brand"

import { SITE_TITLE } from "@/lib/constants"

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
        className="sticky top-0 z-sticky flex h-19 w-full max-w-screen-2xl items-center justify-between border-b bg-background p-4 lg:items-stretch lg:justify-normal xl:px-8"
        aria-label={t("nav-primary")}
      >
        <BaseLink
          href="/"
          aria-label={t("home")}
          className="inline-flex items-center gap-2 no-underline"
          activeClassName=""
        >
          <BrandMark />
          <span className="text-lg font-black tracking-tight text-body lg:max-xl:hidden">
            {SITE_TITLE}
          </span>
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
