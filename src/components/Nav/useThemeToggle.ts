import { Moon, Sun } from "lucide-react"
import { useTranslations } from "next-intl"
import { useTheme } from "next-themes"

import useColorModeValue from "@/hooks/useColorModeValue"

export const useThemeToggle = () => {
  const t = useTranslations("common")
  const { setTheme, resolvedTheme } = useTheme()

  return {
    toggleColorMode: () =>
      setTheme(resolvedTheme === "dark" ? "light" : "dark"),
    ThemeIcon: useColorModeValue(Moon, Sun),
    themeIconAriaLabel: useColorModeValue(
      t("dark-mode-aria-label"),
      t("light-mode-aria-label")
    ),
  }
}
