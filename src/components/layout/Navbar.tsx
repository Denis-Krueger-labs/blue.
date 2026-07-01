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

      <NavLink className="navbar-cta" to="/contact">
        Start Project
      </NavLink>
    </header>
  );
}
