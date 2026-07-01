const platformPreviewCards = [
  {
    title: 'Modular Platforms',
    image: '/assets/images/float-piece.jpg',
    text: 'Flexible platform pieces for stages, lounges, walkways, and temporary event spaces.',
  },
  {
    title: 'Safe Event Spaces',
    image: '/assets/images/float-construction.jpg',
    text: 'A concept focused on stable layouts, access routes, and clear visitor flow on water.',
  },
  {
    title: 'Flexible Locations',
    image: '/assets/images/float-harbour.jpg',
    text: 'Designed for harbors, lakes, rivers, coastlines, and festival waterfronts.',
  },
];

const processSteps = [
  {
    number: '01',
    title: 'Choose location',
    text: 'Identify the waterway: harbor, lake, river, coast, or waterfront festival area.',
  },
  {
    number: '02',
    title: 'Configure platform',
    text: 'Select the modules needed for stage size, access paths, lounges, viewing areas, and backstage flow.',
  },
  {
    number: '03',
    title: 'Launch event',
    text: 'The floating layout becomes a temporary venue for music, culture, and waterfront experiences.',
  },
];

const locationTilesTop = [
  'Los Angeles Coast',
  'New York Harbor',
  'Miami Bay',
  'Island Nations',
];

const locationTilesBottom = ['Lakes', 'Rivers', 'Festival Waterfronts'];

const matterPoints = [
  'Minimal permanent land footprint.',
  'Flexible layouts for different event formats.',
  'Water, skyline, and reflections become part of the event identity.',
  'Modular concept scales from small cultural formats to larger festival settings.',
];

export function HomePage() {
  return (
    <main>
      <section className="home-liquid-hero">
        <div className="home-liquid-copy">
          <p className="eyebrow">The next stage is liquid</p>

          <h1>
            Turn the <span>water</span> into the main stage.
          </h1>

          <p>
            blue. is a concept for modular floating stages and event spaces that
            bring festivals, concerts, and waterfront events onto the water.
          </p>

          <div className="home-liquid-actions">
            <a href="/concept">Explore concept</a>
            <a href="/platforms">See platforms</a>
          </div>
        </div>

        <div className="home-liquid-visual">
          <img
            src="/assets/images/float-dj.jpg"
            alt="Floating stage with DJ setup on water at night"
          />
        </div>
      </section>

      <div className="home-marquee" aria-hidden="true">
        <div className="home-marquee-track">
          <span>The next stage is liquid</span>
          <span>///</span>
          <span>Where land ends, blue begins</span>
          <span>///</span>
          <span>Floating event systems</span>
          <span>///</span>
          <span>The next stage is liquid</span>
          <span>///</span>
          <span>Where land ends, blue begins</span>
          <span>///</span>
          <span>Floating event systems</span>
          <span>///</span>
        </div>
      </div>

      <section className="home-definition-grid">
        <div className="home-definition-title">
          <h2>What is blue.</h2>
        </div>

        <div className="home-definition-copy">
          <p>
            blue turns water into <span>temporary event space.</span> The
            concept uses modular floating platforms to create stages, lounges,
            walkways, and gathering areas for festivals and waterfront events.
          </p>
        </div>
      </section>

      <section className="home-platform-preview">
        <div className="home-preview-header">
          <h2>Built for festivals on water</h2>
          <p>Modular by structure. Atmospheric by design.</p>
        </div>

        <div className="home-preview-cards">
          {platformPreviewCards.map((card) => (
            <article className="home-preview-card" key={card.title}>
              <div className="home-preview-image">
                <img src={card.image} alt={card.title} />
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
          <h2>How it works</h2>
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

      <section className="home-location-tiles">
        <div className="home-location-header">
          <h2>Where it could happen</h2>
        </div>

        <div className="home-location-grid">
          {locationTilesTop.map((location) => (
            <a href="/locations" className="home-location-tile" key={location}>
              {location}
            </a>
          ))}
        </div>

        <div className="home-location-grid compact">
          {locationTilesBottom.map((location) => (
            <a href="/locations" className="home-location-tile" key={location}>
              {location}
            </a>
          ))}
        </div>
      </section>

      <section className="home-matters-grid">
        <div className="home-matters-label">
          <h2>Why it matters</h2>
        </div>

        <div className="home-matters-copy">
          <h3>Redefining the boundaries of live events.</h3>

          <ul>
            {matterPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="home-final-cta">
        <div className="home-final-cta-content">
          <h2>Ready to imagine your festival on water?</h2>

          <div className="home-final-cta-actions">
            <a href="/contact">Start project</a>
            <a href="/contact">Contact blue</a>
          </div>
        </div>
      </section>
    </main>
  );
}