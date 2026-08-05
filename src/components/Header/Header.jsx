import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import "./Header.css";

const navLinks = [
    { to: "/servizi", label: "Sicurezza sul lavoro" },
    { to: "/corsi-sicurezza", label: "Formazione e corsi" },
    { to: "/eipass", label: "EIPASS" },
    { to: "/chi-siamo", label: "Chi siamo" },
    { to: "/contatti", label: "Contatti" },
];

const Header = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const closeMenu = () => setMenuOpen(false);

    return (
        <header className="mgl-header">
            <div className="mgl-header-inner">
                <Link to="/" className="mgl-header-logo" onClick={closeMenu}>
                    <img src="/img/mgl-consulting-logo.png" alt="MGL Consulting" />
                </Link>

                <nav className="mgl-header-nav" aria-label="Navigazione principale">
                    {navLinks.map((link) => (
                        <NavLink key={link.to} to={link.to} className="mgl-header-navlink">
                            {link.label}
                        </NavLink>
                    ))}
                </nav>

                <div className="mgl-header-actions">
                    <a href="tel:+390972186199" className="mgl-header-phone">
                        <span className="mgl-header-phone-dot" aria-hidden="true"></span>
                        0972 86199
                    </a>
                    <Link to="/contatti" className="mgl-header-cta">
                        Richiedi consulenza
                    </Link>
                </div>

                <button
                    type="button"
                    className="mgl-header-toggle"
                    aria-label={menuOpen ? "Chiudi menu" : "Apri menu"}
                    aria-expanded={menuOpen}
                    aria-controls="mgl-mobile-menu"
                    onClick={() => setMenuOpen((open) => !open)}
                >
                    <span className={`mgl-header-toggle-bars${menuOpen ? " is-open" : ""}`}>
                        <span></span>
                        <span></span>
                        <span></span>
                    </span>
                </button>
            </div>

            <div
                id="mgl-mobile-menu"
                className={`mgl-header-mobile${menuOpen ? " is-open" : ""}`}
            >
                <nav aria-label="Navigazione mobile">
                    {navLinks.map((link) => (
                        <NavLink
                            key={link.to}
                            to={link.to}
                            className="mgl-header-mobile-link"
                            onClick={closeMenu}
                        >
                            {link.label}
                        </NavLink>
                    ))}
                </nav>
                <a
                    href="tel:+390972186199"
                    className="mgl-header-mobile-phone"
                    onClick={closeMenu}
                >
                    <span className="mgl-header-phone-dot" aria-hidden="true"></span>
                    0972 86199
                </a>
                <Link to="/contatti" className="mgl-header-mobile-cta" onClick={closeMenu}>
                    Richiedi consulenza
                </Link>
            </div>
        </header>
    );
};

export default Header;
