export function NotFoundPage() {
  return (
    <main className="not-found-page">
      <section className="not-found-marquee" aria-hidden="true">
        <div className="not-found-marquee-track">
          <span>Lost module</span>
          <span>///</span>
          <span>404 drift detected</span>
          <span>///</span>
          <span>Return to shore</span>
          <span>///</span>
          <span>Coordinates invalid</span>
          <span>///</span>
          <span>Lost module</span>
          <span>///</span>
          <span>404 drift detected</span>
          <span>///</span>
          <span>Return to shore</span>
          <span>///</span>
          <span>Coordinates invalid</span>
          <span>///</span>
        </div>
      </section>

      <section className="not-found-shell">
        <aside className="not-found-side-rail" aria-hidden="true">
          <span>System status: offline</span>
          <i />
          <span>LAT: 0.353 / LON: 171.984</span>
        </aside>

        <div className="not-found-grid">
          <section className="not-found-headline">
            <span className="not-found-code">ERROR_CODE: 404</span>
            <h1>
              This page <span>drifted</span> away.
            </h1>
            <p>
              The module you are looking for is no longer at these coordinates.
              It may have been relocated, renamed, or never launched.
            </p>
          </section>

          <section className="not-found-hero-image">
            <img
              src="/assets/images/float-party.jpg"
              alt="Waterfront stage at night"
            />
            <span className="not-found-image-label">
              IMG_REF: FLOAT_STRUCT_014
            </span>
          </section>

          <section className="not-found-actions">
            <div className="not-found-action-panel">
              <a href="/" className="not-found-action-link">
                <strong>Return to shore</strong>
                <span aria-hidden="true">→</span>
              </a>

              <a href="/locations" className="not-found-action-link">
                <strong>View locations</strong>
                <span aria-hidden="true">⌖</span>
              </a>

              <div className="not-found-trace">
                <h2>Lost_packet_trace</h2>
                <p>&gt; request_url: /lost-navigation-node</p>
                <p>&gt; referer: null</p>
                <p>&gt; time_stamp: 2026.07.01_404</p>
                <p>&gt; protocol: drift_alpha</p>
              </div>
            </div>

            <div className="not-found-radar">
              <div className="not-found-radar-card">
                <img
                  src="/assets/images/float-harbour.jpg"
                  alt="Harbor event platform viewed from above"
                />
                <div className="not-found-radar-caption">
                  <span>Signal lost</span>
                  <span>Try another route</span>
                </div>
              </div>
            </div>
          </section>
        </div>
      </section>

      <section className="not-found-marquee secondary" aria-hidden="true">
        <div className="not-found-marquee-track">
          <span>blue grid offline</span>
          <span>///</span>
          <span>page not anchored</span>
          <span>///</span>
          <span>follow the current</span>
          <span>///</span>
          <span>blue grid offline</span>
          <span>///</span>
          <span>page not anchored</span>
          <span>///</span>
          <span>follow the current</span>
          <span>///</span>
        </div>
      </section>

      <section className="not-found-bottom-grid">
        <article className="not-found-status-card">
          <span>01 / Signal</span>
          <strong>Missing</strong>
          <p>The requested page is not connected to the current route map.</p>
        </article>

        <article className="not-found-status-card">
          <span>02 / Module</span>
          <strong>Detached</strong>
          <p>The content block may have been moved during prototype iteration.</p>
        </article>

        <article className="not-found-status-card">
          <span>03 / Route</span>
          <strong>Invalid</strong>
          <p>Use the navigation grid to reconnect to an existing page.</p>
        </article>

        <article className="not-found-status-card">
          <span>04 / Recovery</span>
          <strong>Possible</strong>
          <p>Return home, open locations, or start again from the concept page.</p>
        </article>
      </section>
    </main>
  );
}
