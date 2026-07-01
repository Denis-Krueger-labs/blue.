import { useState } from 'react';

const contactTopics = [
  'Festival concept',
  'Waterfront location',
  'University project',
  'Design feedback',
  'Other',
];

const locationPresets = [
  {
    label: 'Berlin, DE',
    lat: 52.52,
    lon: 13.405,
    x: 56,
    y: 38,
  },
  {
    label: 'Hamburg Harbor',
    lat: 53.5511,
    lon: 9.9937,
    x: 46,
    y: 30,
  },
  {
    label: 'New York Harbor',
    lat: 40.7128,
    lon: -74.006,
    x: 28,
    y: 48,
  },
  {
    label: 'Miami Bay',
    lat: 25.7617,
    lon: -80.1918,
    x: 34,
    y: 67,
  },
];

export function ContactPage() {
  const [selectedLocation, setSelectedLocation] = useState(locationPresets[0]);

  function handleMapClick(event: React.MouseEvent<HTMLButtonElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;

    const lat = 90 - (y / 100) * 180;
    const lon = -180 + (x / 100) * 360;

    setSelectedLocation({
      label: 'Custom Point',
      lat,
      lon,
      x,
      y,
    });
  }

  return (
    <main>
      <section className="contact-command-hero">
        <div>
          <p className="eyebrow">Contact</p>
          <h1>
            Talk to <span>blue.</span>
          </h1>
        </div>

        <div className="contact-availability">
          <p>Available for projects</p>
          <strong>2026</strong>
        </div>
      </section>

      <section className="contact-console">
        <aside className="contact-console-info">
          <div>
            <h2>
              Initiate <br />
              correspondence
            </h2>

            <p>
              blue. is a university concept project for modular floating stages
              and event spaces. Questions, feedback, and project notes can land
              here.
            </p>

            <div className="contact-channel-list">
              <div>
                <span>Direct Channel</span>
                <strong>concept@blue-project.com</strong>
              </div>

              <div>
                <span>Project Type</span>
                <strong>Static prototype</strong>
              </div>

              <div>
                <span>Selected Location</span>
                <strong>{selectedLocation.label}</strong>
              </div>
            </div>
          </div>

          <div className="mini-map-panel">
            <button
              className="mini-map"
              type="button"
              onClick={handleMapClick}
              aria-label="Select a location on the coordinate map"
            >
              <span
                className="map-marker"
                style={{
                  left: `${selectedLocation.x}%`,
                  top: `${selectedLocation.y}%`,
                }}
              />

              <span className="map-scanline" />
              <span className="map-coordinate">
                LAT: {selectedLocation.lat.toFixed(4)} / LON:{' '}
                {selectedLocation.lon.toFixed(4)}
              </span>
            </button>

            <div className="location-presets">
              {locationPresets.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setSelectedLocation(preset)}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>
        </aside>

        <section className="contact-console-form">
          <form className="terminal-form">
            <label>
              <span>Name.01</span>
              <input type="text" name="name" placeholder="Your full name" />
            </label>

            <label>
              <span>Email.02</span>
              <input
                type="email"
                name="email"
                placeholder="email@institution.edu"
              />
            </label>

            <label>
              <span>Interest.03</span>
              <select name="interest" defaultValue="">
                <option value="" disabled>
                  Select area of inquiry
                </option>
                {contactTopics.map((topic) => (
                  <option key={topic} value={topic}>
                    {topic}
                  </option>
                ))}
              </select>
            </label>

            <label className="terminal-message-row">
              <span>Message.04</span>
              <textarea
                name="message"
                rows={7}
                placeholder="Define your project or question..."
              />
            </label>

            <div className="terminal-submit-row">
              <button className="terminal-submit" type="button">
                Send Data <span aria-hidden="true">→</span>
              </button>
            </div>
          </form>

          <div className="terminal-meta">
            <div className="terminal-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>

            <p>
              This is a non-functional prototype form. No message is submitted
              yet.
            </p>
          </div>
        </section>
      </section>

      <section className="contact-anchor-section">
        <div className="contact-anchor-marquee" aria-hidden="true">
          <span>BLUE. FESTIVAL FUTURES</span>
          <span>BLUE. FESTIVAL FUTURES</span>
          <span>BLUE. FESTIVAL FUTURES</span>
        </div>

        <div className="contact-anchor-content">
          <p>Stay experimental.</p>

          <div className="contact-anchor-buttons">
            <a href="mailto:concept@blue-project.com" aria-label="Email blue">
              @
            </a>
            <a href="/concept" aria-label="Open concept page">
              ↗
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}