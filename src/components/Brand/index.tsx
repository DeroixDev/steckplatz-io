import { cn } from "@/lib/utils/cn"

/** Marke: ein Steckplatz mit eingerastetem Modul, gezeichnet in der Iso-Perspektive */
export const BrandMark = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 40 40"
    aria-hidden="true"
    focusable="false"
    strokeLinejoin="round"
    className={cn("size-9 text-primary", className)}
  >
    <path d="M20 17 38 27.4 20 37.8 2 27.4Z" fill="currentColor" />
    <path
      d="M20 17 38 27.4 20 37.8 2 27.4Z"
      className="fill-white/15 dark:fill-black/15"
    />
    <path d="m9 27.6 13-7.5 3.4 2-13 7.5Z" className="fill-background" />
    <path d="M10.6 11.6 22 5v15.8l-11.4 6.6Z" className="fill-copper-500" />
    <path d="m22 5 2.4 1.4v15.8L22 20.8Z" className="fill-copper-700" />
    <path d="M10.6 11.6 22 5l2.4 1.4L13 13Z" className="fill-copper-200" />
    <path
      d="m13 15.2 2.4-1.4v7L13 22.2Zm4 -2.3 2.4-1.4v7L17 19.9Z"
      className="fill-white"
    />
  </svg>
)
