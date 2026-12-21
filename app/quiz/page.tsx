import HubHero from "@/components/Hero/HubHero"
import JsonLd from "@/components/JsonLd"
import MainArticle from "@/components/MainArticle"
import QuizHub from "@/components/Quiz/QuizHub"

import { getMetadata } from "@/lib/utils/metadata"
import { pageSchema } from "@/lib/utils/schema"

const META = {
  path: "/quiz/",
  title: "Quiz",
  description:
    "Teste dein PC-Wissen in vier kurzen Runden, jede Antwort wird erklärt.",
}

export const metadata = getMetadata(META)

const Page = () => (
  <>
    <HubHero
      scene="grundlagen"
      breadcrumbs={{ path: "/quiz/" }}
      title="Quiz"
      description="Vier kurze Runden. Zu jeder Antwort bekommst du eine Erklärung, auch zu den falschen."
    />
    <main className="px-page py-page">
      <MainArticle as="article">
        <JsonLd data={pageSchema({ ...META, type: "WebPage" })} />
        <QuizHub />
      </MainArticle>
    </main>
  </>
)

export default Page
