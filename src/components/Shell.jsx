import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { regions } from "../data/content";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setMenuOpen(false), [pathname]);
  return (
    <header className="site-header">
      <Link to="/" className="brand">
        <span className="brand-mark">ا</span>
        <span>
          <b>ATLAS</b>
          <small>PERADABAN ISLAM</small>
        </span>
      </Link>
      <button
        className={`nav-toggle${menuOpen ? " is-open" : ""}`}
        type="button"
        aria-label={menuOpen ? "Tutup navigasi" : "Buka navigasi"}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span />
        <span />
        <span />
      </button>
      <nav
        id="primary-navigation"
        className={`main-nav${menuOpen ? " is-open" : ""}`}
        aria-label="Navigasi utama"
      >
        <NavLink to="/" end>
          Beranda
        </NavLink>
        {regions.map((r) => (
          <NavLink key={r.id} to={`/wilayah/${r.id}`}>
            {r.name}
          </NavLink>
        ))}
        <NavLink to="/about">About</NavLink>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <Link to="/" className="brand">
        <span className="brand-mark">ا</span>
        <span>
          <b>ATLAS</b>
          <small>PERADABAN ISLAM</small>
        </span>
      </Link>
      <p>Menelusuri jejak, menghubungkan peradaban.</p>
      <Link className="footer-about" to="/about">
        Tentang proyek ↗
      </Link>
      <span>© 2026 · Bismillah nilai agama tinggi 🤲</span>
    </footer>
  );
}
