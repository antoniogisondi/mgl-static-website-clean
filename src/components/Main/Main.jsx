import React from "react";
import { Link } from "react-router-dom";
import "./Main.css";

const Main = () => {
    const services = [
        {
            icon: "🛡️",
            title: "Consulenza sicurezza sul lavoro",
            description:
                "Supportiamo aziende, attività commerciali, cantieri e professionisti nella gestione degli adempimenti previsti dal D.Lgs. 81/2008.",
            link: "/servizi",
            cta: "Scopri i servizi",
        },
        {
            icon: "📋",
            title: "DVR, POS, PSC e DUVRI",
            description:
                "Redazione di documenti tecnici, procedure operative e valutazioni dei rischi personalizzate in base alla realtà aziendale.",
            link: "/servizi",
            cta: "Richiedi supporto",
        },
        {
            icon: "🎓",
            title: "Corsi sicurezza sul lavoro",
            description:
                "Formazione per lavoratori, preposti, datori di lavoro, antincendio, primo soccorso e attrezzature di lavoro.",
            link: "/corsi-sicurezza",
            cta: "Vedi i corsi",
        },
        {
            icon: "💻",
            title: "Certificazioni e corsi EIPASS",
            description:
                "Percorsi informatici e certificazioni digitali utili per lavoro, scuola, concorsi e aggiornamento professionale.",
            link: "/eipass",
            cta: "Scopri EIPASS",
        },
    ];

    const stats = [
        { number: "2016", label: "anno di fondazione" },
        { number: "D.Lgs. 81/08", label: "consulenza normativa" },
        { number: "Su misura", label: "formazione aziendale" },
    ];

    return (
        <main className="home-main">
            <section className="home-hero">
                <div className="home-hero-overlay">
                    <div className="home-container hero-grid">
                        <div className="hero-content">
                            <span className="hero-badge">MGL Consulting SRLS</span>

                            <h1>
                                Sicurezza sul lavoro, formazione e consulenza per la tua azienda
                            </h1>

                            <p>
                                Aiutiamo imprese, datori di lavoro e professionisti a gestire in
                                modo chiaro e concreto gli obblighi in materia di sicurezza,
                                formazione, prevenzione e organizzazione aziendale.
                            </p>

                            <div className="hero-actions">
                                <Link to="/contatti" className="btn-primary-custom">
                                    Richiedi una consulenza
                                </Link>
                                <Link to="/corsi-sicurezza" className="btn-secondary-custom">
                                    Scopri i corsi
                                </Link>
                            </div>
                        </div>

                        <div className="hero-card">
                            <h2>Hai bisogno di metterti in regola?</h2>
                            <p>
                                Possiamo aiutarti con DVR, formazione obbligatoria, incarico RSPP,
                                procedure di sicurezza e documentazione aziendale.
                            </p>
                            <ul>
                                <li>Analisi della situazione aziendale</li>
                                <li>Documenti personalizzati</li>
                                <li>Formazione per lavoratori e imprese</li>
                            </ul>
                            <Link to="/contatti" className="hero-card-link">
                                Parla con un consulente →
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <section className="trust-section">
                <div className="home-container trust-grid">
                    {stats.map((item) => (
                        <div className="trust-item" key={item.label}>
                            <strong>{item.number}</strong>
                            <span>{item.label}</span>
                        </div>
                    ))}
                </div>
            </section>

            <section className="home-services">
                <div className="home-container">
                    <div className="section-heading">
                        <span>I nostri servizi</span>
                        <h2>Soluzioni concrete per aziende e luoghi di lavoro</h2>
                        <p>
                            Dalla consulenza tecnica alla formazione, affianchiamo le imprese
                            con un approccio pratico, professionale e personalizzato.
                        </p>
                    </div>

                    <div className="service-grid">
                        {services.map((service) => (
                            <article className="service-card" key={service.title}>
                                <div className="service-icon">{service.icon}</div>
                                <h3>{service.title}</h3>
                                <p>{service.description}</p>
                                <Link to={service.link}>{service.cta} →</Link>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section className="about-preview">
                <div className="home-container about-grid">
                    <div>
                        <span className="section-kicker">Chi siamo</span>
                        <h2>Consulenza professionale, vicina alle esigenze delle imprese</h2>
                    </div>

                    <div>
                        <p>
                            MGL Consulting nasce con l’obiettivo di offrire alle aziende un
                            supporto serio e operativo nella gestione della sicurezza nei
                            luoghi di lavoro e della formazione. Ogni servizio viene costruito
                            tenendo conto della realtà aziendale, delle mansioni presenti, dei
                            rischi specifici e degli obblighi normativi applicabili.
                        </p>

                        <Link to="/chi-siamo" className="text-link-custom">
                            Scopri di più su MGL Consulting →
                        </Link>
                    </div>
                </div>
            </section>

            <section className="training-section">
                <div className="home-container training-box">
                    <div>
                        <span className="section-kicker">Formazione</span>
                        <h2>Corsi per sicurezza, lavoro e competenze professionali</h2>
                        <p>
                            Organizziamo percorsi formativi per lavoratori, aziende,
                            professionisti e utenti che vogliono aggiornare o certificare le
                            proprie competenze.
                        </p>
                    </div>

                    <div className="training-actions">
                        <Link to="/corsi-sicurezza" className="btn-primary-custom">
                            Corsi sicurezza
                        </Link>
                        <Link to="/corsi-professionalizzanti" className="btn-outline-custom">
                            Corsi professionalizzanti
                        </Link>
                    </div>
                </div>
            </section>

            <section className="final-cta">
                <div className="home-container">
                    <h2>Vuoi migliorare la sicurezza e la formazione nella tua azienda?</h2>
                    <p>
                        Contattaci per ricevere informazioni sui servizi più adatti alla tua
                        attività.
                    </p>
                    <Link to="/contatti" className="btn-primary-custom">
                        Contattaci ora
                    </Link>
                </div>
            </section>
        </main>
    );
};

export default Main;

