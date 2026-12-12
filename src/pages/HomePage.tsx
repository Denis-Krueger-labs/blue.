import { ImageSlot } from '../components/ui/ImageSlot';
import '../styles/home-definition.css';
const platformPreviewCards = [
  {
    title: 'Modulare Plattformen',
    image: '02' as const,
    text: 'Flexible Module für Bühnen, Lounges, Laufwege und Veranstaltungsflächen.',
  },
  {
    title: 'Aufbau vor Ort',
    image: '03' as const,
    text: 'Anlieferung, Montage und Abbau.',
  },
  {
    title: 'Private und öffentliche Events',
    image: '04' as const,
    text: 'Von der Hochzeit bis zum Festival.',
  },
];

const processSteps = [
  {
    number: '01',
    title: 'Veranstaltung planen',
    text: 'Veranstaltungsformat und Rahmenbedingungen festlegen.',
  },
  {
    number: '02',
    title: 'Plattform konfigurieren',
    text: 'Module und Zusatzausstattung passend zur Veranstaltung auswählen.',
  },
  {
    number: '03',
    title: 'Projekt anfragen',
    text: 'Die Konfiguration als E-Mail-Anfrage an das Team weitergeben.',
  },
];

export function HomePage() {
  return (
    <main>
      <section className="home-liquid-hero">
        <div className="home-liquid-copy">
          <p className="eyebrow">Die nächste Bühne schwimmt</p>

          <h1>
            Mach das <span>Wasser</span> zur Bühne.
          </h1>

          <p>
            Schwimmende Plattformen für private Feiern und öffentliche Events.
          </p>

          <div className="home-liquid-actions">
            <a href="/concept">Konzept entdecken</a>
            <a href="/platforms">Plattformen ansehen</a>
          </div>
        </div>

        <div className="home-liquid-visual">
          <ImageSlot id="01" />
        </div>
      </section>

      <div className="home-marquee" aria-hidden="true">
        <div className="home-marquee-track">
          <span>Die nächste Bühne schwimmt</span>
          <span>///</span>
          <span>Wo das Land endet, beginnt blue.</span>
          <span>///</span>
          <span>Veranstaltungen auf dem Wasser</span>
          <span>///</span>
          <span>Die nächste Bühne schwimmt</span>
          <span>///</span>
          <span>Wo das Land endet, beginnt blue.</span>
          <span>///</span>
          <span>Veranstaltungen auf dem Wasser</span>
          <span>///</span>
        </div>
      </div>

      <section className="home-definition-grid">
        <div className="home-definition-title">
          <h2>Was ist blue?</h2>
        </div>

        <div className="home-definition-copy">
          <h3 className="home-definition-headline">
            Neue Räume.<br />
            <span>Auf dem Wasser.</span>
          </h3>
          <p className="home-definition-description">
            Mit modularen, schwimmenden Plattformen entstehen Bühnen, Lounges
            und Treffpunkte – für private Feiern, Konzerte und öffentliche Events.
          </p>
        </div>
      </section>

      <section className="home-platform-preview">
        <div className="home-preview-header">
          <h2>Events auf dem Wasser</h2>
          <p>Privat oder öffentlich.</p>
        </div>

        <div className="home-preview-cards">
          {platformPreviewCards.map((card) => (
            <article className="home-preview-card" key={card.title}>
              <div className="home-preview-image">
                <ImageSlot id={card.image} />
              </div>

              <div className="home-preview-content">
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="home-steps-grid">
        <div className="home-steps-title">
          <h2>So funktioniert es</h2>
        </div>

        <div className="home-steps-list">
          {processSteps.map((step) => (
            <article className="home-step" key={step.title}>
              <div className="home-step-number">{step.number}</div>

              <div className="home-step-content">
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>


      <section className="home-final-cta">
        <div className="home-final-cta-content">
          <h2>Bereit für dein Event?</h2>

          <div className="home-final-cta-actions">
            <a href="/projekt">Projekt anfragen</a>
            <a href="/contact">Kontakt aufnehmen</a>
          </div>
        </div>
      </section>
    </main>
  );
}