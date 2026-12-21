"use client"

import { type CSSProperties, forwardRef } from "react"

import { cn } from "@/lib/utils/cn"

import { HAMBURGER_BUTTON_ID } from "@/lib/constants"

import { Button, type ButtonProps } from "../../ui/buttons/Button"

import { useTranslations } from "@/i18n/t"

const hamburgerSvg =
  "M 2 13 l 10 0 l 0 0 l 10 0 M 4 19 l 8 0 M 12 19 l 8 0 M 2 25 l 10 0 l 0 0 l 10 0"
const glyphSvg =
  "M 2 19 l 10 -14 l 0 0 l 10 14 M 2 19 l 10 7 M 12 26 l 10 -7 M 2 22 l 10 15 l 0 0 l 10 -15"

type HamburgerProps = ButtonProps & {
  isMenuOpen: boolean
}

const HamburgerButton = forwardRef<HTMLButtonElement, HamburgerProps>(
  ({ isMenuOpen, className, ...props }, ref) => {
    const t = useTranslations("common")

    return (
      <Button
        ref={ref}
        id={HAMBURGER_BUTTON_ID}
        data-testid="mobile-menu-hamburger"
        aria-label={t("aria-toggle-menu-button")}
        className={cn("px-2 py-0 text-body", className)}
        variant="ghost"
        {...props}
      >
        <svg
          viewBox="0 0 24 40"
          className="relative !h-10 !w-6 stroke-body stroke-2 hover:stroke-primary-hover hover:text-primary-hover [&>path]:fill-none hover:[&>path]:stroke-primary-hover"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Übergang per CSS über `d`. Browser ohne das springen einfach um */}
          <path
            d={isMenuOpen ? glyphSvg : hamburgerSvg}
            style={
              {
                d: `path("${isMenuOpen ? glyphSvg : hamburgerSvg}")`,
              } as CSSProperties
            }
            className="transition-[d] duration-250 motion-reduce:transition-none"
          />
        </svg>
      </Button>
    )
  }
)

HamburgerButton.displayName = "HamburgerButton"

export default HamburgerButton
