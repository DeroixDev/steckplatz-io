"use client"

import { ChevronUp } from "lucide-react"

import { Button } from "@/components/ui/buttons/Button"

import { scrollIntoView } from "@/lib/utils/scrollIntoView"

type GoToTopButtonProps = {
  label: string
}

const GoToTopButton = ({ label }: GoToTopButtonProps) => {
  return (
    <Button
      variant="ghost"
      onClick={() => scrollIntoView("body")}
      data-testid="footer-go-to-top"
      aria-label={label}
      title={label}
      className="size-11 rounded-full border border-white/25 p-0 text-white hover:border-copper-300 hover:bg-white/10 hover:text-copper-300"
    >
      <ChevronUp />
    </Button>
  )
}

export default GoToTopButton
