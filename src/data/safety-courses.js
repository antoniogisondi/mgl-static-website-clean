// Corsi sicurezza sul lavoro (D.Lgs 81/08).
// Le durate riportate seguono gli Accordi Stato-Regioni; i prezzi sono
// indicativi ("Su richiesta") e vanno confermati in fase di preventivo.
const safetyCourses = [
    {
        title: "Formazione Generale e Specifica Lavoratori",
        slug: 'formazione-lavoratori',
        description:
            "Corso obbligatorio per tutti i lavoratori (art. 37 D.Lgs 81/08). Formazione generale + specifica in base al livello di rischio dell'azienda (basso, medio, alto).",
        image: "/img/formazione-lavoratori.jpg",
        price: "Su richiesta",
        modality: "In aula / Videoconferenza",
        duration: "8 / 12 / 16 ore",
        link: "/contatti"
    },
    {
        title: "Addetto Antincendio",
        slug: 'addetto-antincendio',
        description:
            "Formazione per gli addetti alla prevenzione incendi, lotta antincendio e gestione delle emergenze, secondo il livello di rischio dell'attività.",
        image: "/img/antincendio.jpg",
        price: "Su richiesta",
        modality: "In aula",
        duration: "4 / 8 ore",
        link: "/contatti"
    },
    {
        title: "Addetto Primo Soccorso",
        slug: 'addetto-primo-soccorso',
        description:
            "Corso per gli addetti al primo soccorso aziendale (D.M. 388/03), con parte teorica e addestramento pratico su manovre e utilizzo dei presìdi.",
        image: "/img/primo-soccorso.jpg",
        price: "Su richiesta",
        modality: "In aula",
        duration: "12 / 16 ore",
        link: "/contatti"
    },
    {
        title: "RSPP / Datore di Lavoro",
        slug: 'rspp-datore-di-lavoro',
        description:
            "Corso per il datore di lavoro che svolge direttamente i compiti di Responsabile del Servizio di Prevenzione e Protezione, in base al livello di rischio.",
        image: "/img/rspp.jpg",
        price: "Su richiesta",
        modality: "In aula / Videoconferenza",
        duration: "16 / 32 / 48 ore",
        link: "/contatti"
    },
    {
        title: "Formazione Preposti",
        slug: 'formazione-preposti',
        description:
            "Formazione aggiuntiva per i preposti sui compiti di vigilanza e sulle responsabilità connesse al ruolo, in aggiornamento all'Accordo Stato-Regioni.",
        image: "/img/elmetti.png",
        price: "Su richiesta",
        modality: "In aula / Videoconferenza",
        duration: "8 ore",
        link: "/contatti"
    },
    {
        title: "Formazione Dirigenti",
        slug: 'formazione-dirigenti',
        description:
            "Percorso formativo per i dirigenti su obblighi, organizzazione della sicurezza aziendale, gestione del rischio e vigilanza.",
        image: "/img/architetto.png",
        price: "Su richiesta",
        modality: "In aula / Videoconferenza",
        duration: "16 ore",
        link: "/contatti"
    }
];

export default safetyCourses;
