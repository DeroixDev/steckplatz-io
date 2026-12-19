import { Link } from "@/i18n/navigation"
import { getNavSectionLinks, NAVIGATION } from "@/lib/nav"

/**
 * Versteckte, serverseitig gerenderte Linkliste für Suchmaschinen: Das
 * sichtbare Menü hängt seine Inhalte erst beim Öffnen ins Dokument.
 */
const CrawlableNav = () => (
  <nav inert className="sr-only">
    <ul>
      {Object.values(NAVIGATION)
        .flatMap(getNavSectionLinks)
        .map(({ label, href }, index) => (
          <li key={`${href}-${index}`}>
            <Link href={href} prefetch={false}>
              {label}
            </Link>
          </li>
        ))}
    </ul>
  </nav>
)

export default CrawlableNav
