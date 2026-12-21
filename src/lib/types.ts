import type { ReactElement, ReactNode } from "react"

import type { SceneName } from "@/components/Illustration"
import type { ButtonLinkProps } from "@/components/ui/buttons/Button"

import type { Level } from "@/data/guide"

export type ChildOnlyProp = { children?: ReactNode }
export type ClassNameProp = { className?: string }

export type ToCItem = { title: string; url: string; items?: ToCItem[] }
export type TocNodeType = {
  title?: string
  url?: string
  items?: TocNodeType[]
}

export type Layout = "static" | "docs" | "news"

export type Frontmatter = {
  title: string
  description: string
  template?: Layout
  sidebarDepth?: number
  /** Gerüst ohne fertigen Text: zeigt den Hinweis "in Arbeit" */
  incomplete?: boolean
  level?: Level
  /** ISO-Datum der ersten fertigen Fassung, bei News der Erscheinungstag */
  published?: string
  /** ISO-Datum der letzten inhaltlichen Änderung */
  updated?: string
  /** Ab dem Tag danach weist die Seite darauf hin, dass Preise und Modelle veraltet sein können */
  pruefen_bis?: string
  // News
  tags?: string[]
  scene?: SceneName
  /** Automatisch erstellte Meldungen tragen diese Markierung sichtbar */
  auto?: boolean
  sources?: { title: string; url: string }[]
  /** Adressen passender Artikel, erscheinen als Karten am Ende */
  related?: string[]
}

export type HeroButton = Omit<ButtonLinkProps, "children" | "content"> & {
  content: ReactNode
}

export type CommonHeroProps = {
  scene?: SceneName
  title: ReactNode
  description?: ReactNode
  buttons?: (HeroButton | ReactElement | false | undefined)[]
  className?: string
}

export type NewsItem = {
  href: string
  title: string
  description: string
  published: string
  tags: string[]
  scene: SceneName
  auto: boolean
  timeToRead: number
}

export type FooterLink = { href: string; text: string }
export type FooterLinkSection = { title: string; links: FooterLink[] }

// Quiz
export type AnswerChoice = { answerId: string; isCorrect: boolean }
export type QuizStatus = "neutral" | "success" | "error"
export type QuizAnswer = { id: string; label: string; explanation: string }
export type Question = {
  id: string
  /** Artikel, der die Antwort erklärt */
  href: string
  prompt: string
  answers: QuizAnswer[]
  correctAnswerId: string
}
export type Quiz = {
  id: string
  title: string
  level: Level
  questions: Question[]
}
export type CompletedQuizzes = Record<string, [boolean, number]>
export type UserStats = {
  score: number
  average: number[]
  completed: CompletedQuizzes
}

export type ToCNodeEntry = { url?: string; title?: string }
export type IRemarkTocOptions = {
  maxDepth?: 1 | 2 | 3 | 4 | 5 | 6
  callback: (toc: TocNodeType) => void
}
