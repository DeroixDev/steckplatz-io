"use client"

/**
 * Auswahl aus langen Teilelisten mit Suchfeld. Ersetzt ein <select>: Die
 * Einträge kommen als <option> und <optgroup> wie gewohnt herein. Am Handy
 * öffnet die Liste als Blatt von unten, sonst als Fenster in der Mitte.
 */
import {
  Children,
  isValidElement,
  type ReactElement,
  type ReactNode,
  useMemo,
  useState,
} from "react"
import { Command as CommandPrimitive } from "cmdk"
import { Check, ChevronDown, Search } from "lucide-react"
import * as DialogPrimitive from "@radix-ui/react-dialog"

import { cn } from "@/lib/utils/cn"

type Eintrag = { value: string; text: string }
type Gruppe = { label?: string; items: Eintrag[] }

type OptionProps = { value?: string | number; children?: ReactNode }
type GroupProps = { label?: string; children?: ReactNode }

const textOf = (node: ReactNode): string =>
  Children.toArray(node)
    .map((child) =>
      typeof child === "string" || typeof child === "number"
        ? String(child)
        : isValidElement<{ children?: ReactNode }>(child)
          ? textOf(child.props.children)
          : ""
    )
    .join("")

/** Liest <option> und <optgroup> aus, so bleiben die Aufrufer unverändert */
const lesen = (children: ReactNode) => {
  const gruppen: Gruppe[] = []
  let leer: Eintrag | undefined
  let lose: Eintrag[] = []
  const option = (el: ReactElement<OptionProps>): Eintrag => ({
    value: String(el.props.value ?? ""),
    text: textOf(el.props.children),
  })
  Children.toArray(children).forEach((child) => {
    if (!isValidElement(child)) return
    if (child.type === "optgroup") {
      if (lose.length) gruppen.push({ items: lose })
      lose = []
      const props = child.props as GroupProps
      gruppen.push({
        label: props.label,
        items: Children.toArray(props.children)
          .filter((c): c is ReactElement<OptionProps> => isValidElement(c))
          .map(option),
      })
    } else if (child.type === "option") {
      const eintrag = option(child as ReactElement<OptionProps>)
      if (!eintrag.value && !leer) leer = eintrag
      else lose.push(eintrag)
    }
  })
  if (lose.length) gruppen.push({ items: lose })
  return { gruppen, leer }
}

type PartPickerProps = {
  id?: string
  value: string
  onChange: (value: string) => void
  children: ReactNode
  /** Überschrift im Fenster, sonst der Text des Felds */
  title?: string
  dark?: boolean
  className?: string
  "aria-label"?: string
}

const PartPicker = ({
  id,
  value,
  onChange,
  children,
  title,
  dark,
  className,
  "aria-label": ariaLabel,
}: PartPickerProps) => {
  const [open, setOpen] = useState(false)
  const { gruppen, leer } = useMemo(() => lesen(children), [children])
  const alle = gruppen.flatMap(({ items }) => items)
  const gewaehlt = alle.find((item) => item.value === value)

  const waehlen = (next: string) => {
    onChange(next)
    setOpen(false)
  }

  const item = cn(
    "flex cursor-pointer items-start gap-2 rounded-lg px-3 py-2.5 text-sm",
    "data-[selected=true]:bg-primary-low-contrast data-[selected=true]:text-primary-high-contrast"
  )

  return (
    <DialogPrimitive.Root open={open} onOpenChange={setOpen}>
      <DialogPrimitive.Trigger
        id={id}
        aria-label={ariaLabel}
        className={cn(
          "flex min-h-10 w-full cursor-pointer items-center justify-between gap-2 rounded-lg border px-3 py-2 text-start text-sm focus-visible:outline-3 focus-visible:outline-primary-hover",
          dark ? "border-white/25 bg-black/40 text-white" : "bg-background",
          className
        )}
      >
        <span className={cn("min-w-0 truncate", !gewaehlt && "opacity-75")}>
          {gewaehlt?.text ?? leer?.text ?? "Auswählen"}
        </span>
        <ChevronDown className="size-4 shrink-0 opacity-70" aria-hidden />
      </DialogPrimitive.Trigger>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-[10000] bg-black/50 data-[state=open]:animate-fade-in" />
        <DialogPrimitive.Content
          aria-describedby={undefined}
          className={cn(
            "fixed z-[10001] flex flex-col overflow-hidden border bg-background text-body shadow-2xl focus:outline-hidden",
            // Handy: Blatt von unten, sonst Fenster in der Mitte
            "inset-x-0 bottom-0 max-h-[85dvh] rounded-t-2xl pb-[env(safe-area-inset-bottom)]",
            "sm:inset-x-auto sm:top-[10vh] sm:bottom-auto sm:left-1/2 sm:max-h-[75vh] sm:w-[min(36rem,92vw)] sm:-translate-x-1/2 sm:rounded-2xl"
          )}
        >
          <DialogPrimitive.Title className="m-0 px-4 pt-4 text-base font-bold">
            {title ?? ariaLabel ?? "Auswählen"}
          </DialogPrimitive.Title>
          <CommandPrimitive className="flex min-h-0 flex-col" loop>
            <div className="flex items-center gap-2 border-b px-4">
              <Search
                className="size-4 shrink-0 text-body-medium"
                aria-hidden
              />
              <CommandPrimitive.Input
                autoFocus
                placeholder="Tippen zum Suchen"
                className="h-12 w-full bg-transparent text-base outline-hidden placeholder:text-body-medium"
              />
              <DialogPrimitive.Close className="shrink-0 rounded px-2 py-1 text-sm text-body-medium hover:text-primary">
                Schließen
              </DialogPrimitive.Close>
            </div>
            <CommandPrimitive.List className="min-h-0 overflow-y-auto overscroll-contain p-2">
              <CommandPrimitive.Empty className="px-3 py-8 text-center text-sm text-body-medium">
                Nichts gefunden.
              </CommandPrimitive.Empty>
              {leer && (
                <CommandPrimitive.Item
                  value={`__leer ${leer.text}`}
                  onSelect={() => waehlen("")}
                  className={item}
                >
                  <Check
                    className={cn(
                      "mt-0.5 size-4 shrink-0",
                      value && "invisible"
                    )}
                    aria-hidden
                  />
                  {leer.text}
                </CommandPrimitive.Item>
              )}
              {gruppen.map((gruppe, i) => (
                <CommandPrimitive.Group
                  key={gruppe.label ?? i}
                  heading={gruppe.label}
                  className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pt-3 [&_[cmdk-group-heading]]:pb-1 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-bold [&_[cmdk-group-heading]]:text-primary-high-contrast [&_[cmdk-group-heading]]:uppercase"
                >
                  {gruppe.items.map((eintrag) => (
                    <CommandPrimitive.Item
                      key={eintrag.value}
                      value={`${eintrag.value} ${eintrag.text}`}
                      keywords={gruppe.label ? [gruppe.label] : undefined}
                      onSelect={() => waehlen(eintrag.value)}
                      className={item}
                    >
                      <Check
                        className={cn(
                          "mt-0.5 size-4 shrink-0",
                          eintrag.value !== value && "invisible"
                        )}
                        aria-hidden
                      />
                      {eintrag.text}
                    </CommandPrimitive.Item>
                  ))}
                </CommandPrimitive.Group>
              ))}
            </CommandPrimitive.List>
          </CommandPrimitive>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}

export default PartPicker
