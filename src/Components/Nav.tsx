
import React, { useEffect, useState } from "react";
import { PersonalInfo } from "../data";
import { asset } from "../utils";
import "../Styles/nav.css";

const sections = [
  { id: "projects", label: "Projects", number: "01" },
  { id: "documents", label: "Documentation", number: "02" },
  { id: "about", label: "About", number: "03" },
  { id: "contact", label: "Contact", number: "04" },
];

const Nav: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState(window.location.hash);

  useEffect(() => {
    const update = () => {
      setActive(window.location.hash);
      setMenuOpen(false);
    };

    window.addEventListener("hashchange", update);

    return () =>
      window.removeEventListener("hashchange", update);
  }, []);

  return (
    <header className="art-nav">
      <div className="art-nav-inner">

        <a
          href="#top"
          className="art-nav-brand"
          onClick={() => setMenuOpen(false)}
        >
          <div className="art-nav-wordmark">
            TRIPPY<span>_</span>
          </div>

          <div className="art-nav-caption">
            ANTARA TRIPATHI / PORTFOLIO
          </div>
        </a>

        <button
          className="art-menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-controls="portfolio-navigation"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? "CLOSE ×" : "MENU +"}
        </button>

        <nav
          id="portfolio-navigation"
          aria-label="Main navigation"
          className={`art-nav-links ${menuOpen ? "is-open" : ""}`}
        >

          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className={
                active === `#${section.id}` ||
                (section.id === "projects" &&
                  active.startsWith("#/project/"))
                  ? "art-nav-link is-active"
                  : "art-nav-link"
              }
              onClick={() => setMenuOpen(false)}
            >
              <span className="art-nav-number">
                {section.number}
              </span>

              <span>{section.label}</span>
            </a>
          ))}

          {PersonalInfo.cvUrl && (
            <a
              href={asset(PersonalInfo.cvUrl)}
              target="_blank"
              rel="noopener noreferrer"
              className="art-nav-cv"
            >
              RESUME ↗
            </a>
          )}

        </nav>
      </div>
    </header>
  );
};

export default Nav;
