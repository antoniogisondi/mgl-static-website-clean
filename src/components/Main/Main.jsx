import React from "react";
import { Link } from "react-router-dom";
import "./Main.css";

const guidedChoices = [
    {
        num: "01",
        title: "Consulenza per la mia azienda",
        text: "DVR, RSPP, documentazione e adempimenti obbligatori.",
        link: "/servizi",
    },
    {
        num: "02",
        title: "Devo formare i lavoratori",
        text: "Corsi obbligatori per lavoratori, preposti e dirigenti.",
        link: "/corsi-sicurezza",
    },
    {
        num: "03",
        title: "Voglio iscrivermi a un corso",
        text: "Corsi sicurezza e professionalizzanti in calendario.",
        link: "/corsi-sicurezza",
    },
    {
        num: "04",
        title: "Cerco una certificazione EIPASS",
        text: "Certificazioni informatiche per lavoro, scuola e concorsi.",
        link: "/eipass",
    },
];

const services = [
    {
        num: "01",
        title: "DVR e valutazione dei rischi",
        text: "Redazione del Documento di Valutazione dei Rischi, analisi delle mansioni e definizione delle misure di prevenzione.",
    },
    {
        num: "02",
        title: "POS, PSC e sicurezza cantieri",
        text: "Supporto per imprese e committenti nella gestione della sicurezza nei cantieri, con documentazione tecnica.",
    },
    {
        num: "03",
        title: "Incarico RSPP esterno",
        text: "Assistenza al datore di lavoro nella gestione degli obblighi di sicurezza e aggiornamento documentale.",
    },
    {
        num: "04",
        title: "Formazione sicurezza",
        text: "Corsi per lavoratori, preposti, dirigenti, datori di lavoro, antincendio, primo soccorso e attrezzature.",
    },
    {
        num: "05",
        title: "Piani di emergenza",
        text: "Procedure di emergenza, evacuazione, gestione antincendio e organizzazione delle squadre aziendali.",
    },
    {
        num: "06",
        title: "HACCP e igiene alimentare",
        text: "Manuali HACCP, procedure di autocontrollo, formazione e supporto documentale per attività alimentari.",
    },
];

const courseCategories = [
    {
        tag: "Obbligatorio",
        title: "Formazione lavoratori",
        text: "Corso base e aggiornamento secondo Accordi Stato-Regioni.",
    },
    {
        tag: "Obbligatorio",
        title: "Antincendio e primo soccorso",
        text: "Corsi teorico-pratici per addetti alle emergenze.",
    },
    {
        tag: "Attrezzature",
        title: "Carrelli elevatori",
        text: "Abilitazione all'uso di attrezzature di lavoro.",
    },
    {
        tag: "Ruoli",
        title: "Preposti e dirigenti",
        text: "Formazione specifica per ruoli di responsabilità.",
    },
];

const whyUs = [
    {
        num: "1",
        title: "Unico referente",
        text: "Consulenza e formazione in un solo interlocutore.",
    },
    {
        num: "2",
        title: "Adempimenti gestiti",
        text: "Supporto nella gestione della documentazione obbligatoria.",
    },
    {
        num: "3",
        title: "Formazione su misura",
        text: "Corsi costruiti sulle reali esigenze aziendali.",
    },
    {
        num: "4",
        title: "Assistenza continuativa",
        text: "Supporto prima, durante e dopo consulenza e corsi.",
    },
];

const sectors = [
    "Agricoltura",
    "Edilizia",
    "Industria",
    "Commercio",
    "Studi professionali",
    "Attività alimentari",
    "Pubblica amministrazione",
];

const process = [
    {
        num: "01",
        title: "Analisi iniziale",
        text: "Raccogliamo informazioni su attività, lavoratori, mansioni, ambienti e attrezzature.",
        borderColor: "#c8862a",
    },
    {
        num: "02",
        title: "Sopralluogo e documenti",
        text: "Verifichiamo le condizioni operative e predisponiamo documenti e procedure personalizzate.",
        borderColor: "#e7ddcc",
    },
    {
        num: "03",
        title: "Formazione e supporto",
        text: "Organizziamo i corsi necessari e affianchiamo l'azienda negli aggiornamenti successivi.",
        borderColor: "#e7ddcc",
    },
];

const eipassCourses = [
    { title: "EIPASS 7 Moduli User", price: "da €138", modality: "Online" },
    { title: "EIPASS Standard DigComp 2.2", price: "€198", modality: "Online" },
    { title: "EIPASS LIM", price: "da €138", modality: "Online" },
    { title: "EIPASS Personale ATA", price: "da €138", modality: "Online" },
];

const faqs = [
    {
        q: "Quali corsi sono obbligatori per i lavoratori?",
        a: "Dipendono dal settore e dal ruolo. Ti aiutiamo a individuare i corsi previsti dal D.Lgs. 81/2008 per la tua azienda.",
    },
    {
        q: "I corsi possono essere svolti presso l'azienda?",
        a: "Sì, organizziamo edizioni presso la sede del cliente su richiesta.",
    },
    {
        q: "Come posso conoscere la durata di un corso?",
        a: "Ogni scheda corso riporta durata, modalità e destinatari; puoi anche chiedercelo direttamente.",
    },
    {
        q: "Gli attestati hanno una scadenza?",
        a: "Molti corsi prevedono un aggiornamento periodico secondo la normativa vigente; te lo indichiamo per ogni corso.",
    },
    {
        q: "Come posso richiedere un preventivo?",
        a: "Compila il form contatti indicando il servizio o corso di interesse: ti risponderemo con una proposta.",
    },
    {
        q: "Come posso iscrivermi a una certificazione EIPASS?",
        a: "Scegli la certificazione dalla sezione EIPASS e invia la richiesta dal form dedicato.",
    },
];

const Main = () => {
    return (
        <main className="mgl-home">
            {/* HERO */}
            <section className="mgl-hero">
                <div className="mgl-hero-grid">
                    <div className="mgl-hero-copy">
                        <span className="mgl-hero-badge">
                            Ente di formazione accreditato presso la Regione Basilicata
                        </span>
                        <h1>Sicurezza sul lavoro, formazione e consulenza per la tua azienda</h1>
                        <p>
                            Aiutiamo imprese, datori di lavoro e professionisti a gestire in modo
                            chiaro e concreto gli obblighi in materia di sicurezza, formazione,
                            prevenzione e organizzazione aziendale.
                        </p>
                        <div className="mgl-hero-actions">
                            <Link to="/contatti" className="mgl-btn mgl-btn-gold">
                                Richiedi una consulenza
                            </Link>
                            <Link to="/corsi-sicurezza" className="mgl-btn mgl-btn-ghost">
                                Scopri i corsi
                            </Link>
                        </div>
                    </div>
                    <div className="mgl-hero-card">
                        <h2>Hai bisogno di metterti in regola?</h2>
                        <p>
                            Possiamo aiutarti con DVR, formazione obbligatoria, incarico RSPP,
                            procedure di sicurezza e documentazione aziendale.
                        </p>
                        <ul>
                            <li>
                                <span>—</span>Analisi della situazione aziendale
                            </li>
                            <li>
                                <span>—</span>Documenti personalizzati
                            </li>
                            <li>
                                <span>—</span>Formazione per lavoratori e imprese
                            </li>
                        </ul>
                        <Link to="/contatti" className="mgl-hero-card-link">
                            Parla con un consulente →
                        </Link>
                    </div>
                </div>
            </section>

            {/* TRUST STRIP */}
            <section className="mgl-trust">
                <div className="mgl-trust-grid">
                    <div className="mgl-trust-item">
                        <strong>Dal 2016</strong>
                        <span>al fianco delle imprese</span>
                    </div>
                    <div className="mgl-trust-item">
                        <strong>D.Lgs. 81/2008</strong>
                        <span>consulenza normativa aggiornata</span>
                    </div>
                    <div className="mgl-trust-item">
                        <strong>Ente accreditato</strong>
                        <span>Regione Basilicata</span>
                    </div>
                    <div className="mgl-trust-item">
                        <strong>Su misura</strong>
                        <span>formazione e consulenza aziendale</span>
                    </div>
                </div>
            </section>

            {/* GUIDED CHOICE */}
            <section className="mgl-section" id="scelta">
                <div className="mgl-container">
                    <div className="mgl-heading mgl-heading-center">
                        <span className="mgl-kicker">Da dove vuoi partire?</span>
                        <h2>Trova subito il percorso giusto</h2>
                    </div>
                    <div className="mgl-grid-4">
                        {guidedChoices.map((item) => (
                            <Link key={item.num} to={item.link} className="mgl-choice-card">
                                <div className="mgl-choice-num">{item.num}</div>
                                <h3>{item.title}</h3>
                                <p>{item.text}</p>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* SERVICES */}
            <section className="mgl-section mgl-section-white" id="sicurezza">
                <div className="mgl-container">
                    <div className="mgl-heading">
                        <span className="mgl-kicker">I nostri servizi</span>
                        <h2>Soluzioni concrete per aziende e luoghi di lavoro</h2>
                        <p>
                            Dalla consulenza tecnica alla formazione, affianchiamo le imprese con un
                            approccio pratico, professionale e personalizzato.
                        </p>
                    </div>
                    <div className="mgl-grid-3">
                        {services.map((item) => (
                            <article key={item.num} className="mgl-service-card">
                                <div className="mgl-service-num">{item.num}</div>
                                <h3>{item.title}</h3>
                                <p>{item.text}</p>
                                <Link to="/contatti" className="mgl-arrow-link">
                                    Richiedi informazioni →
                                </Link>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* COURSES */}
            <section className="mgl-section" id="formazione">
                <div className="mgl-container">
                    <div className="mgl-courses-head">
                        <div className="mgl-heading">
                            <span className="mgl-kicker">Formazione</span>
                            <h2>Corsi di sicurezza sul lavoro</h2>
                            <p>
                                Percorsi conformi al D.Lgs. 81/2008 e agli Accordi Stato-Regioni, per
                                lavoratori, preposti, dirigenti e datori di lavoro.
                            </p>
                        </div>
                        <Link to="/corsi-sicurezza" className="mgl-btn mgl-btn-outline">
                            Vedi tutti i corsi
                        </Link>
                    </div>
                    <div className="mgl-grid-4">
                        {courseCategories.map((item) => (
                            <div key={item.title} className="mgl-course-card">
                                <span className="mgl-course-tag">{item.tag}</span>
                                <h3>{item.title}</h3>
                                <p>{item.text}</p>
                                <Link to="/corsi-sicurezza" className="mgl-arrow-link">
                                    Richiedi informazioni →
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* WHY US */}
            <section className="mgl-section mgl-section-dark">
                <div className="mgl-container">
                    <div className="mgl-heading mgl-heading-center">
                        <span className="mgl-kicker mgl-kicker-light">
                            Perché scegliere MGL Consulting
                        </span>
                        <h2>Un unico referente per sicurezza e formazione</h2>
                    </div>
                    <div className="mgl-grid-4">
                        {whyUs.map((item) => (
                            <div key={item.num} className="mgl-why-item">
                                <div className="mgl-why-num">{item.num}</div>
                                <h3>{item.title}</h3>
                                <p>{item.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* SECTORS */}
            <section className="mgl-section mgl-section-tight">
                <div className="mgl-container">
                    <div className="mgl-heading mgl-heading-center">
                        <span className="mgl-kicker">Settori serviti</span>
                        <h2>Esperienza in contesti diversi</h2>
                    </div>
                    <div className="mgl-sectors">
                        {sectors.map((item) => (
                            <span key={item} className="mgl-sector-chip">
                                {item}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            {/* PROCESS */}
            <section className="mgl-section mgl-section-white">
                <div className="mgl-container">
                    <div className="mgl-heading mgl-heading-center">
                        <span className="mgl-kicker">Metodo di lavoro</span>
                        <h2>Un percorso semplice, chiaro e operativo</h2>
                    </div>
                    <div className="mgl-grid-3 mgl-process">
                        {process.map((item) => (
                            <div
                                key={item.num}
                                className="mgl-process-step"
                                style={{ borderLeftColor: item.borderColor }}
                            >
                                <div className="mgl-process-num">{item.num}</div>
                                <h3>{item.title}</h3>
                                <p>{item.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* EIPASS */}
            <section className="mgl-eipass" id="eipass">
                <div className="mgl-eipass-grid">
                    <div className="mgl-eipass-intro">
                        <span className="mgl-kicker mgl-kicker-brown">Certificazioni</span>
                        <h2>EIPASS</h2>
                        <p>
                            Certificazioni informatiche riconosciute, utili per concorsi,
                            graduatorie, ambito scolastico e aggiornamento professionale.
                        </p>
                        <Link to="/eipass" className="mgl-btn mgl-btn-dark">
                            Scopri tutte le certificazioni
                        </Link>
                    </div>
                    <div className="mgl-eipass-cards">
                        {eipassCourses.map((item) => (
                            <div key={item.title} className="mgl-eipass-card">
                                <h3>{item.title}</h3>
                                <p>
                                    {item.price} · {item.modality}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* TESTIMONIALS PLACEHOLDER */}
            <section className="mgl-section">
                <div className="mgl-testimonials">
                    <span className="mgl-kicker">Testimonianze</span>
                    <h2>In arrivo</h2>
                    <p className="mgl-mono">
                        [spazio riservato — verranno pubblicate solo testimonianze autentiche e
                        autorizzate da aziende e corsisti]
                    </p>
                </div>
            </section>

            {/* FAQ */}
            <section className="mgl-section mgl-section-white" id="faq">
                <div className="mgl-faq">
                    <div className="mgl-heading mgl-heading-center">
                        <span className="mgl-kicker">Domande frequenti</span>
                        <h2>FAQ</h2>
                    </div>
                    {faqs.map((item) => (
                        <details key={item.q} className="mgl-faq-item">
                            <summary>{item.q}</summary>
                            <p>{item.a}</p>
                        </details>
                    ))}
                </div>
            </section>

            {/* FINAL CTA */}
            <section className="mgl-final-cta">
                <h2>Non sai quale servizio o corso ti serve?</h2>
                <p>
                    Contattaci: analizziamo la tua situazione e ti indichiamo il percorso più adatto.
                </p>
                <Link to="/contatti" className="mgl-btn mgl-btn-gold">
                    Parla con un consulente
                </Link>
            </section>

            {/* MOBILE BOTTOM BAR */}
            <div className="mgl-mobile-bar">
                <a href="tel:+390972186199" className="mgl-mobile-bar-item">
                    <span className="mgl-dot-round" aria-hidden="true"></span>
                    Chiama
                </a>
                <Link to="/corsi-sicurezza" className="mgl-mobile-bar-item mgl-mobile-bar-mid">
                    <span className="mgl-dot-square" aria-hidden="true"></span>
                    Corsi
                </Link>
                <Link to="/contatti" className="mgl-mobile-bar-item">
                    <span className="mgl-dot-diamond" aria-hidden="true"></span>
                    Info
                </Link>
            </div>
        </main>
    );
};

export default Main;
