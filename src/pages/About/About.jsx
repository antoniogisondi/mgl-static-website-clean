import React from "react";
import { Link } from "react-router-dom";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import imgTitolare from "/img/titolaredellimpresa.png";
import imgSocio from "/img/sociodellimpresa.png";
import "./About.css";

const AboutUs = () => {
    const team = [
        {
            image: imgTitolare,
            name: "Gisondi Domenico",
            role: "Amministratore Unico",
            description:
                "Responsabile del processo economico-amministrativo e della gestione aziendale.",
        },
        {
            image: imgSocio,
            name: "Matera Grazia",
            role: "Responsabile direzione e servizi formativi",
            description:
                "Si occupa della direzione e dell’erogazione dei servizi formativi.",
        },
    ];

    const values = [
        "Consulenza personalizzata",
        "Formazione costruita sulle esigenze aziendali",
        "Supporto concreto agli adempimenti normativi",
        "Attenzione alla prevenzione e alla cultura della sicurezza",
    ];

    const clients = [
        "Tiberina San Nicola di Melfi",
        "ISCOT Italia S.p.A.",
        "Edison Next Melfi S.p.A.",
        "Travesud S.r.l.",
        "Pintotecno S.r.l.",
        "Vistech S.r.l.",
        "Sabemi S.r.l.",
        "Tecno Costruzioni S.r.l.",
        "Preziosi Food S.p.A.",
    ];

    return (
        <>
            <Header />

            <main className="about-page">
                <section className="about-hero">
                    <div className="about-container">
                        <span className="about-badge">Chi siamo</span>
                        <h1>Una società al fianco delle aziende per sicurezza e formazione</h1>
                        <p>
                            MGL Consulting SRLS supporta imprese, professionisti e luoghi di
                            lavoro nella gestione della sicurezza, della formazione e degli
                            adempimenti previsti dalla normativa vigente.
                        </p>
                        <Link to="/contatti" className="about-btn-primary">
                            Richiedi una consulenza
                        </Link>
                    </div>
                </section>

                <section className="about-intro">
                    <div className="about-container about-intro-grid">
                        <div>
                            <span className="about-kicker">La nostra identità</span>
                            <h2>Consulenza tecnica, formazione e supporto operativo</h2>
                        </div>

                        <div>
                            <p>
                                La nostra missione è aiutare le aziende a lavorare in modo più
                                sicuro, organizzato e conforme agli obblighi di legge. Offriamo
                                servizi di consulenza, valutazione dei rischi, redazione
                                documentale, formazione e aggiornamento professionale.
                            </p>
                            <p>
                                Ogni intervento viene progettato tenendo conto della realtà
                                aziendale, delle mansioni svolte, delle attrezzature utilizzate e
                                delle specifiche esigenze organizzative.
                            </p>
                        </div>
                    </div>
                </section>

                <section className="about-values">
                    <div className="about-container">
                        <div className="about-heading">
                            <span>Il nostro metodo</span>
                            <h2>Un approccio pratico e personalizzato</h2>
                        </div>

                        <div className="values-grid">
                            {values.map((value) => (
                                <div className="value-card" key={value}>
                                    <span>✓</span>
                                    <p>{value}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="team-section">
                    <div className="about-container">
                        <div className="about-heading">
                            <span>Il team</span>
                            <h2>Persone, competenze e responsabilità</h2>
                        </div>

                        <div className="team-grid">
                            {team.map((person) => (
                                <article className="team-card" key={person.name}>
                                    <img src={person.image} alt={person.name} />
                                    <div>
                                        <h3>{person.name}</h3>
                                        <strong>{person.role}</strong>
                                        <p>{person.description}</p>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="experience-section-new">
                    <div className="about-container experience-grid">
                        <div>
                            <span className="about-kicker">Esperienza</span>
                            <h2>Formazione e consulenza per aziende ed enti</h2>
                            <p>
                                MGL Consulting organizza ed eroga percorsi formativi in materia
                                di sicurezza sul lavoro, aggiornamento professionale e sviluppo
                                delle competenze. La progettazione dei corsi viene costruita in
                                funzione dei fabbisogni formativi e delle caratteristiche dei
                                destinatari.
                            </p>
                        </div>

                        <div className="clients-box">
                            <h3>Alcune realtà seguite</h3>
                            <div className="clients-grid">
                                {clients.map((client) => (
                                    <span key={client}>{client}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                <section className="about-cta">
                    <div className="about-container">
                        <h2>Vuoi capire come possiamo supportare la tua azienda?</h2>
                        <p>
                            Contattaci per una prima valutazione dei servizi più adatti alle
                            tue esigenze.
                        </p>
                        <Link to="/contatti" className="about-btn-primary">
                            Contattaci
                        </Link>
                    </div>
                </section>
            </main>

            <Footer />
        </>
    );
};

export default AboutUs;