const featuredLocations = [
  {
    title: 'LA Coast',
    coordinates: '34.0522° N, 118.2437° W',
    image: '/assets/images/la-stock.png',
    text: 'A floating stage could extend beach culture, city festivals, and coastal events directly onto the Pacific waterfront.',
    tags: ['Pacific', 'Festival', 'Active'],
  },
  {
    title: 'NY Harbor',
    coordinates: '40.7128° N, 74.0060° W',
    image: '/assets/images/ny-coast.png',
    text: 'The skyline becomes part of the show, turning the harbor into a dramatic event backdrop for floating venues.',
    tags: ['Atlantic', 'Skyline', 'Phase 2'],
  },
];

const compactLocations = [
  {
    title: 'Miami Bay',
    image: '/assets/images/miami-bay.png',
    text: 'Warm nights, water reflections, music, and nightlife make the bay a natural setting for blue.',
    status: 'EST. 2026',
  },
  {
    title: 'Tokyo Port',
    image: '/assets/images/tokyo-port.png',
    text: 'Dense waterfront districts could use modular platforms for temporary cultural and event spaces.',
    status: 'CONCEPT',
  },
  {
    title: 'London Thames',
    image: '/assets/images/london-thames.png',
    text: 'A historical river setting where culture, architecture, and water already shape the city identity.',
    status: 'DEVELOPMENT',
  },
];

export function LocationsPage() {
  return (
    <main>
      <section className="locations-command-hero">
        <div className="locations-hero-copy">
          <p className="eyebrow">Global reach</p>
          <h1>
            Anywhere with <span>water.</span>
          </h1>
          <p>
            blue. is designed for places where water is part of the identity,
            and land is limited, expensive, or simply not enough.
          </p>
        </div>

        <div className="locations-logo-panel">
          <img
            src="/assets/logos/blue-platform-logo.png"
            alt="blue platform logo"
          />
        </div>
      </section>

      <section className="location-showcase-grid">
        {featuredLocations.map((location) => (
          <article className="location-feature-card" key={location.title}>
            <div className="location-feature-image">
              <img src={location.image} alt={`${location.title} waterfront`} />
              <span>{location.coordinates}</span>
            </div>

            <div className="location-feature-content">
              <div className="location-card-title-row">
                <h2>{location.title}</h2>
                <span aria-hidden="true">↗</span>
              </div>

              <p>{location.text}</p>

              <div className="location-tags">
                {location.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          </article>
        ))}

        {compactLocations.map((location) => (
          <article className="location-compact-card" key={location.title}>
            <div className="location-compact-image">
              <img src={location.image} alt={`${location.title} waterfront`} />
            </div>

            <div className="location-compact-content">
              <h2>{location.title}</h2>
              <p>{location.text}</p>
              <strong>{location.status}</strong>
            </div>
          </article>
        ))}
      </section>

      <section className="suggest-location-section">
        <div className="suggest-location-copy">
          <h2>Suggest a location.</h2>
          <p>
            blue. works best where water already shapes the city, the event, or
            the local culture. Suggest a waterfront, harbor, beach, lake, river,
            or island setting.
          </p>

          <form className="suggest-location-form">
            <input
              type="text"
              name="location"
              placeholder="Coordinates or city"
            />
            <button type="button">Request site analysis</button>
          </form>
        </div>

        <div className="location-node-map">
          <div className="location-node-grid" aria-hidden="true" />

          <img
            src="/assets/logos/blue-platform-logo.png"
            alt=""
            className="location-node-logo"
          />

          <div className="location-node-status">
            <span>Live node status</span>
            <div>
              <p>
                <i className="node-dot node-dot-aqua" /> 98 active
              </p>
              <p>
                <i className="node-dot node-dot-coral" /> 12 syncing
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}