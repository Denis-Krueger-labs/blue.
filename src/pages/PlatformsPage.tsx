import { ImageSlot } from '../components/ui/ImageSlot';
import { Link } from 'react-router-dom';
import { ModulePreview } from '../components/ui/ModulePreview';
import { moduleCounts } from '../data/project';
import '../styles/content-cleanup.css';

const technicalImages = [
  { id: '06', title: 'Grundmodul', description: 'Schwimmkörper als Basis der Plattform.' },
  { id: '07', title: 'Verbindung', description: 'Kopplung der Module über Containerecken nach ISO 1161 – als Konzept vorgesehen.' },
  { id: '08', title: 'Aufbauten', description: 'Befestigung zusätzlicher Elemente an der Plattform.' },
  { id: '12', title: 'Aufbau vor Ort', description: 'Anlieferung über das Wasser und Montage am Ufer.' },
] as const;

export function PlatformsPage() {
  return (
    <main className="blue-clean-content">
      <section className="blue-clean-hero">
        <p className="eyebrow">Plattformen</p>
        <h1>Ein Modul.<br /><span>Viele Möglichkeiten.</span></h1>
        <p>Die schwimmenden Module lassen sich zu größeren Flächen verbinden.</p>
      </section>
      <section className="blue-rework-section" aria-labelledby="module-size-title">
        <h2 id="module-size-title">Größe und Fläche</h2>
        <div className="blue-technical-stats">
          <div><strong>25 m</strong><span>Länge</span></div>
          <div><strong>10 m</strong><span>Breite</span></div>
          <div><strong>250 m²</strong><span>Fläche pro Modul</span></div>
        </div>
        <p className="blue-technical-note">Ungefähre Maße aus dem aktuellen Entwurf.</p>
        <div className="blue-module-options">
          {moduleCounts.map((n) => (
            <article className="blue-module-option" key={n}>
              <ModulePreview count={n} />
              <strong>{n} {n === 1 ? 'Modul' : 'Module'}</strong>
              <small>ca. {(n * 250).toLocaleString('de-DE')} m²</small>
            </article>
          ))}
        </div>
        <p className="blue-technical-note">Beispielhafte Anordnungen. Die nutzbare Fläche und zulässige Personenzahl hängen vom Aufbau und der technischen Prüfung ab.</p>
        <Link className="blue-action primary" to="/projekt">Plattform konfigurieren →</Link>
      </section>
      <section className="blue-rework-section" aria-labelledby="technical-title">
        <h2 id="technical-title">Aufbau und Verbindung</h2>
        <div className="blue-clean-card-grid">
          {technicalImages.map(({ id, title, description }) => (
            <article className="blue-clean-card" key={id}>
              <div className="blue-clean-card-image"><ImageSlot id={id} label={`Plattformen – ${title}`} /></div>
              <div className="blue-clean-card-copy"><h3>{title}</h3><p>{description}</p></div>
            </article>
          ))}
        </div>
        <p className="blue-technical-note">Die Plattformen befinden sich im Konzeptstadium. Tragfähigkeit, Verankerung und Sicherheit müssen vor einer Umsetzung geprüft werden.</p>
        <Link className="blue-action" to="/leistungen">Leistungen ansehen →</Link>
      </section>
    </main>
  );
}
