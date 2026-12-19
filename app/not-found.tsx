import PageHero from "@/components/Hero/PageHero"

const NotFound = () => (
  <PageHero
    breadcrumbs={{ path: "/", label: "Nicht gefunden" }}
    title="Dieser Steckplatz ist leer"
    description="Die Seite gibt es nicht oder nicht mehr. Über die Suche oben findest du wahrscheinlich, was du wolltest."
    scene="gehaeuse-leer"
    buttons={[
      { href: "/", content: "Zur Startseite" },
      { href: "/artikel/", content: "Alle Artikel" },
    ]}
  />
)

export default NotFound
