import { footerNavigation } from '../../data/navigation';
import { Logo } from '../brand/Logo';
import { ThemeToggle } from '../ui/ThemeToggle';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Logo />
          <p>
            A university concept project for modular floating stages and event
            spaces.
          </p>
        </div>

        <nav className="footer-links" aria-label="Footer navigation">
          {footerNavigation.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <ThemeToggle />
      </div>

      <p className="footer-tagline">Where land ends, blue begins.</p>
    </footer>
  );
}
