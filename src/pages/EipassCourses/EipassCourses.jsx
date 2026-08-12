import React from 'react';
import { Link } from 'react-router-dom';
import eipassCourses from '../../data/eipass-courses';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import '../CoursesList.css';
import './EipassCourses.css';

function EipassCourses() {
    return (
        <>
            <Header />
            <main className="clist-page eipass-courses-page">
                <section className="clist-hero">
                    <div className="clist-wrap">
                        <span className="clist-badge">Certificazioni informatiche</span>
                        <h1>Corsi e Certificazioni EIPASS</h1>
                        <p>
                            Certificazioni informatiche riconosciute per concorsi, graduatorie,
                            CV e crediti formativi. Percorsi online flessibili, adatti a
                            studenti, docenti e professionisti.
                        </p>
                        <div className="clist-hero-actions">
                            <Link to="/contatti" className="clist-btn-primary">
                                Richiedi informazioni
                            </Link>
                        </div>
                    </div>
                </section>

                <section className="clist-body">
                    <div className="clist-wrap">
                        <div className="clist-heading">
                            <span>Ei-Center autorizzato</span>
                            <h2>Le certificazioni disponibili</h2>
                            <p>
                                Scegli la certificazione più adatta al tuo percorso: ogni corso
                                include materiale didattico ed esame finale online.
                            </p>
                        </div>

                        <div className="clist-grid">
                            {eipassCourses.map((c) => (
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
                                            {c.modality && <span className="clist-chip">💻 {c.modality}</span>}
                                            {c.duration && c.duration !== '–' && (
                                                <span className="clist-chip">⏱️ {c.duration}</span>
                                            )}
                                        </div>
                                        {c.price && <p className="clist-price">{c.price}</p>}
                                        <Link to={`/eipass/${c.slug}`} className="clist-cta">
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
                        <h2>Vuoi certificare le tue competenze digitali?</h2>
                        <p>
                            Contattaci per informazioni su costi, sedi d'esame e modalità di
                            iscrizione ai corsi EIPASS.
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

export default EipassCourses;
