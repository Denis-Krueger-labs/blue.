import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ImageSlot } from '../components/ui/ImageSlot';
import '../styles/services.css';

const services = [
  { title: 'Planung', description: 'Wir stimmen Aufbau, Ausstattung und Ablauf auf dein Event ab.', image: '16' },
  { title: 'Genehmigungen', description: 'Wir unterstützen dich bei der Abstimmung der notwendigen Genehmigungen.', image: '15' },
  { title: 'Anlieferung', description: 'Transport der Plattformmodule zum Veranstaltungsort.', image: '13' },
  { title: 'Auf- und Abbau', description: 'Montage vor dem Event, Demontage danach.', image: '14' },
  { title: 'Künstler', description: 'Unterstützung bei der Auswahl und Koordination von Künstlern.', image: '17' },
  { title: 'Ausschank', description: 'Planung des Getränkeangebots und der Ausschankbereiche.', image: '18' },
] as const;

export function ServicesPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = services[activeIndex];
  const number = (index: number) => String(index + 1).padStart(2, '0');

  return (
    <main className="blue-services-page">
      <header className="blue-services-hero">
        <p className="eyebrow">Leistungen</p>
        <h1>Mehr Erlebnis.<span>Weniger Aufwand.</span></h1>
        <p className="blue-services-intro">Für private und öffentliche Events.</p>
      </header>

      <section className="blue-services-selector" aria-label="Leistungen entdecken">
        <div className="blue-services-menu" role="group" aria-label="Leistung auswählen">
          {services.map((service, index) => (
            <button
              key={service.image}
              type="button"
              className="blue-services-option"
              aria-pressed={index === activeIndex}
              aria-controls="service-preview"
              onPointerEnter={(event) => {
                if (event.pointerType === 'mouse') setActiveIndex(index);
              }}
              onFocus={() => setActiveIndex(index)}
              onClick={() => setActiveIndex(index)}
            >
              <span className="blue-services-number" aria-hidden="true">{number(index)}</span>
              <span className="blue-services-name">{service.title}</span>
              <span className="blue-services-arrow" aria-hidden="true">→</span>
            </button>
          ))}
        </div>

        <article className="blue-services-preview" id="service-preview" aria-labelledby="service-title">
          <div className="blue-services-image" key={active.image}>
            <ImageSlot id={active.image} />
          </div>
          <div className="blue-services-detail" aria-live="polite" aria-atomic="true">
            <p className="blue-services-detail-number">{number(activeIndex)} / 06</p>
            <h2 id="service-title">{active.title}</h2>
            <p>{active.description}</p>
          </div>
        </article>
      </section>

      <section className="blue-services-cta" aria-label="Projektanfrage">
        <h2>Dein Event auf dem Wasser.</h2>
        <Link className="blue-services-link" to="/projekt">Projekt anfragen <span aria-hidden="true">→</span></Link>
      </section>
    </main>
  );
}
