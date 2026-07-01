import { ImagePanel } from '../components/ui/ImagePanel';
import { InfoCard } from '../components/ui/InfoCard';
import { SectionLabel } from '../components/ui/SectionLabel';
import { images } from '../data/images';

const platformModules = [
  {
    title: 'Stage Platforms',
    text: 'The main event surface for concerts, DJ sets, performances, and waterfront shows.',
  },
  {
    title: 'Lounge / VIP Areas',
    text: 'Floating social zones for guests, artists, sponsors, or quieter festival moments.',
  },
  {
    title: 'Walkways',
    text: 'Connection modules that guide visitors between shore, stage, lounges, and viewing areas.',
  },
  {
    title: 'Backstage Zones',
    text: 'Temporary support spaces for crews, equipment, artists, and production workflows.',
  },
  {
    title: 'Viewing Decks',
    text: 'Open platform areas that turn the water itself into part of the audience experience.',
  },
  {
    title: 'Custom Layouts',
    text: 'Modules can be combined into different shapes depending on the event, location, and crowd flow.',
  },
];

const layoutIdeas = [
  'Main Stage + Walkway',
  'Floating Lounge',
  'Island Festival Deck',
  'Harbor Showcase',
  'Multi-Platform Setup',
  'Waterfront Club Zone',
];

export function PlatformsPage() {
  return (
    <main>
      <section className="page-hero platforms-hero">
        <SectionLabel>Platforms</SectionLabel>
        <h1>
          Modules that turn water into venue <span>space.</span>
        </h1>
        <p className="page-hero-text">
          blue imagines floating platform modules that can be combined into
          stages, lounges, walkways, viewing decks, and event zones.
        </p>
      </section>

      <section className="split-section">
        <div className="section-title-block">
          <h2>Not one stage. A system.</h2>
        </div>

        <div className="section-text-block">
          <p className="big-statement">
            The platform is built from repeatable modules, so every event can
            create a different shape on the water.
          </p>
        </div>
      </section>

      <section className="image-split">
        <ImagePanel
          src={images.platformDetail}
          alt="Close-up of modular floating platform connection pieces"
          label="Module detail / floating platform"
        />
        <ImagePanel
          src={images.construction}
          alt="Floating event platform construction in a harbor"
          label="Waterfront setup / stage structure"
        />
      </section>

      <section className="stack-section">
        <div className="section-intro">
          <SectionLabel>Module types</SectionLabel>
          <h2>Pieces of a floating festival</h2>
          <p>
            Each module has a purpose. Together, they create a temporary venue
            that can adapt to the water, the crowd, and the event idea.
          </p>
        </div>

        <div className="module-grid">
          {platformModules.map((module, index) => (
            <InfoCard
              key={module.title}
              index={`0${index + 1}`}
              title={module.title}
              text={module.text}
            />
          ))}
        </div>
      </section>

      <section className="split-section">
        <div className="section-title-block">
          <h2>Layout ideas</h2>
        </div>

        <div className="location-grid compact-grid">
          {layoutIdeas.map((idea) => (
            <article className="location-card" key={idea}>
              {idea}
            </article>
          ))}
        </div>
      </section>

      <section className="split-section">
        <div className="section-title-block">
          <h2>Designed for events</h2>
        </div>

        <div className="section-text-block">
          <p className="big-statement">
            Stages need access, flow, atmosphere, and safety. The blue concept
            treats the platform as part of the event design, not just a surface.
          </p>
        </div>
      </section>

      <section className="cta-section">
        <h2>From one module to a whole floating venue.</h2>
        <div className="button-row center">
          <a href="/locations" className="button button-primary">
            See Locations
          </a>
          <a href="/contact" className="button button-secondary">
            Start Project
          </a>
        </div>
      </section>
    </main>
  );
}