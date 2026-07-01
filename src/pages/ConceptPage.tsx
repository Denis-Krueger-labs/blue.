const problems = [
  {
    number: '01',
    title: 'Urban scarcity',
    text: 'Cities are crowded, expensive, and difficult to expand. Temporary event spaces often struggle to find enough usable land.',
  },
  {
    number: '02',
    title: 'Static infrastructure',
    text: 'Many venues are permanent, while festivals and cultural events are temporary. blue. explores a more flexible alternative.',
  },
];

const capacityItems = [
  ['Small stage', '400 pax'],
  ['Open festival deck', '1200 pax'],
  ['Gallery unit', '150 pax'],
];

const userGroups = [
  {
    icon: '◉',
    title: 'Independent curators',
    text: 'Temporary art and culture formats without needing a permanent gallery or indoor venue.',
  },
  {
    icon: '▣',
    title: 'Event organizers',
    text: 'Festival grounds that can expand onto water when the shore itself is not enough.',
  },
  {
    icon: '△',
    title: 'Universities',
    text: 'Student showcases, research installations, or temporary pavilions near waterfront campuses.',
  },
  {
    icon: '✦',
    title: 'Pop-up concepts',
    text: 'Experimental food, music, design, or nightlife experiences that use the city’s water as part of the story.',
  },
];

export function ConceptPage() {
  return (
    <main>
      <section className="concept-research-hero">
        <div className="concept-research-copy">
          <span className="concept-research-badge">
            University research project // 2026
          </span>

          <h1>Floating event space, without needing more land.</h1>
        </div>

        <div className="concept-water-grid">
          <div className="concept-water-grid-title">
            Water
            <br />
            Grid
          </div>

          <div className="concept-water-grid-logo" aria-hidden="true">
            <img src="/assets/logos/blue-platform-logo.png" alt="" />
          </div>

          <div className="concept-coordinate">
            Coord: 52.3676° N, 4.9041° E
          </div>
        </div>
      </section>

      <section className="concept-problem-grid">
        <div className="concept-problem-label">
          <h2>What problem does blue. solve?</h2>
        </div>

        {problems.map((problem) => (
          <article className="concept-problem-card" key={problem.title}>
            <strong>{problem.number}</strong>
            <h3>{problem.title}</h3>
            <p>{problem.text}</p>
          </article>
        ))}

        <div className="concept-problem-mark">
          <img src="/assets/logos/blue-b-monogram.png" alt="" />
          <span>blue grid logic</span>
        </div>

        <blockquote className="concept-quote-strip">
          “We are reclaiming the unused blue surfaces of our cities to create a
          fluid cultural topography.”
        </blockquote>
      </section>

      <section className="concept-why-water">
        <img
          src="/assets/images/float-dj.jpg"
          alt="Floating stage on dark water at night"
        />

        <div className="concept-why-copy">
          <h2>Why water?</h2>
          <p>
            Water is part of many city identities, but it is usually treated as
            scenery. blue. explores how temporary floating modules could turn
            that surface into event space while keeping the place itself visible.
          </p>
        </div>
      </section>

      <section className="concept-module-potential">
        <div className="concept-module-header">
          <h2>Modular platform potential</h2>
        </div>

        <div className="concept-module-grid">
          <div className="concept-module-main">
            <div className="concept-module-icon">
              <img
                src="/assets/logos/blue-platform-logo.png"
                alt="blue platform logo"
              />
            </div>

            <h3>The Module X-1</h3>

            <p>
              A fictional standard platform unit that can be linked with other
              modules to create stages, walkways, lounges, and temporary event
              areas.
            </p>

            <div className="concept-coupling">
              Standardized coupling system
            </div>
          </div>

          <div className="concept-module-capacity">
            <h4>Capacity examples</h4>

            <ul>
              {capacityItems.map(([label, value]) => (
                <li key={label}>
                  <span>{label}</span>
                  <span>{value}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="concept-module-specs">
            <h4>Concept specs</h4>

            <p>
              Material idea: floating modular frame
              <br />
              Use case: temporary event space
              <br />
              Layout: stage, lounge, walkway
              <br />
              Status: university prototype concept
            </p>

            <div className="concept-grid-ready">
              Grid-
              <br />
              Ready
            </div>
          </div>
        </div>
      </section>

      <section className="concept-users-grid">
        {userGroups.map((group) => (
          <article className="concept-user-card" key={group.title}>
            <span className="concept-user-icon">{group.icon}</span>
            <h3>{group.title}</h3>
            <p>{group.text}</p>
          </article>
        ))}
      </section>

      <section className="concept-ready-strip">
        <div>
          <h2>Ready to float?</h2>
          <p>
            blue. is a student concept for showing how modular floating event
            spaces could work in waterfront cities, festivals, and cultural
            settings.
          </p>
        </div>

        <a href="/platforms">See platforms</a>
      </section>
    </main>
  );
}
