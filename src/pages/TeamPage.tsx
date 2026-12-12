import { useMemo, useState } from 'react';
import { ImageSlot } from '../components/ui/ImageSlot';
import { teamMembers, subteams } from '../data/team';
import '../styles/team-photos.css';

export function TeamPage() {
  const [activeImageId, setActiveImageId] = useState(teamMembers[0].imageId);
  const activeMember = useMemo(
    () => teamMembers.find((member) => member.imageId === activeImageId) ?? teamMembers[0],
    [activeImageId],
  );

  return (
    <main className="blue-team-page">
      <section className="team-command-hero">
        <div className="team-hero-main">
          <p className="eyebrow">Über uns</p>
          <h1>Die Menschen hinter <span>blue.</span></h1>
        </div>
        <div className="team-hero-side">
          <p>SEIT 2026</p>
          <img src="/assets/logos/blue-platform-logo.png" alt="blue. Plattformlogo" className="team-hero-logo" />
          <span>Ein Team. Eine Idee. Neue Räume auf dem Wasser.</span>
        </div>
      </section>

      <section className="blue-team-section" aria-labelledby="team-members-title">
        <header className="blue-team-heading">
          <p className="eyebrow">01 / Das Projektteam</p>
          <h2 id="team-members-title">Das Team im Überblick.</h2>
          <p>Fahre mit der Maus über einen Kopf im Gruppenfoto oder tippe darauf, um Porträt und Rolle anzuzeigen.</p>
        </header>

        <div className="blue-team-interactive">
          <div className="blue-team-group-shell">
            <div className="blue-team-main-photo">
              <ImageSlot id="team-12" />
              <div className="blue-team-hotspots">
                {teamMembers.map((member, index) => {
                  const active = member.imageId === activeMember.imageId;
                  return (
                    <button
                      key={member.imageId}
                      type="button"
                      className={`blue-team-hotspot${active ? ' is-active' : ''}`}
                      style={{
                        left: `${member.hotspot.x}%`,
                        top: `${member.hotspot.y}%`,
                        width: `${member.hotspot.width}%`,
                        height: `${member.hotspot.height}%`,
                      }}
                      onMouseEnter={() => setActiveImageId(member.imageId)}
                      onFocus={() => setActiveImageId(member.imageId)}
                      onClick={() => setActiveImageId(member.imageId)}
                      aria-pressed={active}
                      aria-label={`${member.name}: ${member.role}`}
                    >
                      <span className="blue-team-hotspot-number">{String(index + 1).padStart(2, '0')}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <aside className="blue-team-spotlight">
            <div className="blue-team-spotlight-image">
              <ImageSlot id={activeMember.imageId} />
            </div>
            <div className="blue-team-spotlight-copy" aria-live="polite">
              <span className="blue-team-index">Auswahl {String(teamMembers.findIndex((member) => member.imageId === activeMember.imageId) + 1).padStart(2, '0')}</span>
              <h3>{activeMember.name}</h3>
              <p className="blue-team-role">{activeMember.role}</p>
              <p className="blue-team-department">Bereich: {activeMember.department}</p>
              {activeMember.description && <p className="blue-team-note">{activeMember.description}</p>}
            </div>
            <div className="blue-team-quick-select" role="group" aria-label="Teammitglieder auswählen">
              {teamMembers.map((member, index) => {
                const active = member.imageId === activeMember.imageId;
                return (
                  <button
                    key={member.imageId}
                    type="button"
                    className={`blue-team-chip${active ? ' is-active' : ''}`}
                    aria-pressed={active}
                    onMouseEnter={() => setActiveImageId(member.imageId)}
                    onFocus={() => setActiveImageId(member.imageId)}
                    onClick={() => setActiveImageId(member.imageId)}
                  >
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    {member.name}
                  </button>
                );
              })}
            </div>
          </aside>
        </div>
      </section>

      <section className="blue-team-section" aria-labelledby="team-groups-title">
        <header className="blue-team-heading">
          <p className="eyebrow">02 / Unsere Bereiche</p>
          <h2 id="team-groups-title">Drei Teams. Ein Projekt.</h2>
        </header>
        <div className="blue-team-groups">
          {subteams.map((team) => (
            <article className="blue-team-group" key={team.imageId}>
              <div className="blue-team-group-photo"><ImageSlot id={team.imageId} /></div>
              <div className="blue-team-group-copy">
                <h3>{team.title}</h3>
                <p>{teamMembers.filter((member) => member.department === team.title).length} Mitglieder</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="team-cta-strip">
        <h2>Mit uns ins Gespräch kommen.</h2>
        <a href="/contact">Kontakt aufnehmen</a>
      </section>
    </main>
  );
}
