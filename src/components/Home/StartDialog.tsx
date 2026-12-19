"use client"

import { BookOpen, Hammer, ShoppingCart, Stethoscope } from "lucide-react"

import { ChevronNext } from "@/components/Chevron"
import { Button } from "@/components/ui/buttons/Button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog-modal"
import { BaseLink } from "@/components/ui/Link"

import { cn } from "@/lib/utils/cn"

const GOALS = [
  {
    href: "/grundlagen/",
    Icon: BookOpen,
    color: "bg-accent-a/15 text-accent-a",
    title: "Ich will erst verstehen, wie ein PC funktioniert",
    target: "Grundlagen",
  },
  {
    href: "/kaufen/",
    Icon: ShoppingCart,
    color: "bg-copper-500/15 text-copper-700 dark:text-copper-300",
    title: "Ich suche die richtigen Teile",
    target: "Richtig kaufen",
  },
  {
    href: "/bauanleitung/",
    Icon: Hammer,
    color: "bg-primary/15 text-primary",
    title: "Die Teile liegen vor mir",
    target: "Bebilderte Bauanleitung",
  },
  {
    href: "/fehlerfinder/",
    Icon: Stethoscope,
    color: "bg-error/15 text-error",
    title: "Etwas funktioniert nicht",
    target: "Fehlerfinder",
  },
]

/** Einstieg nach Ziel statt nach Menüstruktur */
const StartDialog = () => (
  <Dialog size="lg">
    <DialogTrigger asChild>
      <Button size="lg">
        Hier starten <ChevronNext className="size-5" />
      </Button>
    </DialogTrigger>
    <DialogContent>
      <DialogHeader>
        <DialogTitle>Wo stehst du gerade?</DialogTitle>
        <DialogDescription className="text-body-medium">
          Du landest direkt an der passenden Stelle.
        </DialogDescription>
      </DialogHeader>
      <ul className="m-0 flex list-none flex-col gap-3">
        {GOALS.map(({ href, Icon, color, title, target }) => (
          <li key={href} className="m-0">
            <BaseLink
              href={href}
              className="group flex items-center gap-4 rounded-xl border p-4 text-body no-underline transition-colors hover:border-primary hover:bg-background-highlight hover:text-body"
            >
              <span
                className={cn(
                  "grid size-12 shrink-0 place-items-center rounded-lg",
                  color
                )}
              >
                <Icon className="size-6" aria-hidden />
              </span>
              <span className="flex-1">
                <span className="block leading-snug font-bold">{title}</span>
                <span className="block text-sm text-body-medium">{target}</span>
              </span>
              <ChevronNext className="size-5 shrink-0 text-body-medium transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
            </BaseLink>
          </li>
        ))}
      </ul>
    </DialogContent>
  </Dialog>
)

export default StartDialog
