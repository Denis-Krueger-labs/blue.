import { useState } from 'react';
import { teamMembers } from '../data/team';

const explorationTopics = [
  {
    label: '01 / Structural clarity',
    text: 'Testing how a strict grid can still feel flexible, expressive, and alive.',
  },
  {
    label: '02 / Festival identity',
    text: 'Building a visual language between academic presentation, waterfront events, and poster culture.',
  },
  {
    label: '03 / Human scale',
    text: 'Showing that even a technical concept needs people, atmosphere, and a clear story.',
  },
];

const membersPerPage = 4;

export function TeamPage() {
  const [pageIndex, setPageIndex] = useState(0);

  const totalPages = Math.ceil(teamMembers.length / membersPerPage);

  const visibleMembers = teamMembers.slice(
    pageIndex * membersPerPage,
    pageIndex * membersPerPage + membersPerPage,
  );

  function showPreviousMembers() {
    setPageIndex((currentPage) =>
      currentPage === 0 ? totalPages - 1 : currentPage - 1,
    );
  }

  function showNextMembers() {
    setPageIndex((currentPage) =>
      currentPage === totalPages - 1 ? 0 : currentPage + 1,
    );
  }

  return (
    <main>
      <section className="team-command-hero">
        <div className="team-hero-main">
          <p className="eyebrow">About the collective</p>
          <h1>
            The people behind <span>blue.</span>
          </h1>
        </div>

        <div className="team-hero-side">
          <p>EST. 2026</p>

          <img
            src="/assets/logos/blue-platform-logo.png"
            alt="blue platform logo"
            className="team-hero-logo"
          />

          <span>
            Experimental digital architecture for modular floating event
            spaces.
          </span>
        </div>
      </section>

      <section className="team-intro-grid">
        <div className="team-intro-title">
          <h2>
            A university <br />
            project.
          </h2>
        </div>

        <div className="team-intro-copy">
          <p>
            blue. started as a concept for modular floating stages and event
            spaces. The project explores how a website can make a fictional
            idea feel structured, atmospheric, and presentation-ready.
          </p>

          <p>
            The visual direction combines hard grids, editorial brutalism,
            waterfront imagery, and festival energy. The result should feel less
            like a corporate brochure and more like an experimental concept
            archive.
          </p>
        </div>
      </section>

      <section className="team-carousel-section">
        <div className="team-carousel-header">
          <div>
            <p className="eyebrow">The core collective</p>
            <h2>Team members</h2>
          </div>

          <div className="team-carousel-controls">
            <button type="button" onClick={showPreviousMembers}>
              ← Prev
            </button>
            <span>
              {String(pageIndex + 1).padStart(2, '0')} /{' '}
              {String(totalPages).padStart(2, '0')}
            </span>
            <button type="button" onClick={showNextMembers}>
              Next →
            </button>
          </div>
        </div>

        <div className="team-carousel-window">
          <div className="team-carousel-track" key={pageIndex}>
            {visibleMembers.map((member, index) => (
              <article
                className="team-slide-card"
                key={`${member.name}-${member.role}`}
              >
                <div className="team-slide-photo">
                  {member.image ? (
                    <img src={member.image} alt={member.name} />
                  ) : (
                    <span>Photo</span>
                  )}
                </div>

                <div className="team-slide-content">
                  <p>{member.role}</p>
                  <h3>{member.name}</h3>
                  <span>
                    {String(pageIndex * membersPerPage + index + 1).padStart(
                      2,
                      '0',
                    )}
                  </span>
                </div>

                <div className="team-slide-focus">
                  <i />
                  <p>{member.focus}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="team-explore-section">
        <div className="team-explore-copy">
          <h2>
            What we <br />
            wanted to <br />
            explore.
          </h2>

          <div className="team-explore-topics">
            {explorationTopics.map((topic) => (
              <article key={topic.label}>
                <h3>{topic.label}</h3>
                <p>{topic.text}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="team-render-panel">
          <img
            src="/assets/logos/blue-platform-logo.png"
            alt=""
            className="team-render-logo"
          />

          <div className="team-render-label">
            <p>Render: platform_v04.blue</p>
          </div>
        </div>
      </section>

      <section className="team-cta-strip">
        <h2>Join the collective.</h2>
        <a href="/contact">Submit project note</a>
      </section>
    </main>
  );
}
