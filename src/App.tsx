import { PageShell } from './components/layout/PageShell';
import './styles/global.css';

function App() {
  return (
    <PageShell>
      <main>
        <section className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">The next stage is liquid</p>

            <h1>
              Turn the <span>water</span> into the main stage.
            </h1>

            <p className="hero-text">
              blue is a concept for modular floating stages and event spaces
              that bring festivals, concerts, and waterfront events onto the
              water.
            </p>

            <div className="button-row">
              <a href="#concept" className="button button-primary">
                Explore Concept
              </a>
              <a href="#platforms" className="button button-secondary">
                See Platforms
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="grid-overlay" />
          </div>
        </section>
      </main>
    </PageShell>
  );
}

export default App;