import { SectionLabel } from '../components/ui/SectionLabel';

export function LegalPage() {
  return (
    <main>
      <section className="page-hero legal-hero">
        <SectionLabel>Dokumentation</SectionLabel>
        <h1>
          Impressum, Datenschutz und <span>Credits.</span>
        </h1>
        <p className="page-hero-text">
          Diese Seite enthält Platzhalterinformationen für das Hochschulprojekt
          blue. und kann später mit echten Angaben ergänzt werden.
        </p>
      </section>

      <section className="legal-section" id="impressum">
        <div className="legal-title">
          <h2>Impressum</h2>
        </div>

        <div className="legal-content">
          <h3>Angaben gemäß § 5 DDG</h3>
          <p>
            Projektname: <strong>blue.</strong>
          </p>
          <p>
            Art des Projekts:{' '}
            <strong>Hochschulprojekt</strong>
          </p>
          <p>
            Verantwortlich: <strong>[Placeholder]</strong>
          </p>
          <p>
            Hochschule: <strong>Technische Hochschule Würzburg Schweinfurt</strong>
          </p>
          <p>
            Kontakt: <strong>concept@blue-project.com</strong>
          </p>

          <h3>Hinweis</h3>
          <p>
            Diese Webseite ist ein nicht-kommerzielles Hochschulprojekt und
            dient ausschließlich zu Präsentations- und Lernzwecken. Die Inhalte
            beschreiben ein fiktives Konzept für modulare schwimmende
            Eventplattformen.
          </p>
        </div>
      </section>

      <section className="legal-section" id="datenschutz">
        <div className="legal-title">
          <h2>Datenschutz</h2>
        </div>

        <div className="legal-content">
          <h3>Allgemeine Hinweise</h3>
          <p>
            Diese Datenschutzhinweise beziehen sich auf einen statischen
            Prototyp im Rahmen eines Hochschulprojekts. Die Webseite dient der
            Darstellung eines fiktiven Konzepts.
          </p>

          <h3>Verantwortliche Stelle</h3>
          <p>
            Verantwortlich für dieses Projekt ist:{' '}
            <strong>[Name / Projektgruppe einfügen]</strong>
          </p>

          <h3>Keine echte Datenerhebung im Prototyp</h3>
          <p>
            Der Prototyp verarbeitet keine echten personenbezogenen Daten, sofern
            kein produktiver Backend-Dienst angebunden wird. Das Kontaktformular
            ist aktuell als visuelles Beispiel gedacht und sendet keine
            Nachrichten ab.
          </p>

          <h3>Kontaktformular</h3>
          <p>
            Falls das Kontaktformular später technisch umgesetzt wird, müssen
            Zweck, Umfang und Rechtsgrundlage der Datenverarbeitung ergänzt
            werden.
          </p>

          <h3>Eingebundene Schriftarten und Medien</h3>
          <p>
            Das Projekt kann externe Schriftarten, Icons oder Bildquellen
            verwenden. Für eine echte Veröffentlichung müssen alle externen
            Dienste, Lizenzen und Quellen geprüft und dokumentiert werden.
          </p>

          <h3>Rechte der betroffenen Personen</h3>
          <p>
            Bei einer echten Verarbeitung personenbezogener Daten müssen
            Informationen zu Auskunft, Berichtigung, Löschung, Einschränkung der
            Verarbeitung, Widerspruch und Beschwerderecht ergänzt werden.
          </p>
        </div>
      </section>

      <section className="legal-section" id="credits">
        <div className="legal-title">
          <h2>Credits</h2>
        </div>

        <div className="legal-content">
          <h3>Projekt</h3>
          <p>
            blue. wurde als Hochschulprojekt erstellt. Ziel ist die visuelle und
            technische Ausarbeitung eines fiktiven Webkonzepts für schwimmende
            Eventplattformen.
          </p>

          <h3>Design</h3>
          <p>
            Das visuelle Konzept nutzt eine editorial-brutalistische
            Designsprache mit starken Rastern, großen Typografien,
            kontrastreichen Flächen und Festival-Atmosphäre.
          </p>

          <h3>Schriftarten</h3>
          <p>
            Für das Projekt werden Inter und JetBrains Mono als gestalterische
            Grundlage verwendet.
          </p>

          <h3>Icons und Bildmaterial</h3>
          <p>
            Icons, Stockbilder und Bildplatzhalter dienen der visuellen
            Ausarbeitung des Konzepts. Für eine echte Veröffentlichung müssen
            Bildrechte und Lizenzen final geprüft werden.
          </p>

          <h3>KI-Unterstützung</h3>
          <p>
            Teile der Konzeption, Strukturierung, Textentwicklung und
            Code-Erstellung wurden KI-unterstützt vorbereitet und anschließend
            im Projektkontext geprüft und angepasst.
          </p>
        </div>
      </section>
    </main>
  );
}