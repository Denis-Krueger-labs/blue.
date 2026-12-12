import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { mainNavigation } from '../../data/navigation';
import { Logo } from '../brand/Logo';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="site-navbar" onKeyDown={(event) => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
        document.getElementById('blue-menu-toggle')?.focus();
      }
    }}>
      <NavLink to="/" className="navbar-brand" aria-label="blue. Startseite" onClick={() => setMenuOpen(false)}>
        <Logo />
      </NavLink>

      <button className="blue-menu-toggle" id="blue-menu-toggle" type="button"
        aria-expanded={menuOpen} aria-controls="blue-main-navigation"
        onClick={() => setMenuOpen((open) => !open)}>
        <span>{menuOpen ? 'Schließen' : 'Menü'}</span><span aria-hidden="true">{menuOpen ? '×' : '☰'}</span>
      </button>
      <nav id="blue-main-navigation" className={`navbar-links${menuOpen ? ' is-open' : ''}`} aria-label="Hauptnavigation">
        {mainNavigation.map((item) => (
          <NavLink
            key={item.href}
            to={item.href}
            end={item.href === '/'}
            onClick={() => setMenuOpen(false)}
            className={({ isActive }) => (isActive ? 'active' : undefined)}
          >
            {item.label}
          </NavLink>
        ))}
        <NavLink className="blue-mobile-project" to="/projekt" onClick={() => setMenuOpen(false)}>Projekt anfragen</NavLink>
      </nav>

      <NavLink className="navbar-cta brutal-btn" to="/projekt" onClick={() => setMenuOpen(false)}>
        <span className="brutal-btn-face brutal-btn-static">
          <span className="brutal-btn-text">Projekt anfragen</span>
          <span className="brutal-btn-icon" aria-hidden="true">
            →
          </span>
        </span>

        <span className="brutal-btn-face brutal-btn-hover" aria-hidden="true">
          <span className="brutal-btn-marquee">
            <span className="brutal-btn-marquee-half">
              <span className="brutal-btn-text">LOS GEHT’S</span>
              <span className="brutal-btn-icon">→</span>
            </span>
            <span className="brutal-btn-marquee-half">
              <span className="brutal-btn-text">LOS GEHT’S</span>
              <span className="brutal-btn-icon">→</span>
            </span>
            <span className="brutal-btn-marquee-half">
              <span className="brutal-btn-text">LOS GEHT’S</span>
              <span className="brutal-btn-icon">→</span>
            </span>
          </span>
        </span>
      </NavLink>
    </header>
  );
}
