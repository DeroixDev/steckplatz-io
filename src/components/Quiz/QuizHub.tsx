"use client"

import { useState } from "react"
import { CircleCheck, Trophy } from "lucide-react"

import { Button } from "@/components/ui/buttons/Button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog-modal"
import { Tag } from "@/components/ui/tag"

import { numberToPercent } from "@/lib/utils/numbers"

import { LEVEL_LABEL, LEVEL_STATUS } from "@/data/guide"
import { getQuiz, QUIZZES } from "@/data/quizzes"

import QuizWidget from "./QuizWidget"
import { useQuizStats } from "./useQuizStats"

const MAX_POINTS = QUIZZES.reduce((sum, quiz) => sum + quiz.questions.length, 0)

const QuizHub = () => {
  const { stats, save } = useQuizStats()
  const [open, setOpen] = useState<string | null>(null)
  const perfect = Object.values(stats.completed).filter(([done]) => done).length

  return (
    <div className="grid gap-space-2x md:grid-cols-3">
      <div className="h-fit space-y-4 rounded-base bg-background-highlight p-6 md:sticky md:top-24">
        <h2>Dein Stand</h2>
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-full bg-primary-action text-white">
            <Trophy className="size-5" aria-hidden />
          </span>
          <p className="text-3xl font-bold tabular-nums">
            {stats.score}
            <span className="text-body-medium">/{MAX_POINTS}</span>
          </p>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-primary-low-contrast">
          <div
            className="h-full bg-primary-action transition-[width] duration-500 motion-reduce:transition-none"
            style={{
              width: numberToPercent(stats.score / MAX_POINTS).replace(
                /\s/g,
                ""
              ),
            }}
          />
        </div>
        <p className="text-sm text-body-medium">
          {perfect} von {QUIZZES.length} Runden fehlerfrei. Dein Stand bleibt
          nur in diesem Browser gespeichert.
        </p>
      </div>

      <ol className="m-0 list-none overflow-hidden rounded-base border md:col-span-2">
        {QUIZZES.map(({ id, title, level, questions }) => {
          const best = stats.completed[id]
          return (
            <li
              key={id}
              className="m-0 flex flex-col justify-between gap-4 border-b p-5 last:border-b-0 sm:flex-row sm:items-center"
            >
              <div>
                <h3 className="flex items-center gap-2 text-xl">
                  {title}
                  {best?.[0] && (
                    <CircleCheck
                      className="size-5 text-success"
                      aria-label="Fehlerfrei geschafft"
                    />
                  )}
                </h3>
                <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-body-medium">
                  <Tag status={LEVEL_STATUS[level]}>{LEVEL_LABEL[level]}</Tag>
                  {questions.length} Fragen
                  {best && ` · Bestwert ${best[1]} von ${questions.length}`}
                </div>
              </div>
              <Button
                variant="outline"
                aria-label={`Quiz starten: ${title}`}
                onClick={() => setOpen(id)}
              >
                {best ? "Wiederholen" : "Starten"}
              </Button>
            </li>
          )
        })}
      </ol>

      <Dialog
        size="lg"
        open={!!open}
        onOpenChange={(isOpen) => !isOpen && setOpen(null)}
      >
        <DialogContent aria-describedby={undefined}>
          <DialogHeader>
            <DialogTitle className="sr-only">
              {open ? getQuiz(open)?.title : "Quiz"}
            </DialogTitle>
          </DialogHeader>
          {open && (
            <div className="pt-10">
              <QuizWidget
                id={open}
                standalone={false}
                onDone={(correct, total) => save(open, correct, total)}
              />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default QuizHub
