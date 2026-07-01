import { InfoCard } from '../components/ui/InfoCard';
import { Marquee } from '../components/ui/Marquee';
import { SectionLabel } from '../components/ui/SectionLabel';

const platformCards = [
  {
    title: 'Modular Platforms',
    text: 'Floating platform modules can be combined into stages, VIP zones, walkways, and event areas.',
  },
  {
    title: 'Safe Event Spaces',
    text: 'The concept includes stable structures, clear access routes, and safety planning for visitors, crews, and equipment.',
  },
  {
    title: 'Flexible Locations',
    text: 'blue could work at harbors, lakes, rivers, island coastlines, and other waterfront festival settings.',
  },
];

const processSteps = [
  {
    title: 'Choose a waterfront',
    text: 'Pick a lake, harbor, coastline, river, or festival location where water becomes part of the event.',
  },
  {
    title: 'Configure the platform',
    text: 'Combine modules for a stage, audience area, backstage zone, lounge, or walkway.',
  },
  {
    title: 'Launch the event',
    text: 'Create a temporary venue on water for music, culture, and shared experiences.',
  },
];

const locations = [
  'Los Angeles Coast',
  'New York Harbor',
  'Miami Bay',
  'Island Nations',
  'Lakes',
  'Rivers',
  'Festival Waterfronts',
];

export function HomePage() {
  return (
    <main>
      <section className="hero-grid">
        <div className="hero-copy">
          <SectionLabel>The next stage is liquid</SectionLabel>

          <h1>
            Turn the <span>water</span> into the main stage.
          </h1>

          <p className="hero-text">
            blue is a concept for modular floating stages and event spaces that
            bring festivals, concerts, and waterfront events onto the water.
          </p>

          <div className="button-row">
            <a href="/concept" className="button button-primary">
              Explore Concept
            </a>
            <a href="/platforms" className="button button-secondary">
              See Platforms
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="grid-overlay" />
        </div>
      </section>

      <Marquee
        items={[
          'The next stage is liquid',
          'Where land ends, blue begins',
          'Floating stages for festival futures',
        ]}
      />

      <section className="split-section" id="concept">
        <div className="section-title-block">
          <h2>What is blue.</h2>
        </div>

        <div className="section-text-block">
          <p className="big-statement">
            blue turns water into{' '}
            <span>temporary event space.</span> The concept uses modular floating
            platforms to create stages, lounges, walkways, and gathering areas
            for festivals and waterfront events.
          </p>
        </div>
      </section>

      <section className="stack-section" id="platforms">
        <div className="section-intro">
          <SectionLabel>Platforms</SectionLabel>
          <h2>Built for festivals on water</h2>
          <p>
            A modular concept for creating flexible event spaces on lakes,
            harbors, rivers, and coastlines.
          </p>
        </div>

        <div className="card-grid">
          {platformCards.map((card) => (
            <InfoCard key={card.title} title={card.title} text={card.text} />
          ))}
        </div>
      </section>

      <section className="split-section" id="how-it-works">
        <div className="section-title-block">
          <h2>How it works</h2>
        </div>

        <div className="process-list">
          {processSteps.map((step, index) => (
            <InfoCard
              key={step.title}
              index={`0${index + 1}`}
              title={step.title}
              text={step.text}
            />
          ))}
        </div>
      </section>

      <section className="stack-section" id="locations">
        <div className="section-intro">
          <SectionLabel>Locations</SectionLabel>
          <h2>Where it could happen</h2>
          <p>
            blue is designed for places where water is part of the identity, and
            land is limited, expensive, or simply not enough.
          </p>
        </div>

        <div className="location-grid">
          {locations.map((location) => (
            <article className="location-card" key={location}>
              {location}
            </article>
          ))}
        </div>
      </section>

      <section className="split-section" id="why-it-matters">
        <div className="section-title-block">
          <h2>Why it matters</h2>
        </div>

        <div className="section-text-block">
          <p className="big-statement">
            Festivals need space, atmosphere, and unforgettable settings. blue
            explores how unused water surfaces could become temporary event
            spaces.
          </p>
        </div>
      </section>

      <section className="cta-section" id="contact">
        <h2>Ready to imagine your festival on water?</h2>
        <div className="button-row center">
          <a href="/contact" className="button button-primary">
            Start Project
          </a>
          <a href="/contact" className="button button-secondary">
            Contact blue
          </a>
        </div>
      </section>
    </main>
  );
}