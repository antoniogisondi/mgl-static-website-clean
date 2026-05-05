import React from "react";
import { Link, NavLink } from "react-router-dom";
import "./Header.css";

const Header = () => {
    return (
        <header className="site-header">
            <nav className="navbar navbar-expand-lg site-navbar">
                <div className="container-fluid site-nav-container">
                    <Link className="navbar-brand site-brand" to="/">
                        <img
                            src="/img/mgl-consulting-logo.png"
                            alt="MGL Consulting"
                            className="site-logo"
                        />
                    </Link>

                    <button
                        className="navbar-toggler site-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#mainNavbar"
                        aria-controls="mainNavbar"
                        aria-expanded="false"
                        aria-label="Apri menu di navigazione"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <div className="collapse navbar-collapse site-menu" id="mainNavbar">
                        <ul className="navbar-nav ms-auto align-items-lg-center">
                            <li className="nav-item">
                                <NavLink className="nav-link site-link" to="/">
                                    Home
                                </NavLink>
                            </li>

                            <li className="nav-item">
                                <NavLink className="nav-link site-link" to="/servizi">
                                    Servizi
                                </NavLink>
                            </li>

                            <li className="nav-item dropdown">
                                <button
                                    className="nav-link site-link dropdown-toggle site-dropdown-btn"
                                    type="button"
                                    data-bs-toggle="dropdown"
                                    aria-expanded="false"
                                >
                                    Formazione
                                </button>

                                <ul className="dropdown-menu site-dropdown">
                                    <li>
                                        <Link className="dropdown-item" to="/corsi-sicurezza">
                                            Corsi Sicurezza
                                        </Link>
                                    </li>
                                    <li>
                                        <Link className="dropdown-item" to="/corsi-professionalizzanti">
                                            Corsi Professionalizzanti
                                        </Link>
                                    </li>
                                    <li>
                                        <Link className="dropdown-item" to="/eipass">
                                            Certificazioni EIPASS
                                        </Link>
                                    </li>
                                </ul>
                            </li>

                            <li className="nav-item">
                                <NavLink className="nav-link site-link" to="/chi-siamo">
                                    Chi siamo
                                </NavLink>
                            </li>

                            <li className="nav-item">
                                <NavLink className="nav-link site-link" to="/contatti">
                                    Contatti
                                </NavLink>
                            </li>

                            <li className="nav-item site-cta-wrapper">
                                <Link className="site-cta" to="/contatti">
                                    Richiedi consulenza
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
        </header>
    );
};

export default Header;
