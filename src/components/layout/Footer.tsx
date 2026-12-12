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
            Ein Hochschulkonzept für modulare schwimmende Bühnen und Veranstaltungsflächen.
          </p>
        </div>

        <nav className="footer-links" aria-label="Fußnavigation">
          {footerNavigation.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <ThemeToggle />
      </div>

      <p className="footer-tagline">Wo das Land endet, beginnt blue.</p>
    </footer>
  );
}
