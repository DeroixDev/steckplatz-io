import { asset } from "@/lib/utils/asset"
import { getFullUrl } from "@/lib/utils/url"

import { BUILD_PHASES, BUILD_STEPS } from "@/data/build-steps"

/**
 * Druckfassung der Bauanleitung: alle Schritte mit Standbild, Text und
 * Legende in zwei Spalten. Am Bildschirm unsichtbar. Die Bilder laden träge,
 * also erst beim Drucken (siehe PrintButton). Die Nummern im Standbild
 * gehören zur Liste darunter.
 */
const PrintSteps = () => {
  let number = 0
  return (
    <section
      id="druckansicht"
      className="druckansicht hidden bg-white text-black print:block"
    >
      <header className="druck-kopf">
        <h1>PC bauen, Schritt für Schritt</h1>
        <p>
          {BUILD_STEPS.length} Schritte vom Karton bis zum ersten Bild. Die
          Zahlen im Bild gehören zur Liste unter dem Text. Mit 3D und allen
          Details: {getFullUrl("/bauanleitung/").replace(/^https?:\/\//, "")}
        </p>
      </header>
      {BUILD_PHASES.map(({ id, title, steps }, phase) => (
        <div key={id} className="druck-teil">
          <h2>
            Teil {phase + 1}: {title}
          </h2>
          {steps.map((step) => {
            number += 1
            return (
              <article key={step.id} className="druck-schritt">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={asset(`/anleitung/${step.id}.webp`)}
                  alt=""
                  width={1200}
                  height={900}
                  loading="lazy"
                  decoding="async"
                />
                <div>
                  <h3>
                    {number}. {step.title}
                  </h3>
                  <p>{step.text}</p>
                  {step.legend.length > 0 && (
                    <ol>
                      {step.legend.map((entry) => (
                        <li key={entry}>{entry}</li>
                      ))}
                    </ol>
                  )}
                  {step.warning && (
                    <p className="druck-warnung">Achtung: {step.warning}</p>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      ))}
    </section>
  )
}

export default PrintSteps
