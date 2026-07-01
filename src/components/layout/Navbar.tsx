import { mainNavigation } from '../../data/navigation';
import { Logo } from '../brand/Logo';

export function Navbar() {
  return (
    <header className="site-navbar">
      <a href="/" className="navbar-brand" aria-label="blue homepage">
        <Logo />
      </a>

      <nav className="navbar-links" aria-label="Main navigation">
        {mainNavigation.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>

      <a className="navbar-cta" href="/contact">
        Start Project
      </a>
    </header>
  );
}