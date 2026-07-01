import { ImagePanel } from '../components/ui/ImagePanel';
import { InfoCard } from '../components/ui/InfoCard';
import { SectionLabel } from '../components/ui/SectionLabel';
import { images } from '../data/images';

const conceptPoints = [
  {
    title: 'Less land pressure',
    text: 'Festivals often need more space than a location can offer. blue explores how water surfaces could become temporary event areas.',
  },
  {
    title: 'More atmosphere',
    text: 'A stage on water changes the feeling of an event. The surroundings become part of the show, from skyline reflections to open lake views.',
  },
  {
    title: 'Temporary by design',
    text: 'The concept is modular and temporary. Platforms can be imagined as flexible structures that appear for an event and disappear afterwards.',
  },
];

const audiences = [
  'Music festivals',
  'City events',
  'Harbor festivals',
  'Waterfront culture',
  'Island locations',
  'Temporary venues',
];

export function ConceptPage() {
  return (
    <main>
      <section className="page-hero concept-hero">
        <SectionLabel>Concept</SectionLabel>
        <h1>
          Floating event space, without needing more <span>land.</span>
        </h1>
        <p className="page-hero-text">
          blue is a university concept for modular floating stages and event
          spaces. The idea is simple: where land is limited, water can become
          part of the venue.
        </p>
      </section>

      <section className="split-section">
        <div className="section-title-block">
          <h2>The problem</h2>
        </div>

        <div className="section-text-block">
          <p className="big-statement">
            Festivals need space, but the best locations are often already
            full, expensive, protected, or impossible to expand.
          </p>
        </div>
      </section>

      <section className="split-section">
        <div className="section-title-block">
          <h2>The idea</h2>
        </div>

        <div className="section-text-block">
          <p className="big-statement">
            blue imagines floating modular platforms that create temporary
            stages, lounges, walkways, and gathering areas on water.
          </p>
        </div>
      </section>

      <section className="image-split">
        <ImagePanel
          src={images.platformDetailAlt}
          alt="Detailed close-up of floating dock platform elements"
          label="Physical platform idea"
        />
        <ImagePanel
          src={images.party}
          alt="Crowd at a waterfront festival stage at night"
          label="Festival-on-water atmosphere"
        />
      </section>

      <section className="stack-section">
        <div className="section-intro">
          <SectionLabel>Why water?</SectionLabel>
          <h2>Water changes the venue</h2>
          <p>
            A floating event space does not just solve a space problem. It also
            creates a stronger connection between the event, the city, and the
            landscape around it.
          </p>
        </div>

        <div className="card-grid">
          {conceptPoints.map((point) => (
            <InfoCard key={point.title} title={point.title} text={point.text} />
          ))}
        </div>
      </section>

      <section className="split-section">
        <div className="section-title-block">
          <h2>Who could use it?</h2>
        </div>

        <div className="location-grid compact-grid">
          {audiences.map((audience) => (
            <article className="location-card" key={audience}>
              {audience}
            </article>
          ))}
        </div>
      </section>

      <section className="cta-section">
        <h2>One concept. Many waterfront possibilities.</h2>
        <div className="button-row center">
          <a href="/platforms" className="button button-primary">
            See Platforms
          </a>
          <a href="/locations" className="button button-secondary">
            Explore Locations
          </a>
        </div>
      </section>
    </main>
  );
}