import React, { useState } from "react";
import emailjs from "emailjs-com";
import MapComponent from "../../components/MapComponent/MapComponent";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import "./ContactUs.css";

const ContactUs = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        message: "",
    });

    const [status, setStatus] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus("");
        setIsLoading(true);

        const serviceID = import.meta.env.VITE_SERVICE_ID;
        const templateID = import.meta.env.VITE_TEMPLATE_ID;
        const publicKey = import.meta.env.VITE_USER_ID;

        emailjs
            .send(serviceID, templateID, formData, publicKey)
            .then(() => {
                setStatus("Messaggio inviato con successo. Ti ricontatteremo al più presto.");

                setFormData({
                    name: "",
                    email: "",
                    phone: "",
                    message: "",
                });
            })
            .catch(() => {
                setStatus("Errore durante l’invio. Riprova più tardi.");
            })
            .finally(() => {
                setIsLoading(false);
            });
    };

    return (
        <>
            <Header />

            <main className="contact-page">
                <section className="contact-hero">
                    <div className="contact-container">
                        <span className="contact-badge">Contatti</span>

                        <h1>Richiedi informazioni o una consulenza</h1>

                        <p>
                            Compila il modulo oppure contattaci direttamente per ricevere
                            supporto su sicurezza sul lavoro, formazione, DVR, corsi e servizi
                            aziendali.
                        </p>
                    </div>
                </section>

                <section className="contact-section">
                    <div className="contact-container contact-grid">
                        <div className="contact-info">
                            <span className="contact-kicker">Parliamo della tua azienda</span>

                            <h2>Come possiamo aiutarti?</h2>

                            <p>
                                Descrivici brevemente la tua esigenza. Ti aiuteremo a individuare
                                il servizio più adatto: consulenza sicurezza, formazione,
                                documentazione o corsi.
                            </p>

                            <div className="contact-info-cards">
                                <div>
                                    <strong>Email</strong>
                                    <a href="mailto:info@mglconsultingsrls.it">
                                        info@mglconsultingsrls.it
                                    </a>
                                </div>

                                <div>
                                    <strong>Telefono</strong>
                                    <a href="tel:+39XXXXXXXXXX">+39 0972 86199</a>
                                </div>

                                <div>
                                    <strong>Sede</strong>
                                    <span>Via Casalnuovo,4 85024 Lavello (PZ)</span>
                                </div>
                            </div>
                        </div>

                        <form className="contact-form-new" onSubmit={handleSubmit}>
                            <h2>Invia una richiesta</h2>

                            <div className="form-group-new">
                                <label htmlFor="name">Nome e cognome</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Inserisci il tuo nome"
                                    required
                                />
                            </div>

                            <div className="form-row">
                                <div className="form-group-new">
                                    <label htmlFor="email">Email</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="nome@email.it"
                                        required
                                    />
                                </div>

                                <div className="form-group-new">
                                    <label htmlFor="phone">Telefono</label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="+39 ..."
                                    />
                                </div>
                            </div>

                            <div className="form-group-new">
                                <label htmlFor="message">Messaggio</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    rows="5"
                                    placeholder="Scrivi qui la tua richiesta"
                                    required
                                ></textarea>
                            </div>

                            <button type="submit" className="contact-submit" disabled={isLoading}>
                                {isLoading ? "Invio in corso..." : "Invia richiesta"}
                            </button>

                            {status && <p className="contact-status">{status}</p>}
                        </form>
                    </div>
                </section>

                <section className="map-section">
                    <div className="contact-container">
                        <div className="map-card">
                            <MapComponent />
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </>
    );
};

export default ContactUs;