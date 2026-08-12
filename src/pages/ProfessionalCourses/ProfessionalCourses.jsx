import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import { getProfessionalCourses } from '../../service/apiCourses';
import '../CoursesList.css';
import './ProfessionalCourses.css';

const ProfessionalCourses = () => {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    getProfessionalCourses()
      .then(setCourses)
      .catch((err) => console.error('Errore fetch:', err));
  }, []);

  const handleImgError = (e) => {
    if (!e.target.dataset.fallback) {
      e.target.dataset.fallback = '1';
      e.target.src = '/img/mgl-consulting-logo.png';
      e.target.classList.add('clist-card-media--fallback');
    }
  };

  return (
    <>
      <Header />
      <main className="clist-page professional-courses-page">
        <section className="clist-hero">
          <div className="clist-wrap">
            <span className="clist-badge">Corsi accreditati</span>
            <h1>Corsi Professionalizzanti Accreditati</h1>
            <p>
              Percorsi accreditati dalla Regione Basilicata per sviluppare nuove
              competenze e favorire l'inserimento e il reinserimento nel mondo
              del lavoro.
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
              <span>reSkilling &amp; upSkilling</span>
              <h2>I corsi disponibili</h2>
              <p>
                Consulta i corsi attivi e scarica gli avvisi di selezione per
                candidarti.
              </p>
            </div>

            <div className="clist-grid">
              {Array.isArray(courses) && courses.length > 0 ? (
                courses.map((course) => (
                  <article className="clist-card" key={course._id}>
                    <img
                      className="clist-card-media"
                      src={`${import.meta.env.VITE_API_URL}/${course.image}`}
                      alt={course.title}
                      onError={handleImgError}
                    />
                    <div className="clist-card-body">
                      <h3>{course.title}</h3>
                      <p className="clist-desc">{course.description}</p>
                      <div className="clist-meta">
                        {course.duration && (
                          <span className="clist-chip">⏱️ {course.duration}</span>
                        )}
                      </div>
                      <Link
                        to={`/corsi-professionalizzanti/${course._id}`}
                        className="clist-cta"
                      >
                        Scopri di più
                      </Link>
                    </div>
                  </article>
                ))
              ) : (
                <div className="clist-empty">
                  <h3>Al momento non ci sono corsi disponibili</h3>
                  <p>
                    Torna a trovarci a breve oppure contattaci per informazioni
                    sui prossimi percorsi.
                  </p>
                </div>
              )}
            </div>

            <div className="clist-downloads">
              <div className="clist-download-card">
                <a href="/download/Avviso-di-selezione reSKILLING.pdf" download>
                  📄 Scarica l'avviso per i corsi reSkilling
                </a>
                <p className="clist-download-date">Avviso pubblicato il 02/08/2025</p>
              </div>
              <div className="clist-download-card">
                <a href="/download/Avviso-di-selezione upSKILLING.pdf" download>
                  📄 Scarica l'avviso per i corsi upSkilling
                </a>
                <p className="clist-download-date">Avviso pubblicato il 02/08/2025</p>
              </div>
            </div>
          </div>
        </section>

        <section className="clist-final">
          <div className="clist-wrap">
            <h2>Vuoi partecipare ai corsi accreditati?</h2>
            <p>
              Contattaci per verificare i requisiti di accesso e ricevere
              supporto nella candidatura.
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
};

export default ProfessionalCourses;
