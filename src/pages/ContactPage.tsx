import { ImageSlot } from '../components/ui/ImageSlot';
import { Link } from 'react-router-dom';
import { contactEmail } from '../data/contact';
import { CopyButton } from '../components/ui/CopyButton';

export function ContactPage() {
  return (
    <main>
      <section className="contact-command-hero">
        <div><p className="eyebrow">Kontakt</p><h1>Sprich mit <span>blue.</span></h1></div>
      </section>
      <section className="blue-rework-section blue-contact-grid">
        <div>
          <p className="eyebrow">01 / Direktkontakt</p>
          <h2>Direkt per E-Mail.</h2>
          <p>Fragen, Feedback oder Ideen? Schreib uns eine E-Mail.</p>
          <p className="blue-email"><a href={`mailto:${contactEmail}`}>{contactEmail}</a></p>
          <div className="blue-action-row">
            <a className="blue-action primary" href={`mailto:${contactEmail}`}>E-Mail öffnen ↗</a>
            <CopyButton value={contactEmail} label="Adresse kopieren" />
          </div>
        </div>
        <ImageSlot id="27" />
      </section>
      <section className="blue-rework-section">
        <h2>Du planst eine Veranstaltung?</h2>
        <p>Erstelle eine Projektanfrage mit deinen gewünschten Modulen und Zusatzoptionen.</p>
        <Link className="blue-action" to="/projekt">Projekt anfragen →</Link>
      </section>
    </main>
  );
}
