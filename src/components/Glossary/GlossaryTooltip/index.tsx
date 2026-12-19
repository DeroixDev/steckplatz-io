import type { ReactNode } from "react"

import Tooltip from "@/components/Tooltip"
import InlineLink from "@/components/ui/Link"

import { getTerm } from "@/data/glossary"

type GlossaryTooltipProps = { children: ReactNode; termKey: string }

/** Unterpunktetes Wort mit Erklärung aus dem Glossar */
const GlossaryTooltip = ({ children, termKey }: GlossaryTooltipProps) => {
  const entry = getTerm(termKey)
  if (!entry) return children

  return (
    <span className="inline-block">
      <Tooltip
        content={
          <div className="flex flex-col items-stretch gap-2 text-start">
            <h6>{entry.term}</h6>
            <span>{entry.definition}</span>
            <InlineLink href={`/glossar/#${entry.id}`}>Im Glossar</InlineLink>
          </div>
        }
      >
        <u className="cursor-help decoration-dotted underline-offset-3 hover:text-primary-hover hover:decoration-primary-hover">
          {children}
        </u>
      </Tooltip>
    </span>
  )
}

export default GlossaryTooltip
