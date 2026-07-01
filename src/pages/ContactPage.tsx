import { SectionLabel } from '../components/ui/SectionLabel';

const contactTopics = [
  'Festival concept',
  'Waterfront location',
  'University project',
  'Design feedback',
  'Other',
];

export function ContactPage() {
  return (
    <main>
      <section className="page-hero contact-hero">
        <SectionLabel>Contact</SectionLabel>
        <h1>
          Talk to <span>blue.</span>
        </h1>
        <p className="page-hero-text">
          Have a question about the concept, design, or project idea? Send a
          message to the blue. team.
        </p>
      </section>

      <section className="contact-layout">
        <div className="contact-intro">
          <h2>Start the conversation.</h2>
          <p>
            This contact form is part of the university prototype. It shows how
            users, festival organizers, or project reviewers could reach out to
            blue.
          </p>

          <div className="contact-meta">
            <p>
              <span>Email</span>
              concept@blue-project.com
            </p>
            <p>
              <span>Project</span>
              University Project 2026
            </p>
            <p>
              <span>Status</span>
              Static prototype
            </p>
          </div>
        </div>

        <form className="contact-form">
          <label>
            Name
            <input type="text" name="name" placeholder="Your name" />
          </label>

          <label>
            Email
            <input type="email" name="email" placeholder="your@mail.com" />
          </label>

          <label>
            Interest
            <select name="interest" defaultValue="">
              <option value="" disabled>
                Choose a topic
              </option>
              {contactTopics.map((topic) => (
                <option key={topic} value={topic}>
                  {topic}
                </option>
              ))}
            </select>
          </label>

          <label>
            Message
            <textarea
              name="message"
              rows={6}
              placeholder="Tell us what you want to explore..."
            />
          </label>

          <button className="button button-primary contact-submit" type="button">
            Send Message
          </button>

          <p className="form-note">
            This is a non-functional prototype form. No message is submitted yet.
          </p>
        </form>
      </section>

      <section className="split-section">
        <div className="section-title-block">
          <h2>For project feedback</h2>
        </div>

        <div className="section-text-block">
          <p className="big-statement">
            blue. is open for questions about the idea, visual direction,
            structure, and web implementation.
          </p>
        </div>
      </section>
    </main>
  );
}