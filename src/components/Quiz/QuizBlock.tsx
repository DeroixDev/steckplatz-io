import { Quiz as QuizWidget } from "@/components/MdComponents/lazy"

import { getQuiz } from "@/data/quizzes"

/**
 * Quiz im Artikel, als `<Quiz id="grundlagen" />`. Der Server reicht nur die
 * Fragen dieses Themas weiter, der ganze Vorrat bleibt aus dem Skript.
 */
const QuizBlock = ({ id }: { id: string }) => {
  const quiz = getQuiz(id)
  if (!quiz) throw new Error(`Unbekanntes Quiz: ${id}`)
  return <QuizWidget quiz={quiz} />
}

export default QuizBlock
