import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getProfessionalCoursesById } from '../../service/apiCourses';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import '../CourseDetail.css';
import './DetailsProfessionalCourses.css';

function DetailsProfessionalCourses() {
    const { id } = useParams();
    const [corso, setCorso] = useState(null);
    const [state, setState] = useState('loading'); // loading | ready | error

    useEffect(() => {
        let active = true;
        getProfessionalCoursesById(id)
            .then((data) => {
                if (!active) return;
                setCorso(data);
                setState('ready');
            })
            .catch((error) => {
                console.error('Errore caricamento corso:', error);
                if (active) setState('error');
            });
        return () => {
            active = false;
        };
    }, [id]);

    if (state === 'loading') {
        return (
            <>
                <Header />
                <main className="cdetail-page">
                    <div className="cdetail-wrap cdetail-status">
                        <h1>Caricamento…</h1>
                        <p>Stiamo recuperando le informazioni sul corso.</p>
                    </div>
                </main>
                <Footer />
            </>
        );
    }

    if (state === 'error' || !corso) {
        return (
            <>
                <Header />
                <main className="cdetail-page">
                    <div className="cdetail-wrap cdetail-status">
                        <h1>Corso non disponibile</h1>
                        <p>
                            Non è stato possibile caricare questo corso. Riprova più tardi o
                            contattaci per informazioni.
                        </p>
                        <Link
                            to="/corsi-professionalizzanti"
                            className="cdetail-btn cdetail-btn-primary"
                        >
                            Torna ai corsi
                        </Link>
                    </div>
                </main>
                <Footer />
            </>
        );
    }

    const mailto = `mailto:info@mglconsultingsrls.it?subject=${encodeURIComponent(
        `Informazioni corso: ${corso.title || ''}`
    )}`;
    const whatsappNumber = import.meta.env.VITE_PHONE_NUMBER;
    const program = Array.isArray(corso.program) ? corso.program : [];

    return (
        <>
            <Header />
            <main className="cdetail-page">
                <section className="cdetail-hero">
                    <div className="cdetail-wrap">
                        <Link to="/corsi-professionalizzanti" className="cdetail-back">
                            ← Corsi professionalizzanti
                        </Link>
                        <span className="cdetail-badge">Corso accreditato</span>
                        <h1>{corso.title}</h1>
                        {corso.subtitle && <p className="cdetail-subtitle">{corso.subtitle}</p>}
                        <div className="cdetail-hero-meta">
                            {corso.duration && <span>⏱️ {corso.duration}</span>}
                            {corso.modality && <span>🎓 {corso.modality}</span>}
                        </div>
                    </div>
                </section>

                <section className="cdetail-body">
                    <div className="cdetail-wrap cdetail-grid">
                        <div className="cdetail-main">
                            {corso.image && (
                                <figure className="cdetail-figure">
                                    <img
                                        src={`${import.meta.env.VITE_API_URL}/${corso.image}`}
                                        alt={corso.title}
                                        onError={(e) => {
                                            if (!e.target.dataset.fallback) {
                                                e.target.dataset.fallback = '1';
                                                e.target.src = '/img/mgl-consulting-logo.png';
                                            }
                                        }}
                                    />
                                </figure>
                            )}

                            {corso.description && (
                                <div className="cdetail-block">
                                    <h2>Descrizione del corso</h2>
                                    <p>{corso.description}</p>
                                </div>
                            )}

                            {program.length > 0 && (
                                <div className="cdetail-block">
                                    <h2>Programma del corso</h2>
                                    <ul className="cdetail-program">
                                        {program.map((item) => (
                                            <li key={item}>{item}</li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>

                        <aside className="cdetail-aside">
                            {corso.price && (
                                <>
                                    <div className="cdetail-price">{corso.price}</div>
                                    <span className="cdetail-price-label">Prezzo indicativo</span>
                                </>
                            )}
                            <ul className="cdetail-specs">
                                {corso.duration && (
                                    <li>
                                        <span>Durata</span>
                                        <span>{corso.duration}</span>
                                    </li>
                                )}
                                {corso.modality && (
                                    <li>
                                        <span>Modalità</span>
                                        <span>{corso.modality}</span>
                                    </li>
                                )}
                            </ul>
                            <div className="cdetail-actions">
                                <Link to="/contatti" className="cdetail-btn cdetail-btn-primary">
                                    Candidati / Richiedi info
                                </Link>
                                {whatsappNumber && (
                                    <a
                                        href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                                            `Salve, vorrei informazioni sul corso "${corso.title}"`
                                        )}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="cdetail-btn cdetail-btn-outline"
                                    >
                                        💬 Scrivici su WhatsApp
                                    </a>
                                )}
                                <a href={mailto} className="cdetail-btn cdetail-btn-outline">
                                    Scrivici via email
                                </a>
                            </div>
                            <p className="cdetail-aside-note">
                                Verifichiamo insieme i requisiti di accesso e ti supportiamo nella
                                candidatura.
                            </p>
                        </aside>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}

export default DetailsProfessionalCourses;
