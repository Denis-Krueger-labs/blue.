import { teamMembers, projectRoles } from '../data/team';
import { SectionLabel } from '../components/ui/SectionLabel';

export function TeamPage() {
  return (
    <main>
      <section className="page-hero team-hero">
        <SectionLabel>Team</SectionLabel>
        <h1>
          The people behind <span>blue.</span>
        </h1>
        <p className="page-hero-text">
          blue is a university project exploring how modular floating platforms
          could change the future of live events on water.
        </p>
      </section>

      <section className="split-section">
        <div className="section-title-block">
          <h2>Project context</h2>
        </div>

        <div className="section-text-block">
          <p className="big-statement">
            This website presents a fictional concept, built as a design and web
            development prototype for a university project.
          </p>
        </div>
      </section>

      <section className="stack-section">
        <div className="section-intro">
          <SectionLabel>Members</SectionLabel>
          <h2>Expandable by design</h2>
          <p>
            The team section uses reusable cards, so names and roles can be
            added, removed, or changed later without rebuilding the page layout.
          </p>
        </div>

        <div className="team-grid">
          {teamMembers.map((member, index) => (
            <article className="team-card" key={`${member.name}-${member.role}`}>
              <span className="team-number">{String(index + 1).padStart(2, '0')}</span>
              <h3>{member.name}</h3>
              <p className="team-role">{member.role}</p>
              <p className="team-focus">{member.focus}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="split-section">
        <div className="section-title-block">
          <h2>What we worked on</h2>
        </div>

        <div className="location-grid compact-grid">
          {projectRoles.map((role) => (
            <article className="location-card" key={role}>
              {role}
            </article>
          ))}
        </div>
      </section>

      <section className="split-section">
        <div className="section-title-block">
          <h2>What we wanted to explore</h2>
        </div>

        <div className="section-text-block">
          <p className="big-statement">
            How can a website communicate an ambitious future event concept
            without becoming corporate, generic, or unrealistic?
          </p>
        </div>
      </section>

      <section className="cta-section">
        <h2>Want to see the full concept?</h2>
        <div className="button-row center">
          <a href="/concept" className="button button-primary">
            Explore Concept
          </a>
          <a href="/contact" className="button button-secondary">
            Contact blue
          </a>
        </div>
      </section>
    </main>
  );
}