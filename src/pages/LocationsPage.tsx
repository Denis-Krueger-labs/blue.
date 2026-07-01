import { ImagePanel } from '../components/ui/ImagePanel';
import { InfoCard } from '../components/ui/InfoCard';
import { SectionLabel } from '../components/ui/SectionLabel';
import { images } from '../data/images';

const locationCards = [
  {
    title: 'Los Angeles Coast',
    text: 'A floating stage could extend beach and city festival culture directly onto the Pacific waterfront.',
  },
  {
    title: 'New York Harbor',
    text: 'The skyline becomes part of the show, turning the harbor into a dramatic event backdrop.',
  },
  {
    title: 'Miami Bay',
    text: 'Warm nights, water reflections, music, and nightlife make the bay a natural setting for blue.',
  },
  {
    title: 'Island Nations',
    text: 'In places where land is limited, water can become an additional cultural and event surface.',
  },
  {
    title: 'Lakes',
    text: 'Summer festivals near lakes could use floating platforms for stages, lounges, or viewing decks.',
  },
  {
    title: 'Rivers',
    text: 'Urban rivers could become temporary routes, stages, and gathering points for cultural events.',
  },
  {
    title: 'Festival Waterfronts',
    text: 'Existing festival areas near water could expand without taking over more land.',
  },
  {
    title: 'City Harbors',
    text: 'Harbors already have infrastructure, visibility, and atmosphere, making them strong event locations.',
  },
  {
    title: 'Canal Districts',
    text: 'Historic canal areas could host smaller floating stages, art events, and cultural nights directly on the water.',
  },
];

const useCases = [
  'Music festivals',
  'City culture nights',
  'Temporary waterfront venues',
  'Floating club spaces',
  'Brand activations',
  'Open-air performances',
];

export function LocationsPage() {
  return (
    <main>
      <section className="page-hero locations-hero">
        <SectionLabel>Locations</SectionLabel>
        <h1>
          Anywhere with <span>water.</span>
        </h1>
        <p className="page-hero-text">
          blue is designed for places where water is part of the identity, and
          land is limited, expensive, or simply not enough.
        </p>
      </section>

      <section className="split-section">
        <div className="section-title-block">
          <h2>Water as venue</h2>
        </div>

        <div className="section-text-block">
          <p className="big-statement">
            Every waterfront has its own atmosphere. blue imagines event spaces
            that use water, skyline, coastline, and reflection as part of the
            experience.
          </p>
        </div>
      </section>

      <section className="image-split">
        <ImagePanel
          src={images.harbour}
          alt="Night harbor with floating event area and city lights"
          label="Harbor / skyline / water"
        />
        <ImagePanel
          src={images.party}
          alt="Night waterfront concert with crowd and stage lights"
          label="Waterfront festival atmosphere"
        />
      </section>

      <section className="stack-section">
        <div className="section-intro">
          <SectionLabel>Possible places</SectionLabel>
          <h2>Where blue could happen</h2>
          <p>
            The concept works best where location matters: coastlines, harbors,
            lakes, rivers, and places where the water already shapes the local
            identity.
          </p>
        </div>

        <div className="module-grid">
          {locationCards.map((location, index) => (
            <InfoCard
              key={location.title}
              index={`0${index + 1}`}
              title={location.title}
              text={location.text}
            />
          ))}
        </div>
      </section>

      <section className="split-section">
        <div className="section-title-block">
          <h2>Use cases</h2>
        </div>

        <div className="location-grid compact-grid">
          {useCases.map((useCase) => (
            <article className="location-card" key={useCase}>
              {useCase}
            </article>
          ))}
        </div>
      </section>

      <section className="split-section">
        <div className="section-title-block">
          <h2>Why location matters</h2>
        </div>

        <div className="section-text-block">
          <p className="big-statement">
            A floating stage does not hide the place around it. It frames it.
            The city, the shore, and the water become part of the show.
          </p>
        </div>
      </section>

      <section className="cta-section">
        <h2>Pick a waterfront. Imagine the stage.</h2>
        <div className="button-row center">
          <a href="/concept" className="button button-primary">
            Explore Concept
          </a>
          <a href="/contact" className="button button-secondary">
            Contact blue
          </a>
        </div>
      </section>
    </main>
  );
}