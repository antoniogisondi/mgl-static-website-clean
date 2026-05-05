import React from "react";
import { Link } from "react-router-dom";
import logo from "/img/mgl-consulting-logo.png";
import "./Footer.css";

const Footer = () => {
    return (
        <footer className="site-footer">
            <div className="footer-top">
                <div className="footer-container">

                    {/* COLONNA 1 */}
                    <div className="footer-col">
                        <img src={logo} alt="MGL Consulting" className="footer-logo" />

                        <p className="footer-description">
                            Consulenza sulla sicurezza nei luoghi di lavoro, formazione aziendale
                            e servizi professionali per imprese, cantieri e attività commerciali.
                        </p>

                        <div className="footer-social">
                            <a href="https://www.facebook.com/profile.php?id=100057573665939" target="_blank">Facebook</a>
                            <a href="https://www.instagram.com/mglconsultingsrls/" target="_blank">Instagram</a>
                            <a href="#">LinkedIn</a>
                        </div>
                    </div>

                    {/* COLONNA 2 */}
                    <div className="footer-col">
                        <h4>Azienda</h4>
                        <ul>
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/chi-siamo">Chi siamo</Link></li>
                            <li><Link to="/servizi">Servizi</Link></li>
                            <li><Link to="/contatti">Contatti</Link></li>
                        </ul>
                    </div>

                    {/* COLONNA 3 */}
                    <div className="footer-col">
                        <h4>Formazione</h4>
                        <ul>
                            <li><Link to="/corsi-sicurezza">Corsi Sicurezza</Link></li>
                            <li><Link to="/corsi-professionalizzanti">Corsi Professionalizzanti</Link></li>
                            <li><Link to="/eipass">Certificazioni EIPASS</Link></li>
                        </ul>
                    </div>

                    {/* COLONNA 4 */}
                    <div className="footer-col">
                        <h4>Contatti</h4>
                        <ul className="footer-contact">
                            <li>📍 Lavello (PZ)</li>
                            <li>📧 info@mglconsultingsrls.it</li>
                            <li>📞 +39 0972 86199</li>
                        </ul>
                    </div>

                </div>
            </div>

            <div className="footer-bottom">
                <p>
                    © 2026 MGL Consulting SRLS - Tutti i diritti riservati |
                    P.IVA XXXXXXXX |
                    <Link to="#"> Privacy Policy</Link>
                </p>
            </div>
        </footer>
    );
};

export default Footer;