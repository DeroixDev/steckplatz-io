import { LOCALE } from "@/lib/constants"

export const numberFormat = (options?: Intl.NumberFormatOptions) =>
  new Intl.NumberFormat(LOCALE, options)

export const formatEuro = (value: number) =>
  numberFormat({
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(value)

export const numberToPercent = (
  value: number,
  options?: Intl.NumberFormatOptions
) =>
  numberFormat({
    style: "percent",
    maximumFractionDigits: 0,
    ...options,
  }).format(value)
