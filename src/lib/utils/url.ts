import { extname, join } from "path"

import { SITE_URL } from "@/lib/constants"

export const isMailto = (href: string): boolean => href.startsWith("mailto:")

export const isExternal = (href: string): boolean =>
  /^https?:\/\//.test(href) || isMailto(href)

export const isFile = (href: string): boolean =>
  extname(href.split(/[?#]/)[0]).length > 0

export const cleanPath = (path: string): string => path.replace(/[?#].*$/, "")

export const isHrefActive = (
  href: string,
  pathname: string,
  isPartiallyActive?: boolean
) =>
  isPartiallyActive ? pathname.startsWith(href) : cleanPath(pathname) === href

export const isHash = (href: string): boolean => href.startsWith("#")

export const getIdFromHash = (href: string): string => href.split("#")[1] ?? ""

export const addSlashes = (href: string): string =>
  isExternal(href) ? href : join("/", href, "/")

export const getFullUrl = (path: string) => {
  // Pfade hängen an die Adresse an, damit ein Unterordner wie /steckplatz-io erhalten bleibt
  const base = SITE_URL.replace(/\/$/, "")
  const url = new URL(path.startsWith("/") ? base + path : path, base + "/")
  if (!url.pathname.endsWith("/") && !isFile(url.pathname)) url.pathname += "/"
  return url.href
}
