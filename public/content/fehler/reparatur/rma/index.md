---
title: "Defektes Teil reklamieren (RMA)"
description: "Fehler belegen, Händler oder Hersteller, sicher verpacken."
updated: 2026-12-20
related:
  - /kaufen/preise-und-deals/garantie-und-widerruf/
  - /bauen/vorbereitung/teile-pruefen/
  - /fehler/reparatur/daten-retten/
sources:
  - title: "Verbraucherzentrale: Neues Recht auf Reparatur"
    url: "https://www.verbraucherzentrale-niedersachsen.de/wissen/vertraege-reklamation/kundenrechte/neues-recht-auf-reparatur-anspruch-auf-reparatur-und-laengere-gewaehrleistung-erklaert-123854"
---

<GlossaryTooltip termKey="rma">RMA</GlossaryTooltip> steht für "Return Merchandise Authorization", die Nummer, unter der ein Teil zurückgeschickt wird. Wie schnell du Ersatz bekommst, hängt weniger vom Glück ab als von der Vorbereitung.

<Facts items={[
["Vorher", "Fehler belegen", "Foto, Video, Gegenprobe"],
["Erste 12 Monate", "Händler", "meist der bessere Weg"],
["Dauer", "1 bis 4 Wochen", "je nach Weg"],
["Kosten", "Meist nur Versand", "oft erstattet"]
]} />

## Fehler dokumentieren {#fehler-dokumentieren}

Schick nie ein Teil auf Verdacht ein. Findet die Werkstatt nichts, kommt es nach drei Wochen unverändert zurück, manchmal mit einer Rechnung.

<Flow steps={[
["Kreuztest", "Das verdächtige Teil in einem anderen PC oder ein anderes Teil in deinem. Das ist der beste Beweis."],
["Fehler aufnehmen", "Kurzes Video, in dem man ihn sieht. Datum und Seriennummer mit ins Bild."],
["Schritte notieren", "Was hast du getestet, mit welchem Ergebnis?"],
["Rechnung bereitlegen", "Als PDF, mit markierter Position."]
]} />

Fehlt dir ein zweiter PC, frag im Bekanntenkreis, in einem Repair-Café oder bei einem Händler vor Ort.

## Händler oder Hersteller? {#haendler-oder-hersteller}

<Compare sides={[
["Über den Händler", ["Gesetzliche Gewährleistung, zwei Jahre", "In den ersten zwölf Monaten liegt die Beweislast bei ihm", "Versandkosten trägt der Händler"], ["Dauert oft länger, weil er selbst einschickt"]],
["Über den Hersteller", ["Oft länger als zwei Jahre", "Manchmal Austausch vorab gegen Kaution", "Funktioniert auch, wenn der Händler pleite ist"], ["Freiwillig, nach seinen Regeln", "Versand oft auf deine Kosten"]]
]} />

In den ersten zwölf Monaten ist der Händler fast immer der bessere Weg. Danach schau, was schneller geht. Lässt du ein Teil, das du nach dem 31. Juli 2026 gekauft hast, in der Gewährleistung reparieren, verlängert sich diese einmalig um zwölf Monate. Genaueres steht unter [Garantie, Gewährleistung und Widerruf](/kaufen/preise-und-deals/garantie-und-widerruf/).

Bei **CPU, RAM, SSD und Netzteil** lohnt der direkte Weg zum Hersteller am häufigsten, weil die Garantie lang und der Ablauf eingespielt ist.

<Timeline title="So läuft eine Reklamation ab" note="Übliche Dauer. Rund um Feiertage und große Verkaufsaktionen dauert es länger." items={[
["Tag 0", "Fehler melden", "Schriftlich über das Formular oder per Mail, mit Rechnungsnummer, Seriennummer und einer genauen Beschreibung."],
["Tag 1 bis 3", "Rücksendenummer", "Du bekommst eine Nummer und meist ein Versandetikett. Ohne Nummer nichts verschicken."],
["Tag 3 bis 5", "Versand", "Gut verpackt, versichert und mit Sendungsnummer. Beleg aufheben."],
["Woche 1 bis 3", "Prüfung", "Die Werkstatt versucht, den Fehler nachzustellen. Je genauer deine Beschreibung, desto schneller."],
["Am Ende", "Ersatz, Reparatur oder Erstattung", "Ist das Modell nicht mehr lieferbar, bekommst du ein gleichwertiges oder den Kaufpreis zurück."]
]} />

## Sicher verpacken {#sicher-verpacken}

<Checklist id="rma" title="Vor dem Versand" items={[
"Daten gesichert und SSD gelöscht, falls sie noch funktioniert",
"Eigene Kühler, Halterungen und Kabel abgenommen",
"Mainboard: Schutzkappe auf dem Sockel, ohne sie lehnen viele ab",
"Teil in Antistatikfolie",
"Mindestens 5 cm Polster auf allen Seiten, nichts wackelt",
"Fotos vom Teil, der Seriennummer und dem gepackten Karton",
"RMA-Nummer außen, Fehlerbeschreibung innen",
"Versichert verschickt, Beleg aufgehoben"
]} />

<Alert variant="warning">
<AlertContent>
<AlertTitle>Laufwerke</AlertTitle>

Eine defekte SSD kannst du oft nicht mehr löschen. Überleg vorher, was darauf war. Manche Hersteller bieten an, dass du das Laufwerk gegen Aufpreis behältst. Mit Verschlüsselung stellt sich die Frage gar nicht erst.

</AlertContent>
</Alert>

Kommt ein Ersatz, teste ihn sofort und gründlich. Auch Austauschgeräte sind manchmal fehlerhaft, siehe [Stabilität und Temperaturen testen](/bauen/erster-start/stabilitaetstest/).

<Example title="Kein Fehler feststellbar">

Eine Grafikkarte wird mit dem Vermerk „stürzt ab“ eingeschickt. Drei Wochen später kommt sie zurück: Kein Fehler feststellbar. Das Problem tritt zu Hause sofort wieder auf.

Der Absturz zeigte sich nur nach zwanzig Minuten in einem bestimmten Spiel. Die Werkstatt hatte zehn Minuten einen Standardtest laufen lassen. Beim zweiten Versuch lag ein Zettel bei: welches Spiel, welche Einstellungen, nach welcher Zeit, dazu der Link zu einem Video. Der Ersatz kam nach einer Woche.

</Example>

<Myths items={[
["Ohne Originalverpackung gibt es keine Reklamation", "falsch", "Sie ist keine Voraussetzung. Du musst nur so verpacken, dass das Teil den Transport übersteht."],
["Der Händler darf mich an den Hersteller verweisen", "falsch", "Innerhalb der Gewährleistung ist der Händler dein Vertragspartner. Der Weg zum Hersteller ist ein Angebot, keine Pflicht."],
["Beim Ersatzgerät beginnt alles von vorn", "teils", "Die Gewährleistung für den Mangel läuft neu an, die ursprüngliche Garantie des Herstellers in der Regel einfach weiter. Die Bedingungen nennen es genau."],
["Ein abgelöster Aufkleber kostet die Garantie", "teils", "Siegel mit Warnhinweis sind rechtlich umstritten. Erspar dir die Diskussion und lass sie dran, solange du reklamieren könntest."]
]} />
