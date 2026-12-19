import HubHero from "@/components/Hero/HubHero"
import MainArticle from "@/components/MainArticle"
import QuizHub from "@/components/Quiz/QuizHub"

import { getMetadata } from "@/lib/utils/metadata"

export const metadata = getMetadata({
  path: "/quiz/",
  title: "Quiz",
  description:
    "Teste dein PC-Wissen in vier kurzen Runden, jede Antwort wird erklärt.",
})

const Page = () => (
  <>
    <HubHero
      scene="grundlagen"
      breadcrumbs={{ path: "/quiz/" }}
      title="Quiz"
      description="Vier kurze Runden. Zu jeder Antwort bekommst du eine Erklärung, auch zu den falschen."
    />
    <main className="px-page py-page">
      <MainArticle>
        <QuizHub />
      </MainArticle>
    </main>
  </>
)

export default Page
