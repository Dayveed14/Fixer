import { useState, useRef, useEffect } from "react";
import "./Navbar.css";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "How it works", href: "#how-it-works" },
  { label: "About", href: "#about" },
  { label: "Resources", href: "#resources" },
];

const AVATAR_URL = "https://i.pravatar.cc/40?img=12";

export default function Navbar() {
  const [dropOpen, setDropOpen] = useState(false);
  const dropRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (dropRef.current && !dropRef.current.contains(e.target)) {
        setDropOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleNav = (e, href) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="navbar">
<a href="#home" className="navbar__logo" onClick={(e) => handleNav(e, "#home")}>
  <span className="navbar__logo-icon">⚡</span>
  <span className="navbar__logo-text">fixer</span>
</a>

      <ul className="navbar__links">
        {NAV_LINKS.map((l) => (
          <li key={l.label}>
            <a href={l.href} onClick={(e) => handleNav(e, l.href)} className="navbar__link">
              {l.label}
            </a>
          </li>
        ))}
      </ul>

      <div className="navbar__actions">
        <button className="navbar__cta">Book a call</button>

        <div className="navbar__profile" ref={dropRef}>
          <button
            className="navbar__avatar-btn"
            onClick={() => setDropOpen((v) => !v)}
            aria-expanded={dropOpen}
          >
            <img src={AVATAR_URL} alt="Profile" className="navbar__avatar" />
            <svg className={`navbar__chevron ${dropOpen ? "open" : ""}`} width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M3 5l4 4 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>

          {dropOpen && (
            <div className="navbar__dropdown">
              <div className="navbar__dropdown-header">
                <img src={AVATAR_URL} alt="Profile" className="navbar__dropdown-avatar" />
                <div>
                  <p className="navbar__dropdown-name">Danielle Steve</p>
                  <p className="navbar__dropdown-sub">View profile</p>
                </div>
              </div>
              <div className="navbar__dropdown-divider" />
              <button className="navbar__dropdown-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>
                Settings
              </button>
              <button className="navbar__dropdown-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
                Help
              </button>
              <div className="navbar__dropdown-divider" />
              <button className="navbar__dropdown-item navbar__dropdown-item--signout">Sign out</button>
              <div className="navbar__dropdown-divider" />
              <div className="navbar__dropdown-footer">
                <a href="#">About</a>
                <a href="#">Articles</a>
                <a href="#">Community</a>
                <a href="#">Terms</a>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
