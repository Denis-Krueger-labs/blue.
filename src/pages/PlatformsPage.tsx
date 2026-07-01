const platformModules = [
  {
    title: 'Stage Platforms',
    code: 'MOD-01',
    image: '/assets/images/float-construction.jpg',
    text: 'Heavy-load floating stage modules for concerts, DJ sets, performances, and waterfront shows.',
    action: 'View technical specs',
  },
  {
    title: 'Lounge / VIP Areas',
    code: 'MOD-02',
    image: '/assets/images/float-party.jpg',
    text: 'Social platform zones for guests, artists, sponsors, and quieter festival moments on the water.',
    action: 'Explore layouts',
  },
  {
    title: 'Walkways',
    code: 'MOD-03',
    image: '/assets/images/float-piece-02.jpg',
    text: 'Connection modules that guide visitors between shore, stage, lounges, and viewing areas.',
    action: 'Dimension guide',
  },
  {
    title: 'Backstage Zones',
    code: 'MOD-04',
    image: '/assets/images/float-harbour.jpg',
    text: 'Temporary support spaces for crews, equipment, artists, and production workflows.',
    action: 'Utility specs',
  },
  {
    title: 'Viewing Decks',
    code: 'MOD-05',
    image: '/assets/images/float-dj.jpg',
    text: 'Open platform areas that turn the water itself into part of the audience experience.',
    action: 'Elevation data',
  },
  {
    title: 'Custom Layouts',
    code: 'MOD-XX',
    text: 'Non-standard geometries for specific artistic ideas, unusual locations, and custom event formats.',
    action: 'Consultation',
  },
];

export function PlatformsPage() {
  return (
    <main>
      <section className="platform-command-hero">
        <div className="platform-command-copy">
          <p className="eyebrow">Platforms</p>
          <h1>
            Modules that turn water into venue space
            <span className="coral-dot">.</span>
          </h1>
          <p>
            A university-led exploration into floating event spaces. blue.
            treats the surface of the water as a modular grid for festivals,
            concerts, walkways, lounges, and cultural interventions.
          </p>
        </div>

        <div className="platform-command-meta">
          <span>Project ID: 099-B</span>
          <p>University project / floating event concept</p>
        </div>
      </section>

      <section className="platform-module-grid">
        {platformModules.map((module) => (
          <article className="platform-module-card" key={module.title}>
            <div className="platform-module-main">
              <div className="platform-module-heading">
                <h2>{module.title}</h2>
                <span className="platform-module-code">{module.code}</span>
              </div>

              <div className="platform-module-image">
                {module.image ? (
                  <img src={module.image} alt={`${module.title} module`} />
                ) : (
                  <span className="platform-module-freeform">
                    Free <br />
                    Form
                  </span>
                )}
              </div>

              <p>{module.text}</p>
            </div>

            <div className="platform-module-action">
              <span>{module.action}</span>
              <span aria-hidden="true">→</span>
            </div>
          </article>
        ))}
      </section>

      <section className="platform-integrity-section">
        <div className="platform-integrity-copy">
          <h2>Structural integrity</h2>
          <p>
            The platform concept focuses on stability, visitor flow, safe access
            routes, and modular connection points. In this prototype, the system
            is presented as a visual and spatial concept rather than a finished
            engineering product.
          </p>

          <ul className="platform-integrity-list">
            <li>Modular platform connections</li>
            <li>Flexible event layouts</li>
            <li>Waterfront access planning</li>
          </ul>
        </div>

        <div className="platform-integrity-image">
          <img
            src="/assets/images/float-piece.jpg"
            alt="Close-up of floating platform connection elements"
          />
        </div>
      </section>

      <section className="platform-bottom-cta">
        <h2>
          Build on the blue<span>.</span>
        </h2>

        <div className="platform-cta-actions">
          <a href="/concept">Explore concept</a>
          <a href="/contact">Request project note</a>
        </div>
      </section>
    </main>
  );
}