"use client"

import { useEffect, useState } from "react"
import { Check, Trophy, X } from "lucide-react"
import * as RadioGroup from "@radix-ui/react-radio-group"

import type { Question, Quiz, QuizAnswer } from "@/lib/types"

import { Button } from "@/components/ui/buttons/Button"
import { BaseLink } from "@/components/ui/Link"

import { cn } from "@/lib/utils/cn"
import { numberToPercent } from "@/lib/utils/numbers"

import { getArticle } from "@/data/guide"

import { PASSING_QUIZ_SCORE } from "@/lib/constants"

import { QUESTIONS_PER_ROUND } from "./round"
import { readQuizStats, useQuizStats } from "./useQuizStats"

import { zaehle } from "@/lib/statistik"

const shuffle = <T,>(list: T[]): T[] => {
  const copy = [...list]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

/** Zieht eine Runde, Fragen ohne richtige Antwort zuerst */
const drawRound = (questions: Question[], solved: string[]) => {
  const open = questions.filter(({ id }) => !solved.includes(id))
  const done = questions.filter(({ id }) => solved.includes(id))
  return [...shuffle(open), ...shuffle(done)].slice(0, QUESTIONS_PER_ROUND)
}

type QuizWidgetProps = {
  /** Ein Thema aus `src/data/quizzes.ts`, im Artikel über QuizBlock */
  quiz: Quiz
  /** Freistehend im Artikel oder im Dialog der Quizseite */
  standalone?: boolean
  onDone?: (correct: number, total: number, solved: string[]) => void
}

const QuizWidget = ({ quiz, standalone = true, onDone }: QuizWidgetProps) => {
  const { id } = quiz

  const { save } = useQuizStats()
  // Auf dem Server und beim ersten Zeichnen die ersten Fragen, gezogen wird
  // erst im Browser, sonst weichen Server und Client voneinander ab
  const [round, setRound] = useState<Question[]>(() =>
    quiz.questions.slice(0, QUESTIONS_PER_ROUND)
  )
  const [index, setIndex] = useState(0)
  const [order, setOrder] = useState<QuizAnswer[]>(round[0].answers)
  const [choice, setChoice] = useState("")
  const [isChecked, setIsChecked] = useState(false)
  const [results, setResults] = useState<boolean[]>([])
  // Fragen, bei denen mindestens einmal falsch geantwortet wurde
  const [missed, setMissed] = useState<string[]>([])

  const total = round.length
  const isDone = results.length === total
  const question = round[Math.min(index, total - 1)]
  const isCorrect = choice === question.correctAnswerId
  const correct = results.filter(Boolean).length

  useEffect(
    () => setRound(drawRound(quiz.questions, readQuizStats().solved ?? [])),
    [quiz]
  )
  // Erst im Browser mischen, sonst weichen Server und Client voneinander ab
  useEffect(() => setOrder(shuffle(question.answers)), [question])

  const next = () => {
    const updated = [...results, isCorrect]
    setResults(updated)
    setChoice("")
    setIsChecked(false)
    setIndex(index + 1)
    if (updated.length < total) return
    const points = updated.filter(Boolean).length
    const solved = round.filter((_, i) => updated[i]).map(({ id: key }) => key)
    zaehle("quiz-fertig", `${id}:${points}/${total}`)
    if (onDone) onDone(points, total, solved)
    else save(id, points, total, solved)
  }

  const check = () => {
    setIsChecked(true)
    if (!isCorrect && !missed.includes(question.id))
      setMissed([...missed, question.id])
  }

  // Zu jeder falsch beantworteten Frage der Artikel, der sie erklärt
  const toRead = round
    .filter(({ id: key }) => missed.includes(key))
    .map(({ id: key, prompt, href }) => ({
      key,
      prompt,
      href,
      title: getArticle(href)?.title ?? href,
    }))

  const restart = () => {
    // Neue Runde mit neuen Fragen, der Stand ist gerade gespeichert
    setRound(drawRound(quiz.questions, readQuizStats().solved ?? []))
    setIndex(0)
    setResults([])
    setMissed([])
    setChoice("")
    setIsChecked(false)
  }

  const Icon = !isChecked ? Trophy : isCorrect ? Check : X

  const widget = (
    <div
      className={cn(
        "relative mx-auto w-full max-w-xl rounded-base px-4 pt-12 pb-8 transition-colors",
        standalone && "mt-8 bg-background-highlight",
        isChecked &&
          (isCorrect
            ? "bg-success-light! dark:bg-success-dark!"
            : "bg-error-light! dark:bg-error-dark!")
      )}
    >
      <span
        className={cn(
          "absolute start-1/2 top-0 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-white",
          !isChecked
            ? "bg-primary-action"
            : isCorrect
              ? "bg-success"
              : "bg-error"
        )}
      >
        <Icon className="size-6" aria-hidden />
      </span>

      {isDone ? (
        <div className="flex flex-col items-center gap-6 text-center">
          <h3 className="text-3xl">
            {(correct / total) * 100 > PASSING_QUIZ_SCORE
              ? "Stark!"
              : "Da geht noch was"}
          </h3>
          <p className="text-lg">
            {correct} von {total} richtig ({numberToPercent(correct / total)})
          </p>
          {toRead.length > 0 && (
            <div className="w-full text-start">
              <h4 className="mb-2 text-lg">Zum Nachlesen</h4>
              <ul className="m-0 list-none space-y-3 p-0">
                {toRead.map(({ key, prompt, href, title }) => (
                  <li key={key} className="m-0">
                    <span className="block text-sm text-body-medium">
                      {prompt}
                    </span>
                    <BaseLink href={href} className="font-bold">
                      {title}
                    </BaseLink>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <Button variant="outline" onClick={restart}>
            Neue Runde
          </Button>
        </div>
      ) : (
        <div className="space-y-6">
          <p role="status" className="text-center font-bold text-primary">
            {isChecked ? (
              <span
                className={
                  isCorrect ? "text-success" : "text-error dark:text-red-300"
                }
              >
                {isCorrect ? "Richtig" : "Leider falsch"}
              </span>
            ) : (
              quiz.title
            )}
          </p>

          <div className="flex justify-center gap-1" aria-hidden>
            {round.map(({ id: key }, i) => (
              <span
                key={key}
                className={cn(
                  "h-1 w-8",
                  i < results.length
                    ? results[i]
                      ? "bg-success"
                      : "bg-error"
                    : i === index
                      ? "bg-body-medium"
                      : "bg-disabled"
                )}
              />
            ))}
          </div>

          <fieldset>
            <legend className="mb-6 w-full text-center text-2xl font-bold">
              <span className="sr-only">
                Frage {index + 1} von {total}:{" "}
              </span>
              {question.prompt}
            </legend>
            <RadioGroup.Root
              value={choice}
              onValueChange={setChoice}
              disabled={isChecked}
              className="space-y-3 md:px-8"
            >
              {order
                .filter(({ id: key }) => !isChecked || key === choice)
                .map(({ id: key, label }, i) => (
                  <RadioGroup.Item
                    key={key}
                    value={key}
                    className={cn(
                      "group flex w-full cursor-pointer items-center gap-3 rounded-lg border bg-background p-3 text-start text-body disabled:cursor-default",
                      "not-disabled:hover:border-primary data-[state=checked]:border-transparent data-[state=checked]:text-white",
                      !isChecked
                        ? "data-[state=checked]:bg-primary-action"
                        : isCorrect
                          ? "data-[state=checked]:bg-success"
                          : "data-[state=checked]:bg-error"
                    )}
                  >
                    <span
                      aria-hidden
                      className="grid size-6 shrink-0 place-items-center rounded-full bg-background-medium text-sm font-bold text-body group-data-[state=checked]:bg-white group-data-[state=checked]:text-gray-900"
                    >
                      {isChecked ? (
                        <Icon className="size-4" />
                      ) : (
                        String.fromCharCode(65 + i)
                      )}
                    </span>
                    {label}
                  </RadioGroup.Item>
                ))}
            </RadioGroup.Root>
          </fieldset>

          {isChecked && (
            <p className="md:px-8">
              {
                question.answers.find(({ id: key }) => key === choice)
                  ?.explanation
              }
            </p>
          )}

          <div className="flex flex-wrap justify-center gap-3">
            {!isChecked ? (
              <Button disabled={!choice} onClick={check}>
                Antwort prüfen
              </Button>
            ) : (
              <>
                {!isCorrect && (
                  <Button
                    variant="outline"
                    onClick={() => {
                      setChoice("")
                      setIsChecked(false)
                    }}
                  >
                    Noch mal versuchen
                  </Button>
                )}
                <Button onClick={next}>
                  {index + 1 < total ? "Nächste Frage" : "Ergebnis ansehen"}
                </Button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )

  if (!standalone) return widget
  return (
    <section className="my-16" aria-label="Quiz">
      <h2 id="quiz" className="scroll-mt-28 text-center">
        Teste dein Wissen
      </h2>
      <div className="pt-6">{widget}</div>
    </section>
  )
}

export default QuizWidget
