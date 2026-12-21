"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { Command as CommandPrimitive } from "cmdk"
import { Search } from "lucide-react"
import * as DialogPrimitive from "@radix-ui/react-dialog"

import { asset } from "@/lib/utils/asset"
import { cn } from "@/lib/utils/cn"

import { useRouter } from "@/i18n/navigation"
import type { SearchEntry } from "@/lib/search"
import { prepare, search } from "@/lib/search-match"
import { zaehle } from "@/lib/statistik"

// Reihenfolge bei gleich guten Treffern: Artikel vor der Bauanleitung
const GROUPS: SearchEntry["group"][] = [
  "Seiten",
  "Artikel",
  "Bauanleitung",
  "Fehlercodes",
  "Teile",
  "News",
  "Glossar",
]
const MAX_PER_GROUP = 6

let cache: SearchEntry[] | null = null

type SearchDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const SearchDialog = ({ open, onOpenChange }: SearchDialogProps) => {
  const router = useRouter()
  const [entries, setEntries] = useState<SearchEntry[]>(cache ?? [])
  const [failed, setFailed] = useState(false)
  const [query, setQuery] = useState("")

  useEffect(() => {
    if (cache) return
    fetch(asset("/suche.json"))
      .then((response) => {
        if (!response.ok) throw new Error(String(response.status))
        return response.json()
      })
      .then((data: SearchEntry[]) => {
        cache = data
        setEntries(data)
      })
      .catch(() => setFailed(true))
  }, [])

  const prepared = useMemo(() => prepare(entries), [entries])
  const groups = useMemo(() => {
    const searching = query.trim().length > 0
    const hits = searching
      ? search(prepared, query)
      : entries
          .filter(({ group }) => group === "Seiten")
          .map((entry) => ({ entry, rank: 0 }))
    // Die Gruppe mit dem besten Treffer steht oben
    return GROUPS.map((group) => {
      const items = hits.filter(({ entry }) => entry.group === group)
      return {
        group,
        best: items[0]?.rank ?? 0,
        items: items
          .slice(0, searching ? MAX_PER_GROUP : 10)
          .map(({ entry }) => entry),
      }
    })
      .filter(({ items }) => items.length)
      .sort((a, b) => b.best - a.best)
  }, [entries, prepared, query])

  const treffer = groups.reduce((sum, { items }) => sum + items.length, 0)
  // Gezählt wird der Begriff, mit dem die Suche endet: Auswahl oder Schließen
  const gemeldet = useRef("")
  const melden = () => {
    const begriff = query.trim()
    if (begriff.length < 2 || begriff === gemeldet.current) return
    gemeldet.current = begriff
    zaehle(treffer ? "suche" : "suche-leer", begriff)
  }

  const go = (href: string) => {
    melden()
    onOpenChange(false)
    router.push(href)
  }

  const wechseln = (offen: boolean) => {
    if (!offen) melden()
    onOpenChange(offen)
  }

  return (
    <DialogPrimitive.Root open={open} onOpenChange={wechseln}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-overlay bg-overlay data-[state=open]:animate-fade-in" />
        <DialogPrimitive.Content
          aria-describedby={undefined}
          className="fixed inset-x-0 top-0 z-modal mx-auto flex max-h-dvh w-full flex-col overflow-hidden bg-background shadow-xl focus:outline-hidden md:top-[10vh] md:max-h-[75vh] md:max-w-2xl md:rounded-2xl md:border"
        >
          <DialogPrimitive.Title className="sr-only">
            Suche
          </DialogPrimitive.Title>
          <CommandPrimitive
            shouldFilter={false}
            className="flex min-h-0 flex-col"
          >
            <div className="flex items-center gap-3 border-b px-4">
              <Search className="size-5 shrink-0 text-body-medium" />
              <CommandPrimitive.Input
                autoFocus
                value={query}
                onValueChange={setQuery}
                placeholder="Bauteil, Symptom oder Begriff"
                className="h-16 w-full bg-transparent text-lg outline-hidden placeholder:text-body-medium"
              />
              <DialogPrimitive.Close className="shrink-0 rounded px-2 py-1 text-sm text-body-medium hover:text-primary">
                Schließen
              </DialogPrimitive.Close>
            </div>
            <CommandPrimitive.List className="min-h-0 overflow-y-auto overscroll-contain p-2">
              <CommandPrimitive.Empty className="px-4 py-10 text-center text-body-medium">
                {failed
                  ? "Der Suchindex konnte nicht geladen werden. Lade die Seite neu."
                  : query
                    ? `Nichts gefunden für "${query}". Versuch es mit einem einzelnen Wort.`
                    : "Suche wird geladen"}
              </CommandPrimitive.Empty>
              {groups.map(({ group, items }) => (
                <CommandPrimitive.Group
                  key={group}
                  heading={group}
                  className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pt-4 [&_[cmdk-group-heading]]:pb-1 [&_[cmdk-group-heading]]:text-sm [&_[cmdk-group-heading]]:font-bold [&_[cmdk-group-heading]]:text-primary-high-contrast"
                >
                  {items.map(({ href, title, context }) => (
                    <CommandPrimitive.Item
                      key={href}
                      value={href}
                      onSelect={() => go(href)}
                      className={cn(
                        "flex cursor-pointer items-baseline justify-between gap-4 rounded-lg px-3 py-2.5",
                        "data-[selected=true]:bg-primary-low-contrast"
                      )}
                    >
                      <span className="font-bold">{title}</span>
                      <span className="shrink-0 text-sm text-body-medium max-sm:hidden">
                        {context}
                      </span>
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

export default SearchDialog
