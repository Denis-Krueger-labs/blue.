import { ImageSlot } from '../components/ui/ImageSlot';
import { contactEmail } from '../data/contact';

export function LegalPage() {
  return (
    <main className="legal-doc-page">
      <section className="legal-doc-hero">
        <p className="eyebrow">Rechtliches und Dokumentation</p>
        <h1>
          Impressum. <br />
          & Bildnachweise.
        </h1>
      </section>

      <div className="legal-doc-layout">
        <aside className="legal-doc-sidebar">
          <nav aria-label="Dokumentationsabschnitte">
            <a href="#impressum">01. Impressum</a>
            <a href="#datenschutz">02. Datenschutz</a>
            <a href="#credits">03. Bildnachweise</a>
          </nav>
        </aside>

        <div className="legal-doc-content">
          <section className="legal-doc-section" id="impressum">
            <h2 className="legal-doc-heading light">01. Impressum</h2>

            <div className="legal-imprint-grid">
              <div>
                <h3>Angaben gemäß § 5 DDG</h3>
                <p>
                  <strong>blue.</strong>
                  <br />
                  Hochschulprojekt / Webdesign-Konzept
                  <br />
                  [Name / Projektgruppe einfügen]
                  <br />
                  [Hochschule einfügen]
                  <br />
                  Deutschland
                </p>

                <h3>Vertreten durch</h3>
                <p>[Name / Projektverantwortliche Person einfügen]</p>
              </div>

              <div>
                <h3>Kontakt</h3>
                <p>
                  E-Mail: <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
                  <br />
                  Website: blue. Projektprototyp
                </p>

                <h3>Hinweis zum Projektstatus</h3>
                <p>
                  Diese Website ist ein nicht-kommerzielles Hochschulprojekt.
                  Alle Inhalte beschreiben ein fiktives Konzept für modulare
                  schwimmende Eventflächen.
                </p>
              </div>
            </div>
          </section>

          <section className="legal-doc-section privacy" id="datenschutz">
            <h2 className="legal-doc-heading aqua">02. Datenschutz</h2>

            <div className="legal-text-block">
              <h3>Allgemeine Hinweise</h3>
              <p>
                Diese Datenschutzhinweise beziehen sich auf einen statischen
                Prototyp im Rahmen eines Hochschulprojekts. Die Website dient
                der Darstellung eines fiktiven Konzepts und ist nicht als
                produktiver Dienst gedacht.
              </p>
            </div>

            <div className="legal-data-box">
              <h3>Datenerfassung auf dieser Website</h3>

              <p>
                <strong>Projektkonfigurator:</strong> Eingaben werden lokal im Browser verarbeitet, um eine E-Mail vorzubereiten. Der Konfigurator übermittelt und speichert keine Eingaben auf einem Server.
              </p>

              <ul>
                <li>Keine produktive Benutzerregistrierung</li>
                <li>Keine Zahlungsabwicklung</li>
                <li>Kein Newsletter-System</li>
                <li>Keine eigene Analysefunktion im Prototyp</li>
              </ul>
            </div>

            <div className="legal-text-block">
              <h3>Kontakt per E-Mail</h3>
              <p>
                Eine E-Mail wird erst durch den Nutzer im eigenen E-Mail-Programm versendet. Angaben zur Verarbeitung empfangener E-Mails und zum Hosting müssen vor einer produktiven Veröffentlichung ergänzt werden.
              </p>
            </div>

            <div className="legal-text-block">
              <h3>Externe Medien und Schriftarten</h3>
              <p>
                Für eine echte Veröffentlichung müssen eingebundene Schriftarten,
                Bildquellen, Icons und externe Dienste final geprüft und
                dokumentiert werden.
              </p>
            </div>
          </section>

          <section className="legal-doc-section" id="credits">
            <h2 className="legal-doc-heading coral">03. Bildnachweise</h2>

            <div className="legal-credit-grid">
              <article className="legal-credit-card">
                <h3>UI / UX Design</h3>
                <p>
                  Editorial Brutalism für ein Hochschulkonzept modularer schwimmender Veranstaltungsflächen.
                </p>
              </article>

              <article className="legal-credit-card">
                <h3>Entwicklung</h3>
                <p>
                  Statischer studentischer Prototyp mit React, TypeScript, Vite und CSS.
                </p>
              </article>
            </div>

            <div className="legal-assets-box">
              <h3>Fotos und Gestaltungsmaterial</h3>

              <div className="legal-asset-grid">
                <article>
                  <ImageSlot id="28" />
                  <h4>Bühnenbilder</h4>
                  <p>Veranstaltungsatmosphäre und Titelbilder.</p>
                </article>

                <article>
                  <ImageSlot id="29" />
                  <h4>Plattformbilder</h4>
                  <p>Technische und modulare Detailansichten.</p>
                </article>

                <article>
                  <img
                    src="/assets/logos/blue-platform-logo.png"
                    alt="blue. Plattformlogo"
                  />
                  <h4>Logo und Markenmaterial</h4>
                  <p>Logo und visuelle Identität von blue.</p>
                </article>
              </div>
            </div>

            <div className="legal-text-block ai-note">
              <h3>KI-Unterstützung</h3>
              <p>
                Teile der Konzeption, Strukturierung, Textentwicklung und
                Code-Erstellung wurden KI-unterstützt vorbereitet und im
                Projektkontext geprüft, angepasst und weiterentwickelt.
              </p>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
