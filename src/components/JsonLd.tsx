/**
 * Strukturierte Daten für Suchmaschinen und KI-Suchen. Nur auszeichnen, was
 * auch sichtbar auf der Seite steht, sonst werten Suchmaschinen es ab.
 */
const JsonLd = ({ data }: { data: object | object[] }) => (
  <script
    type="application/ld+json"
    // Spitze Klammern escapen, damit kein Text das Script beenden kann
    dangerouslySetInnerHTML={{
      __html: JSON.stringify(data).replace(/</g, "\\u003c"),
    }}
  />
)

export default JsonLd
