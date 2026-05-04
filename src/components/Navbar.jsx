import { useState, useEffect } from "react";
import "./Navbar.css";
import logo from "../assets/logo.jpeg";
export default function Navbar({ cartCount, onCartOpen, page, setPage }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

useEffect(() => {
  const onScroll = () => {
    // Force scrolled state if not on home, OR if user has scrolled down
    const isScrolled = window.scrollY > 20 || page !== "home";
    setScrolled(isScrolled);
  };

  window.addEventListener("scroll", onScroll);
  onScroll(); // Run once on mount to set initial state

  return () => window.removeEventListener("scroll", onScroll);
}, [page]); // Re-run if the page changes


  const links = ["home", "shop", "about"];

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="navbar-inner">
        {/* Logo */}
      
<button className="navbar-logo" onClick={() => setPage("home")}>
  <img src={logo} alt="Logo" className="navbar-logo-img" />
  <div className="navbar-brand-text">
    <span className="logo-serif">Suiting</span>
    <span className="logo-serif">Studio</span>
  </div>
</button>

        {/* Desktop Links */}
        <ul className="navbar-links">
          {links.map((l) => (
            <li key={l}>
              <button
                className={`nav-link ${page === l ? "active" : ""}`}
                onClick={() => setPage(l)}
              >
                {l.charAt(0).toUpperCase() + l.slice(1)}
              </button>
            </li>
          ))}
        </ul>

        {/* Right Actions */}
        <div className="navbar-actions">
          <button className="cart-btn" onClick={onCartOpen}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 01-8 0"/>
            </svg>
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>
          <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
            <span /><span /><span />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        {links.map((l) => (
          <button
            key={l}
            className={`mobile-link ${page === l ? "active" : ""}`}
            onClick={() => { setPage(l); setMenuOpen(false); }}
          >
            {l.charAt(0).toUpperCase() + l.slice(1)}
          </button>
        ))}
      </div>
    </nav>
  );
}
