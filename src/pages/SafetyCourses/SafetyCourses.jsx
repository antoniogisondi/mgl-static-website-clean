import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import safetyCourses from '../../data/safety-courses';
import '../CoursesList.css';
import './SafetyCourses.css';

function SafetyCourses() {
    return (
        <>
            <Header />
            <main className="clist-page safety-courses-page">
                <section className="clist-hero">
                    <div className="clist-wrap">
                        <span className="clist-badge">Sicurezza sul lavoro</span>
                        <h1>Corsi per la Sicurezza sul Lavoro</h1>
                        <p>
                            Percorsi di formazione conformi al D.Lgs 81/08 per lavoratori,
                            preposti, dirigenti e datori di lavoro: garantiamo ambienti di
                            lavoro sicuri e il pieno rispetto degli obblighi normativi.
                        </p>
                        <div className="clist-hero-actions">
                            <Link to="/contatti" className="clist-btn-primary">
                                Richiedi informazioni
                            </Link>
                            <Link to="/servizi" className="clist-btn-secondary">
                                Vedi i servizi
                            </Link>
                        </div>
                    </div>
                </section>

                <section className="clist-body">
                    <div className="clist-wrap">
                        <div className="clist-heading">
                            <span>Formazione obbligatoria</span>
                            <h2>I nostri corsi principali</h2>
                            <p>
                                Progettiamo ogni corso in base al settore, alle mansioni e al
                                livello di rischio della tua azienda.
                            </p>
                        </div>

                        <div className="clist-grid">
                            {safetyCourses.map((c) => (
                                <article className="clist-card" key={c.slug}>
                                    <img
                                        className="clist-card-media"
                                        src={c.image}
                                        alt={c.title}
                                        onError={(e) => {
                                            if (!e.target.dataset.fallback) {
                                                e.target.dataset.fallback = '1';
                                                e.target.src = '/img/mgl-consulting-logo.png';
                                                e.target.classList.add('clist-card-media--fallback');
                                            }
                                        }}
                                    />
                                    <div className="clist-card-body">
                                        <h3>{c.title}</h3>
                                        <p className="clist-desc">{c.description}</p>
                                        <div className="clist-meta">
                                            {c.modality && <span className="clist-chip">🎓 {c.modality}</span>}
                                            {c.duration && <span className="clist-chip">⏱️ {c.duration}</span>}
                                        </div>
                                        {c.price && <p className="clist-price">{c.price}</p>}
                                        <Link to={`/corsi-sicurezza/${c.slug}`} className="clist-cta">
                                            Dettagli corso
                                        </Link>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="clist-final">
                    <div className="clist-wrap">
                        <h2>Hai bisogno di ulteriori informazioni?</h2>
                        <p>
                            Contattaci per scoprire quale corso è più adatto alle esigenze
                            della tua azienda e ricevere un preventivo personalizzato.
                        </p>
                        <Link to="/contatti" className="clist-btn-primary">
                            Contattaci
                        </Link>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}

export default SafetyCourses;
