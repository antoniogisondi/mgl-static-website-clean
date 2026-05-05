import React from "react";
import { Link } from "react-router-dom";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import "./Services.css";

const Services = () => {
    const services = [
        {
            icon: "📄",
            title: "DVR e valutazione dei rischi",
            text: "Redazione del Documento di Valutazione dei Rischi, analisi delle mansioni, individuazione dei pericoli e definizione delle misure di prevenzione e protezione.",
        },
        {
            icon: "🏗️",
            title: "POS, PSC e sicurezza cantieri",
            text: "Supporto per imprese e committenti nella gestione della sicurezza nei cantieri, con documentazione tecnica e procedure operative.",
        },
        {
            icon: "👷",
            title: "Incarico RSPP esterno",
            text: "Assistenza al datore di lavoro nella gestione degli obblighi di sicurezza, sopralluoghi, aggiornamento documentale e supporto operativo.",
        },
        {
            icon: "🎓",
            title: "Formazione sicurezza",
            text: "Corsi per lavoratori, preposti, dirigenti, datori di lavoro, antincendio, primo soccorso e attrezzature di lavoro.",
        },
        {
            icon: "🚨",
            title: "Piani di emergenza",
            text: "Elaborazione di procedure di emergenza, evacuazione, gestione antincendio, planimetrie e organizzazione delle squadre aziendali.",
        },
        {
            icon: "🥗",
            title: "HACCP e igiene alimentare",
            text: "Consulenza per attività alimentari, manuali HACCP, procedure di autocontrollo, formazione e supporto documentale.",
        },
    ];

    return (
        <div>
            <Header />

            <main className="services-page">
                <section className="services-hero">
                    <div className="services-container">
                        <span className="services-badge">Servizi per aziende e luoghi di lavoro</span>
                        <h1>Consulenza sicurezza, formazione e documentazione aziendale</h1>
                        <p>
                            Affianchiamo imprese, attività commerciali, aziende agricole,
                            cantieri e professionisti nella gestione degli obblighi previsti
                            dalla normativa sulla salute e sicurezza nei luoghi di lavoro.
                        </p>

                        <div className="services-hero-actions">
                            <Link to="/contatti" className="services-btn-primary">
                                Richiedi consulenza
                            </Link>
                            <Link to="/corsi-sicurezza" className="services-btn-secondary">
                                Vedi i corsi sicurezza
                            </Link>
                        </div>
                    </div>
                </section>

                <section className="services-list-section">
                    <div className="services-container">
                        <div className="services-heading">
                            <span>Cosa facciamo</span>
                            <h2>Servizi pensati per rendere la tua azienda più sicura e organizzata</h2>
                            <p>
                                Ogni intervento viene personalizzato in base all’attività svolta,
                                alle mansioni presenti, alle attrezzature utilizzate e ai rischi
                                effettivamente presenti nei luoghi di lavoro.
                            </p>
                        </div>

                        <div className="services-grid">
                            {services.map((service) => (
                                <article className="services-card" key={service.title}>
                                    <div className="services-icon">{service.icon}</div>
                                    <h3>{service.title}</h3>
                                    <p>{service.text}</p>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="services-process">
                    <div className="services-container process-grid">
                        <div>
                            <span className="services-kicker">Metodo di lavoro</span>
                            <h2>Un percorso semplice, chiaro e operativo</h2>
                        </div>

                        <div className="process-steps">
                            <div>
                                <strong>01</strong>
                                <h3>Analisi iniziale</h3>
                                <p>Raccogliamo informazioni su attività, lavoratori, mansioni, ambienti e attrezzature.</p>
                            </div>
                            <div>
                                <strong>02</strong>
                                <h3>Sopralluogo e documenti</h3>
                                <p>Verifichiamo le condizioni operative e predisponiamo documenti e procedure personalizzate.</p>
                            </div>
                            <div>
                                <strong>03</strong>
                                <h3>Formazione e supporto</h3>
                                <p>Organizziamo i corsi necessari e affianchiamo l’azienda negli aggiornamenti successivi.</p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="services-cta">
                    <div className="services-container">
                        <h2>Non sai quali documenti o corsi servono alla tua azienda?</h2>
                        <p>
                            Contattaci: analizziamo la tua situazione e ti indichiamo il percorso più adatto.
                        </p>
                        <Link to="/contatti" className="services-btn-primary">
                            Parla con un consulente
                        </Link>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
};

export default Services;