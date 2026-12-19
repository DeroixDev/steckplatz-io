import { cn } from "@/lib/utils/cn"

import {
  MARK_BODY,
  MARK_CONTACTS,
  MARK_S,
  WORDMARK_PLATZ,
  WORDMARK_STECK,
  WORDMARK_WIDTH,
} from "./paths"

type BrandProps = { className?: string }

/** Zeichen: ein Steckmodul mit S, Kupferkontakten und Kerbe. Auch das Favicon. */
export const BrandMark = ({ className }: BrandProps) => (
  <svg
    viewBox="0 0 64 64"
    aria-hidden="true"
    focusable="false"
    className={cn("size-9 shrink-0", className)}
  >
    <path d={MARK_BODY} className="fill-brand-600" />
    <path d={MARK_CONTACTS} className="fill-copper-500" />
    <path d={MARK_S} className="fill-white" />
  </svg>
)

/**
 * Wortmarke in eigenen Buchstaben. Die Höhe gibt die Klasse vor. Rein
 * gezeichnet, der Name muss daneben als Text oder `aria-label` stehen.
 */
export const Wordmark = ({ className }: BrandProps) => (
  <svg
    viewBox={`0 0 ${WORDMARK_WIDTH} 100`}
    aria-hidden="true"
    focusable="false"
    className={cn("h-5 w-auto shrink-0 text-body", className)}
  >
    <path d={WORDMARK_STECK} fill="currentColor" />
    <path d={WORDMARK_PLATZ} className="fill-primary" />
  </svg>
)
