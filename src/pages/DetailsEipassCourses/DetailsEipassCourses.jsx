import React from 'react';
import { Link, useParams } from 'react-router-dom';
import eipassCourses from '../../data/eipass-courses';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import '../CourseDetail.css';

function DetailsEipassCourses() {
    const { slug } = useParams();
    const course = eipassCourses.find((c) => c.slug === slug);

    if (!course) {
        return (
            <>
                <Header />
                <main className="cdetail-page">
                    <div className="cdetail-wrap cdetail-status">
                        <h1>Corso non trovato</h1>
                        <p>La certificazione che cerchi non è disponibile o è stata spostata.</p>
                        <Link to="/eipass" className="cdetail-btn cdetail-btn-primary">
                            Torna ai corsi EIPASS
                        </Link>
                    </div>
                </main>
                <Footer />
            </>
        );
    }

    const mailto = `mailto:info@mglconsultingsrls.it?subject=${encodeURIComponent(
        `Informazioni corso: ${course.title}`
    )}`;
    const showDuration = course.duration && course.duration !== '–';

    return (
        <>
            <Header />
            <main className="cdetail-page">
                <section className="cdetail-hero">
                    <div className="cdetail-wrap">
                        <Link to="/eipass" className="cdetail-back">
                            ← Corsi EIPASS
                        </Link>
                        <span className="cdetail-badge">Certificazione EIPASS</span>
                        <h1>{course.title}</h1>
                        <p className="cdetail-subtitle">{course.description}</p>
                        <div className="cdetail-hero-meta">
                            {course.modality && <span>💻 {course.modality}</span>}
                            {showDuration && <span>⏱️ {course.duration}</span>}
                        </div>
                    </div>
                </section>

                <section className="cdetail-body">
                    <div className="cdetail-wrap cdetail-grid">
                        <div className="cdetail-main">
                            <figure className="cdetail-figure">
                                <img
                                    src={course.image}
                                    alt={course.title}
                                    onError={(e) => {
                                        if (!e.target.dataset.fallback) {
                                            e.target.dataset.fallback = '1';
                                            e.target.src = '/img/mgl-consulting-logo.png';
                                        }
                                    }}
                                />
                            </figure>

                            {course.objectives && (
                                <div className="cdetail-block">
                                    <h2>Obiettivi della certificazione</h2>
                                    <p>{course.objectives}</p>
                                </div>
                            )}

                            {course.target && (
                                <div className="cdetail-block">
                                    <h2>A chi è rivolto</h2>
                                    <p>{course.target}</p>
                                </div>
                            )}

                            {Array.isArray(course.program) && course.program.length > 0 && (
                                <div className="cdetail-block">
                                    <h2>Moduli e contenuti</h2>
                                    <ul className="cdetail-program">
                                        {course.program.map((item) => (
                                            <li key={item}>{item}</li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>

                        <aside className="cdetail-aside">
                            {course.price && (
                                <>
                                    <div className="cdetail-price">{course.price}</div>
                                    <span className="cdetail-price-label">Prezzo indicativo</span>
                                </>
                            )}
                            <ul className="cdetail-specs">
                                {showDuration && (
                                    <li>
                                        <span>Durata</span>
                                        <span>{course.duration}</span>
                                    </li>
                                )}
                                {course.modality && (
                                    <li>
                                        <span>Modalità</span>
                                        <span>{course.modality}</span>
                                    </li>
                                )}
                            </ul>
                            <div className="cdetail-actions">
                                <Link to="/contatti" className="cdetail-btn cdetail-btn-primary">
                                    Iscriviti / Richiedi info
                                </Link>
                                <a href={mailto} className="cdetail-btn cdetail-btn-outline">
                                    Scrivici via email
                                </a>
                                <a href="tel:+39097286199" className="cdetail-btn cdetail-btn-outline">
                                    📞 Chiamaci
                                </a>
                            </div>
                            <p className="cdetail-aside-note">
                                Ti ricontattiamo con costi, sedi d'esame e modalità di iscrizione.
                            </p>
                        </aside>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
}

export default DetailsEipassCourses;
