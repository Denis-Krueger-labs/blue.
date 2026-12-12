# blue.

**blue.** ist ein Hochschulkonzept für modulare schwimmende Bühnen und temporäre Veranstaltungsflächen. Das Projekt untersucht, wie Wasserflächen für Festivals, Konzerte, Lounges, Laufwege und Kulturveranstaltungen genutzt werden könnten.

> Projektstatus: fiktiver studentischer Prototyp. Kein geprüftes Ingenieurprodukt und kein kommerzielles Leistungsangebot.

## Lokale Entwicklung

```bash
npm ci
npm run dev
npm run lint
npm run build
npm run preview
```

React, TypeScript, Vite, React Router und CSS. Die bestehenden Abhängigkeiten wurden nicht erweitert.

## Seiten

| Route | Inhalt |
| --- | --- |
| `/` | Startseite |
| `/concept` | Konzept und Einsatzmöglichkeiten |
| `/platforms` | Plattformen mit schematischen Modulgrößen und Bildern |
| `/leistungen` | Anlieferung, Auf- und Abbau, Genehmigung, Planung, Künstler und Ausschank |
| `/projekt` | Projektkonfigurator mit E-Mail-Vorschau |
| `/team` | Teamübersicht |
| `/contact` | Direktkontakt per E-Mail |
| `/legal` | Impressum, Datenschutz und Bildnachweise |
| `*` | Eigene 404-Seite |

Die englischen bestehenden Routen bleiben für vorhandene Links erhalten. Die Standortseite wurde entfernt.

## Projektkonfigurator

- Veranstaltung: privat oder öffentlich; Veranstaltungsname.
- Größe: 1, 2, 4, 6 oder 8 Module.
- Zusatzoptionen: Wetterschutz, Sichtschutz, Ticketing, Toiletten, Sitzflächen, Bühne, Ton- und Lichttechnik sowie Sonstiges mit Freitext.
- Live-Vorschau von Betreff und Nachricht.
- Kopieren in die Zwischenablage oder Öffnen des E-Mail-Programms über `mailto:`.

Die Anfrage wird ausschließlich im Browser vorbereitet. Es gibt keine API, keinen E-Mail-Versanddienst, kein Backend und keine Speicherung der Konfigurationsdaten. Die Adresse wird zentral in `src/data/contact.ts` gepflegt. Die Funktionen zur E-Mail-Erstellung und Validierung liegen in `src/data/project.ts`.

## Gestaltung

Editorial Festival Brutalism: klare Raster, große Typografie, Aqua- und Korallakzente, kontrastreiche Bildsprache und animierte Navigation. Die bestehende Gestaltung bleibt Grundlage des Projekts. Ergänzende Styles für die neuen Seiten befinden sich in `src/styles/rework.css`. Die Auswahl der hellen oder dunklen Darstellung wird weiterhin lokal gespeichert.

Die Bilder und Logos liegen unter `public/assets/`. `ModulePreview.tsx` stellt die beispielhaften Modulgrößen als schematische SVG-Draufsichten dar. Diese Skizzen sind nicht maßstabsgetreu und enthalten keine geprüften technischen Angaben.

## Vor der Veröffentlichung

- Kontaktadresse in `src/data/contact.ts` bestätigen oder ersetzen.
- Tatsächliche Teamnamen und Fotos ergänzen.
- Bildrechte, Bildnachweise und rechtliche Platzhalter in `src/pages/LegalPage.tsx` prüfen.
- Modulabmessungen, Anordnungen und Kapazitäten mit dem Team abstimmen.
- Responsive Darstellung, Tastaturbedienung und E-Mail-Funktionen im Browser prüfen.

KI-Werkzeuge wurden zur Unterstützung von Konzeption, Texten, Gestaltung, Code und Dokumentation eingesetzt. Änderungen müssen vor Veröffentlichung im Projektkontext geprüft werden.

## Bildplatzhalter

Alle 31 Bildpositionen sind in `src/data/images.ts` nummeriert. Logos und SVG-Modulskizzen bleiben sichtbar. Die alten Bilddateien bleiben vorerst erhalten, werden aber nicht mehr als Inhaltsbilder angezeigt.

Neue Bilder unter `public/assets/images/` ablegen und bei der passenden Nummer `src` (z. B. `/assets/images/01.jpg`) sowie `alt` setzen. Bei leerem `src` bleibt der Textplatzhalter sichtbar.

| Nummer | Position |
| --- | --- |
| 01 | Startseite – Titelbild |
| 02 | Startseite – Module |
| 03 | Startseite – Aufbau |
| 04 | Startseite – Einsatzmöglichkeiten |
| 05 | Konzept – Warum Wasser? |
| 06 | Plattformen – Bühne |
| 07 | Plattformen – Lounge und VIP |
| 08 | Plattformen – Laufwege |
| 09 | Plattformen – Backstage |
| 10 | Plattformen – Publikum |
| 11 | Plattformen – Individuelle Anordnungen |
| 12 | Plattformen – Aufbau und Sicherheit |
| 13 | Leistungen – Anlieferung |
| 14 | Leistungen – Auf- und Abbau |
| 15 | Leistungen – Genehmigung |
| 16 | Leistungen – Planung |
| 17 | Leistungen – Künstler |
| 18 | Leistungen – Ausschank |
| 19 | Team – Mitglied 01 |
| 20 | Team – Mitglied 02 |
| 21 | Team – Mitglied 03 |
| 22 | Team – Mitglied 04 |
| 23 | Team – Mitglied 05 |
| 24 | Team – Mitglied 06 |
| 25 | Team – Mitglied 07 |
| 26 | Team – Mitglied 08 |
| 27 | Kontakt – Titelbild |
| 28 | Bildnachweise – Bühnenbild |
| 29 | Bildnachweise – Plattformbild |
| 30 | 404 – Titelbild |
| 31 | 404 – Radarbild |
