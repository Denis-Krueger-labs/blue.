import { NavLink } from 'react-router-dom';
import { mainNavigation } from '../../data/navigation';
import { Logo } from '../brand/Logo';

export function Navbar() {
  return (
    <header className="site-navbar">
      <NavLink to="/" className="navbar-brand" aria-label="blue homepage">
        <Logo />
      </NavLink>

      <nav className="navbar-links" aria-label="Main navigation">
        {mainNavigation.map((item) => (
          <NavLink
            key={item.href}
            to={item.href}
            end={item.href === '/'}
            className={({ isActive }) => (isActive ? 'active' : undefined)}
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <NavLink className="navbar-cta brutal-btn" to="/contact">
        <span className="brutal-btn-face brutal-btn-static">
          <span className="brutal-btn-text">Start Project</span>
          <span className="brutal-btn-icon" aria-hidden="true">
            →
          </span>
        </span>

        <span className="brutal-btn-face brutal-btn-hover" aria-hidden="true">
          <span className="brutal-btn-marquee">
            <span className="brutal-btn-marquee-half">
              <span className="brutal-btn-text">LET'S TALK</span>
              <span className="brutal-btn-icon">→</span>
            </span>
            <span className="brutal-btn-marquee-half">
              <span className="brutal-btn-text">LET'S TALK</span>
              <span className="brutal-btn-icon">→</span>
            </span>
            <span className="brutal-btn-marquee-half">
              <span className="brutal-btn-text">LET'S TALK</span>
              <span className="brutal-btn-icon">→</span>
            </span>
          </span>
        </span>
      </NavLink>
    </header>
  );
}
