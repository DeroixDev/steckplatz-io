"use client"

import dynamic from "next/dynamic"

/*
 * Teile der Bauanleitung, die in Artikeln nur selten vorkommen. So lädt ein
 * Artikel ihren Code erst, wenn er wirklich einen Bauschritt zeigt. Auf dem
 * Server werden sie trotzdem ganz gerendert.
 */
export const StepScene = dynamic(() => import("./StepScene"))
export const StepCheck = dynamic(() => import("./StepCheck"))
export const GuideLegend = dynamic(() =>
  import("./GuideView").then((m) => m.GuideLegend)
)
