import React from 'react'
import eipassCourses from '../../data/eipass-courses'
import { Link } from 'react-router-dom'
import Header from '../../components/Header/Header'
import Footer from '../../components/Footer/Footer'

function EipassCourses() {
    return (
        <>
            <Header/>
            <main className="courses-page">
            <div className="container">
                <h1 className="text-center mb-4">Corsi EIPASS</h1>
                <div className="row">
                {eipassCourses.map((c, idx) => (
                    <div className="col-md-4 mb-4" key={idx}>
                        <div className="card h-100">
                            <img src={c.image} className="card-img-top" alt={c.title} />
                            <div className="card-body d-flex flex-column">
                            <h5 className="card-title">{c.title}</h5>
                            <p className="card-text">{c.description}</p>
                            <p><strong>Prezzo:</strong> {c.price}</p>
                            <p><strong>Modalità:</strong> {c.modality}</p>
                            <Link to={`/eipass/${c.slug}`} className="btn btn-primary mt-auto">Dettagli corso</Link>
                            </div>
                        </div>
                    </div>
                ))}
                </div>
            </div>
            </main>
            <Footer/>
        </>
    )
}

export default EipassCourses
