import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import './Navbar.css';

const LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/expertise', label: 'Expertise' },
  { to: '/resources', label: 'Resources' },
  { to: '/blog', label: 'Blog' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <Link className="brand" to="/" aria-label="29th Media home">
        <img className="brand-logo" src="/logo.png" alt="29th Media" width="50" height="42" />
      </Link>

      <nav className={`nav-links${open ? ' open' : ''}`} aria-label="Main navigation">
        {LINKS.map(({ to, label, end }) => (
          <NavLink key={to} to={to} end={end} onClick={() => setOpen(false)}>
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="nav-actions">
        <span className="availability"><i></i>Available</span>
        <NavLink className="contact-button" to="/contact">Contact Now</NavLink>
        <button
          className="menu-toggle"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span></span><span></span>
        </button>
      </div>
    </header>
  );
}
