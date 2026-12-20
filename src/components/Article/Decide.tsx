"use client"

import { useState } from "react"

import { LinkWithArrow } from "@/components/ui/Link"

import Panel, { pill } from "./Panel"

type DecideProps = {
  question: string
  /** [Antwort, Ergebnis, Erklärung, Adresse, Linktext] */
  options: [
    label: string,
    title: string,
    text: string,
    href?: string,
    link?: string,
  ][]
}

/** Eine Frage, eine Antwort: kleine Entscheidungshilfe mitten im Artikel */
const Decide = ({ question, options }: DecideProps) => {
  const [picked, setPicked] = useState<number | null>(null)
  const result = picked === null ? null : options[picked]
  return (
    <Panel title={question} className="bg-tint-primary">
      <div
        role="group"
        aria-label={question}
        className="flex flex-col items-start gap-2 sm:flex-row sm:flex-wrap"
      >
        {options.map(([label], i) => (
          <button
            key={label}
            type="button"
            aria-pressed={picked === i}
            onClick={() => setPicked(i)}
            className={`${pill(picked === i)} py-2 text-start`}
          >
            {label}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {result && (
          <div className="mt-5 border-t pt-5">
            <p className="m-0 text-lg leading-snug font-bold">{result[1]}</p>
            <p className="m-0 mt-2">{result[2]}</p>
            {result[3] && (
              <LinkWithArrow href={result[3]} className="mt-3 inline-block">
                {result[4] ?? "Weiterlesen"}
              </LinkWithArrow>
            )}
          </div>
        )}
      </div>
    </Panel>
  )
}

export default Decide
