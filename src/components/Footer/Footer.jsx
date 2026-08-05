import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
    return (
        <footer className="mgl-footer">
            <div className="mgl-footer-top">
                {/* COLONNA 1 */}
                <div className="mgl-footer-brand">
                    <div className="mgl-footer-logo">
                        <img src="/img/mgl-consulting-logo.png" alt="MGL Consulting" />
                    </div>
                    <p>
                        Consulenza sulla sicurezza nei luoghi di lavoro, formazione aziendale
                        e servizi professionali per imprese, cantieri e attività commerciali.
                    </p>
                    <div className="mgl-footer-social">
                        <a
                            href="https://www.facebook.com/profile.php?id=100057573665939"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Facebook
                        </a>
                        <a
                            href="https://www.instagram.com/mglconsultingsrls/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Instagram
                        </a>
                    </div>
                </div>

                {/* COLONNA 2 */}
                <div className="mgl-footer-col">
                    <h4>Azienda</h4>
                    <Link to="/chi-siamo">Chi siamo</Link>
                    <Link to="/servizi">Servizi</Link>
                    <Link to="/contatti">Contatti</Link>
                </div>

                {/* COLONNA 3 */}
                <div className="mgl-footer-col">
                    <h4>Formazione</h4>
                    <Link to="/corsi-sicurezza">Corsi sicurezza</Link>
                    <Link to="/corsi-professionalizzanti">Corsi professionalizzanti</Link>
                    <Link to="/eipass">Certificazioni EIPASS</Link>
                </div>

                {/* COLONNA 4 */}
                <div className="mgl-footer-col mgl-footer-contact">
                    <h4>Contatti</h4>
                    <span>Lavello (PZ)</span>
                    <a href="mailto:info@mglconsultingsrls.it">info@mglconsultingsrls.it</a>
                    <a href="tel:+390972186199">+39 0972 86199</a>
                </div>
            </div>

            <div className="mgl-footer-bottom">
                <p>
                    © 2026 MGL Consulting S.r.l.s. — Tutti i diritti riservati | P.IVA{" "}
                    <span className="mgl-footer-mono">[da confermare]</span>
                </p>
                <div className="mgl-footer-legal">
                    <Link to="/contatti">Privacy Policy</Link>
                    <Link to="/contatti">Cookie Policy</Link>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
