export function LegalPage() {
  return (
    <main className="legal-doc-page">
      <section className="legal-doc-hero">
        <p className="eyebrow">Legal & Documentation</p>
        <h1>
          Impressum. <br />
          & Credits.
        </h1>
      </section>

      <div className="legal-doc-layout">
        <aside className="legal-doc-sidebar">
          <nav aria-label="Documentation sections">
            <a href="#impressum">01. Impressum</a>
            <a href="#datenschutz">02. Datenschutz</a>
            <a href="#credits">03. Credits</a>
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
                  E-Mail: concept@blue-project.com
                  <br />
                  Website: blue. Projektprototype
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
                <strong>Keine echte Datenerhebung im Prototyp:</strong> Das
                Kontaktformular ist aktuell ein visuelles Beispiel. Es sendet
                keine Nachrichten ab und speichert keine personenbezogenen Daten.
              </p>

              <ul>
                <li>Keine produktive Benutzerregistrierung</li>
                <li>Keine Zahlungsabwicklung</li>
                <li>Kein Newsletter-System</li>
                <li>Keine eigene Analysefunktion im Prototyp</li>
              </ul>
            </div>

            <div className="legal-text-block">
              <h3>Kontaktformular</h3>
              <p>
                Falls das Kontaktformular später technisch umgesetzt wird,
                müssen Zweck, Umfang, Rechtsgrundlage und Speicherdauer der
                Datenverarbeitung ergänzt werden.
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
            <h2 className="legal-doc-heading coral">03. Credits</h2>

            <div className="legal-credit-grid">
              <article className="legal-credit-card">
                <h3>UI / UX Design</h3>
                <h4>System.01</h4>
                <p>
                  Editorial Brutalism exploration for an academic web concept
                  about modular floating event spaces.
                </p>
              </article>

              <article className="legal-credit-card">
                <h3>Development</h3>
                <h4>Engine.blue</h4>
                <p>
                  React, TypeScript, Vite and CSS modules created as a static
                  student prototype.
                </p>
              </article>
            </div>

            <div className="legal-assets-box">
              <h3>Photography & Assets</h3>

              <div className="legal-asset-grid">
                <article>
                  <img
                    src="/assets/images/float-dj.jpg"
                    alt="Floating stage and DJ setup on water"
                  />
                  <h4>Floating stage imagery</h4>
                  <p>Event atmosphere and hero visuals.</p>
                </article>

                <article>
                  <img
                    src="/assets/images/float-piece.jpg"
                    alt="Close-up of floating platform modules"
                  />
                  <h4>Platform module imagery</h4>
                  <p>Technical and modular detail visuals.</p>
                </article>

                <article>
                  <img
                    src="/assets/logos/blue-platform-logo.png"
                    alt="blue platform logo"
                  />
                  <h4>Logo & brand assets</h4>
                  <p>blue. platform mark and visual identity.</p>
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
