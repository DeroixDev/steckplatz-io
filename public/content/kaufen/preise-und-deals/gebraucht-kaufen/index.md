---
title: "Gebraucht kaufen"
description: "Welche Teile sich gebraucht lohnen und wie du sie prüfst."
updated: 2026-12-21
related:
  - /kaufen/preise-und-deals/garantie-und-widerruf/
  - /bauen/erster-start/stabilitaetstest/
  - /bauen/optimieren/aufruesten/
sources:
  - title: "Verbraucherzentrale: Der Kauf aus zweiter Hand"
    url: "https://www.verbraucherzentrale.de/wissen/vertraege-reklamation/kundenrechte/der-kauf-aus-zweiter-hand-5120"
---

Bei den aktuellen Neupreisen lohnt der Gebrauchtmarkt mehr als seit Jahren. Das Risiko lässt sich mit ein paar Regeln ziemlich klein halten.

## Was sich gebraucht lohnt {#was-sich-gebraucht-lohnt}

<Bars title="Wie gut eignet sich das Teil gebraucht?" unit=" von 5" max={5} rows={[["Prozessor", 5, "Geht selten kaputt, leicht zu prüfen"], ["Gehäuse", 5, "Kratzer sieht man"], ["Arbeitsspeicher", 4, "Robust, ein Test zeigt Fehler sicher"], ["CPU-Kühler", 4, "Lüfter lassen sich ersetzen, Halterung muss komplett sein"], ["Grafikkarte", 3, "Lohnt sich finanziell, aber gründlich testen"], ["Mainboard", 3, "Auf Pins und BIOS-Version achten"], ["SSD", 2, "Verschleiß auslesen"], ["Netzteil", 1, "Alter und Vorgeschichte sieht man nicht"]]} note="Einschätzung nach Ausfallrisiko und Prüfbarkeit." />

<Tabs title="Wo du suchst" tabs={[
["Kleinanzeigen", ["Größte Auswahl, niedrigste Preise", "Am sichersten mit Abholung und Test vor Ort", "Beim Versand nur mit Käuferschutz bezahlen", "Privatverkauf: meist ohne Gewährleistung"]],
["Marktplätze in Foren", ["Verkäufer haben eine sichtbare Geschichte und Bewertungen", "Hardware ist meist gut beschrieben und gepflegt", "Preise etwas höher, Ärger deutlich seltener"]],
["Händler mit geprüfter Ware", ["Aufbereitete Teile mit Rechnung", "Gewährleistung, bei Gebrauchtware meist ein Jahr", "Teurer als privat, dafür mit Rückgaberecht beim Onlinekauf"]]
]} />

## Was du neu kaufen solltest {#was-du-neu-kaufen-solltest}

**Netzteile** mit unbekannter Geschichte, weil ein Defekt andere Teile mitreißen kann. **AiO-Kühlungen**, weil Pumpe und Flüssigkeit altern. **Festplatten** für wichtige Daten. Und alles, was neu nur 20 Prozent mehr kostet, denn für die Differenz bekommst du Garantie.

## Prüfung vor Ort {#pruefung-vor-ort}

Bitte darum, das Teil laufend zu sehen. Wer das ohne guten Grund ablehnt, scheidet aus.

<Checklist id="gebraucht-gpu" title="Grafikkarte beim Verkäufer" items={[
"Seriennummer auf der Karte mit Rechnung oder Karton verglichen",
"Keine Korrosion, keine fehlenden Schrauben, keine verschmorten Stromkontakte",
"GPU-Z zeigt den richtigen Chip und die volle VRAM-Menge",
"Zehn Minuten Last ohne Absturz und Bildfehler",
"Alle Lüfter drehen ruhig, kein Schleifen",
"Temperatur bleibt unter etwa 85 Grad",
"Alle Bildausgänge einmal ausprobiert"
]} />

Bei SSDs lass dir die Werte aus CrystalDiskInfo zeigen: Zustand, geschriebene Daten und Betriebsstunden. Bei RAM genügt ein Durchlauf MemTest86. Bei Prozessoren mit Pins und bei Mainboards schaust du dir die Kontakte unter schrägem Licht an, siehe [Verbogene Pins](/fehler/reparatur/verbogene-pins/).

<Causes title="Was an gebrauchten Grafikkarten typischerweise ist" items={[
["Verstaubter Kühler, trockene Paste", "oft", "Die Karte wird unter Last heißer und lauter als in Tests.", "Reinigen und neue Wärmeleitpaste auftragen. Kostet wenig und ist kein Mangel."],
["Lüfter mit Lagerschaden", "manchmal", "Schleifen, Klackern oder ein Lüfter, der erst nach Anschubsen dreht.", "Ersatzlüfter gibt es für viele Modelle günstig. Preis entsprechend verhandeln."],
["Durchgebogene Platine", "manchmal", "Die Karte hing jahrelang ohne Stütze. Meist harmlos, solange keine Bildfehler auftreten.", "Unter Last testen und künftig abstützen."],
["Bildfehler unter Last", "selten", "Bunte Punkte, Streifen oder Abstürze nach einigen Minuten im Benchmark.", "Nicht kaufen. Das ist ein Defekt an Chip oder Speicher."]
]} />

Dass eine Karte früher zum Schürfen von Kryptowährungen gelaufen ist, ist für sich genommen kein Ausschlussgrund. Dauerlast bei gleichmäßiger Temperatur belastet die Elektronik weniger als ständiges Aufheizen und Abkühlen. Die Lüfter haben dann allerdings viele Stunden hinter sich.

## Betrug erkennen {#betrug-erkennen}

- Preis deutlich unter allen anderen, dazu eine rührende Geschichte
- Nur Vorkasse oder "PayPal für Freunde", damit entfällt jeder Schutz
- Bilder aus dem Internet statt eigener Fotos. Bitte um ein Foto mit einem Zettel und dem heutigen Datum
- Ein Link zu einer angeblichen Versand- oder Zahlungsseite
- "Bastlerware" oder "ungetestet" heißt: defekt

<Decide question="Wie bezahlst du am sichersten?" options={[
["Abholung", "Testen, dann bar zahlen", "Die beste Variante. Lass dir einen kurzen Kaufvertrag mit Name, Adresse und Seriennummer unterschreiben."],
["Versand", "Mit Käuferschutz", "Nutze die Bezahlfunktion der Plattform oder PayPal für Waren. Film das Auspacken."],
["Vom Händler, generalüberholt", "Oft der beste Kompromiss", "Hier gilt Gewährleistung, bei Gebrauchtem darf sie auf ein Jahr verkürzt sein.", "/kaufen/preise-und-deals/garantie-und-widerruf/", "Deine Rechte"]
]} />

Privatverkäufer dürfen die Gewährleistung ausschließen. Verschweigt jemand einen bekannten Defekt, haftet er trotzdem, beweisen musst du es aber. Teste deshalb sofort nach dem Kauf gründlich: [Stabilität und Temperaturen testen](/bauen/erster-start/stabilitaetstest/).

## Häufige Fragen {#haeufige-fragen}

<Faq items={[
["Geht die Herstellergarantie auf mich über?", "Das hängt vom Hersteller ab. Manche binden sie an den Erstkäufer, andere an das Gerät. Lass dir in jedem Fall die Originalrechnung mitgeben."],
["Wie viel günstiger sollte Gebrauchtware sein?", "Als Faustregel mindestens ein Viertel unter dem aktuellen Neupreis, bei fehlender Rechnung oder Garantie deutlich mehr."],
["Kann ich gebrauchten RAM und gebrauchte Prozessoren bedenkenlos kaufen?", "Sie gehören zu den sichersten Gebrauchtkäufen, weil sie kaum verschleißen. Schau dir beim Prozessor die Kontakte genau an."],
["Was tun, wenn das Teil zu Hause nicht funktioniert?", "Sofort schriftlich beim Verkäufer melden und Fotos machen. Bei Zahlung mit Käuferschutz den Fall dort eröffnen, bevor die Frist abläuft."]
]} />
