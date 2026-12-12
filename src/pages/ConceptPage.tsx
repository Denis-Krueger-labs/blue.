import { ImageSlot } from '../components/ui/ImageSlot';
import { Link } from 'react-router-dom';
import '../styles/content-cleanup.css';

export function ConceptPage() {
  return (
    <main className="blue-clean-content">
      <section className="blue-clean-hero">
        <p className="eyebrow">Konzept</p>
        {/* Geodätischer Referenzpunkt am Alten Kranen, Würzburg (ETRS89). */}
        <p className="eyebrow" title="Würzburg · Alter Kranen">49.7976° N / 9.9251° E</p>
        <h1>Mehr Erlebnis.<br /><span>Weniger Aufwand.</span></h1>
        <p>blue. verbindet modulare Plattformen mit der Planung von Events auf dem Wasser.</p>
      </section>
      <section className="blue-rework-section blue-clean-split">
        <div className="blue-clean-feature"><ImageSlot id="05" label="Konzept – Eventplattform auf dem Wasser" /></div>
        <div>
          <h2>Raum für dein Event.</h2>
          <p>Ob Hochzeit, Geburtstag, Firmenevent oder öffentliche Veranstaltung: Die Plattform wird passend zum Anlass zusammengestellt.</p>
          <p>Größe und Ausstattung lassen sich individuell wählen. Das Konzept umfasst auch Planung, Logistik, Auf- und Abbau sowie die Abstimmung von Genehmigungen.</p>
          <div className="blue-action-row"><Link className="blue-action" to="/platforms">Plattformen ansehen</Link><Link className="blue-action" to="/leistungen">Leistungen ansehen</Link></div>
        </div>
      </section>
      <section className="blue-rework-section">
        <h2>Dein Event in drei Schritten.</h2>
        <div className="blue-clean-steps">
          <article><span>01</span><h3>Auswählen</h3><p>Veranstaltungsart, Modulanzahl und Zusatzoptionen festlegen.</p></article>
          <article><span>02</span><h3>Anfragen</h3><p>Konfiguration als E-Mail an das Team senden.</p></article>
          <article><span>03</span><h3>Abstimmen</h3><p>Planung, Ausstattung und Kosten gemeinsam klären.</p></article>
        </div>
        <Link className="blue-action primary" to="/projekt">Projekt anfragen →</Link>
      </section>
    </main>
  );
}
