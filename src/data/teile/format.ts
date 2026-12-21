/** Anzeige von Teilen: Marke nicht doppelt, Zahlen mit deutschem Komma */

/** Marke voranstellen, außer der Name beginnt schon damit */
export const mitMarke = (brand: string, name: string) =>
  name.toLowerCase().startsWith(brand.toLowerCase()) ? name : `${brand} ${name}`

/** 56.75 wird zu 56,75 */
export const zahl = (wert: number) => wert.toLocaleString("de-DE")
