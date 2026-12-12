import { useState } from 'react';
import { ModulePreview } from '../components/ui/ModulePreview';
import { CopyButton } from '../components/ui/CopyButton';
import { contactEmail, createMailto } from '../data/contact';
import { addonOptions, createProjectEmail, eventTypes, isRequestComplete, moduleCounts } from '../data/project';
import type { Addon, EventType, ModuleCount } from '../data/project';

export function ProjectPage() {
  const [eventType, setEventType] = useState<EventType>('Privat');
  const [name, setName] = useState('');
  const [count, setCount] = useState<ModuleCount>(1);
  const [addons, setAddons] = useState<Addon[]>([]);
  const [other, setOther] = useState('');

  const request = { name, eventType, count, addons, other };
  const { subject, body } = createProjectEmail(request);
  const valid = isRequestComplete(request);

  function toggleAddon(addon: Addon, checked: boolean) {
    setAddons((old) => checked ? [...old, addon] : old.filter((item) => item !== addon));
  }

  return (
    <main>
      <section className="platform-command-hero blue-single-hero">
        <div className="platform-command-copy">
          <p className="eyebrow">Projekt anfragen</p>
          <h1>Dein Event. Deine Plattform<span className="coral-dot">.</span></h1>
          <p>Konfiguriere deine Veranstaltung und erstelle eine E-Mail-Anfrage.</p>
        </div>
      </section>

      <section className="blue-rework-section blue-project-grid">
        <div className="blue-config">
          <fieldset>
            <legend>01 / Veranstaltung</legend>
            <div className="blue-radio-row">
              {eventTypes.map((type) => (
                <label key={type}>
                  <input type="radio" name="eventType" checked={eventType === type}
                    onChange={() => setEventType(type)} />
                  {type}
                </label>
              ))}
            </div>
            <label className="blue-field">
              Veranstaltungsname
              <input type="text" value={name} onChange={(e) => setName(e.target.value)}
                maxLength={120} required placeholder="z. B. Sommerfestival" />
            </label>
          </fieldset>

          <fieldset>
            <legend>02 / Größe</legend>
            <p>Wähle die Anzahl der Module. Die Darstellung ist schematisch und nicht maßstabsgetreu.</p>
            <div className="blue-module-options">
              {moduleCounts.map((n) => (
                <label className="blue-module-option" key={n}>
                  <ModulePreview count={n} />
                  <span>
                    <input type="radio" name="modules" checked={count === n} onChange={() => setCount(n)} />
                    {n} {n === 1 ? 'Modul' : 'Module'}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend>03 / Zusatzoptionen</legend>
            <div className="blue-addon-grid">
              {addonOptions.map((addon) => (
                <label key={addon}>
                  <input type="checkbox" checked={addons.includes(addon)}
                    onChange={(e) => toggleAddon(addon, e.target.checked)} />
                  {addon}
                </label>
              ))}
            </div>
            {addons.includes('Sonstiges') && (
              <label className="blue-field">
                Weitere Wünsche
                <textarea rows={4} maxLength={600} required value={other}
                  onChange={(e) => setOther(e.target.value)} placeholder="Welche zusätzliche Ausstattung wird benötigt?" />
              </label>
            )}
          </fieldset>
        </div>

        <aside className="blue-email-preview">
          <p className="eyebrow">04 / E-Mail-Vorschau</p>
          <h2>Deine Projektanfrage</h2>
          <p>Empfänger: <a href={`mailto:${contactEmail}`}>{contactEmail}</a></p>
          <label className="blue-field">Betreff<input readOnly value={subject} /></label>
          <label className="blue-field">Nachricht<textarea readOnly rows={16} value={body} /></label>
          {valid ? (
            <div className="blue-action-row">
              <a className="blue-action primary" href={createMailto(subject, body)}>E-Mail öffnen ↗</a>
              <CopyButton key={subject + body} value={`Betreff: ${subject}\n\n${body}`} label="E-Mail kopieren" />
            </div>
          ) : (
            <p role="status">Bitte ergänze den Veranstaltungsnamen{addons.includes('Sonstiges') ? ' und gegebenenfalls deine weiteren Wünsche' : ''}.</p>
          )}
          <p>Es wird nichts automatisch versendet oder gespeichert. Du sendest die Anfrage selbst über dein E-Mail-Programm.</p>
        </aside>
      </section>
    </main>
  );
}
