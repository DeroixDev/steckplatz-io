"use client"

import dynamic from "next/dynamic"

/*
 * Bausteine mit viel Code, die nur in einzelnen Artikeln stehen. Sie werden
 * erst geladen, wenn ein Artikel sie nutzt. Der Server rendert sie trotzdem,
 * im HTML steht also derselbe Inhalt wie vorher.
 */
export const Diagram = dynamic(() => import("@/components/Article/Diagram"))
export const Calc = dynamic(() => import("@/components/Article/Calc"))
export const Model3d = dynamic(() => import("@/components/Article/Model3d"))
export const GpuPriceChart = dynamic(
  () => import("@/components/Tools/GpuPriceChart")
)
export const Quiz = dynamic(() => import("@/components/Quiz/QuizWidget"))
