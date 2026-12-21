import PageHero from "@/components/Hero/PageHero"
import MainArticle from "@/components/MainArticle"
import Dashboard from "@/components/Statistik/Dashboard"

import { getMetadata } from "@/lib/utils/metadata"

// Intern: nicht in Navigation, Sitemap, Suche oder llms.txt. Auf dem Server
// schützt nginx die Seite und die Zahlen mit einem Passwort.
export const metadata = getMetadata({
  path: "/statistik/",
  title: "Statistik",
  description: "Interne Auswertung der Besucherzahlen.",
  noIndex: true,
})

const Page = () => (
  <MainArticle>
    <PageHero
      breadcrumbs={{ path: "/statistik/" }}
      title="Statistik"
      description="Besucher, Werkzeuge, Herkunft, Suche und Crawler. Nur für dich, gezählt ohne Cookies."
      variant="no-divider"
      className="[&>div]:pb-0!"
    />
    <div className="px-page py-page lg:max-w-7xl">
      <Dashboard />
    </div>
  </MainArticle>
)

export default Page
