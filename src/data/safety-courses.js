// Corsi sicurezza sul lavoro (D.Lgs 81/08).
// Durate e contenuti seguono gli Accordi Stato-Regioni; i prezzi sono
// indicativi ("Su richiesta") e vanno confermati in fase di preventivo.
const safetyCourses = [
    {
        title: "Formazione Generale e Specifica Lavoratori",
        slug: 'formazione-lavoratori',
        description:
            "Corso obbligatorio per tutti i lavoratori (art. 37 D.Lgs 81/08). Si compone di una parte generale, comune a tutti i settori, e di una parte specifica commisurata al livello di rischio dell'azienda (basso, medio o alto).",
        image: "/img/formazione-lavoratori.jpg",
        price: "Su richiesta",
        modality: "In aula / Videoconferenza",
        duration: "8 / 12 / 16 ore",
        target:
            "Tutti i lavoratori dipendenti e assimilati, di qualsiasi settore e livello di rischio.",
        objectives:
            "Fornire le conoscenze di base sui rischi per la salute e la sicurezza e sulle misure di prevenzione, adempiendo all'obbligo formativo di legge.",
        program: [
            "Concetti di rischio, danno, prevenzione e protezione",
            "Organizzazione della prevenzione aziendale",
            "Diritti, doveri e sanzioni per i soggetti aziendali",
            "Organi di vigilanza, controllo e assistenza",
            "Rischi specifici della mansione e misure di prevenzione",
            "Dispositivi di protezione individuale (DPI) e procedure aziendali",
        ],
        link: "/contatti"
    },
    {
        title: "Addetto Antincendio",
        slug: 'addetto-antincendio',
        description:
            "Formazione per gli addetti alla prevenzione incendi, lotta antincendio e gestione delle emergenze, con contenuti e durata proporzionati al livello di rischio dell'attività.",
        image: "/img/antincendio.jpg",
        price: "Su richiesta",
        modality: "In aula",
        duration: "4 / 8 ore",
        target:
            "Lavoratori designati come addetti al servizio antincendio e alla gestione delle emergenze.",
        objectives:
            "Rendere gli addetti capaci di prevenire gli incendi, utilizzare i mezzi di estinzione e gestire correttamente le procedure di emergenza ed evacuazione.",
        program: [
            "L'incendio e la prevenzione incendi",
            "Principi della combustione e sostanze estinguenti",
            "Misure di protezione attiva e passiva",
            "Procedure da adottare in caso di incendio ed evacuazione",
            "Attrezzature ed impianti di estinzione",
            "Esercitazioni pratiche sull'uso degli estintori",
        ],
        link: "/contatti"
    },
    {
        title: "Addetto Primo Soccorso",
        slug: 'addetto-primo-soccorso',
        description:
            "Corso per gli addetti al primo soccorso aziendale (D.M. 388/03), con parte teorica e addestramento pratico sulle manovre di soccorso e sull'utilizzo dei presìdi.",
        image: "/img/primo-soccorso.jpg",
        price: "Su richiesta",
        modality: "In aula",
        duration: "12 / 16 ore",
        target:
            "Lavoratori incaricati della gestione del primo soccorso in azienda (gruppi A, B, C).",
        objectives:
            "Formare gli addetti ad allertare il sistema di soccorso, riconoscere un'emergenza sanitaria e attuare i primi interventi in attesa dei soccorsi.",
        program: [
            "Allertare il sistema di soccorso e riconoscere l'emergenza sanitaria",
            "Attuare gli interventi di primo soccorso",
            "Rianimazione cardiopolmonare di base (BLS)",
            "Conoscere i rischi specifici dell'attività lavorativa",
            "Acquisire capacità di intervento pratico",
            "Utilizzo dei presìdi sanitari e dei DPI",
        ],
        link: "/contatti"
    },
    {
        title: "RSPP / Datore di Lavoro",
        slug: 'rspp-datore-di-lavoro',
        description:
            "Corso per il datore di lavoro che svolge direttamente i compiti di Responsabile del Servizio di Prevenzione e Protezione, con durata commisurata al livello di rischio dell'azienda.",
        image: "/img/rspp.jpg",
        price: "Su richiesta",
        modality: "In aula / Videoconferenza",
        duration: "16 / 32 / 48 ore",
        target:
            "Datori di lavoro che intendono assumere direttamente l'incarico di RSPP.",
        objectives:
            "Fornire le competenze normative, gestionali, tecniche e relazionali necessarie a svolgere il ruolo di RSPP nel rispetto degli obblighi di legge.",
        program: [
            "Modulo normativo-giuridico",
            "Modulo gestionale: gestione ed organizzazione della sicurezza",
            "Modulo tecnico: individuazione e valutazione dei rischi",
            "Modulo relazionale: formazione e consultazione dei lavoratori",
            "Il sistema legislativo e gli obblighi del datore di lavoro",
            "Documento di valutazione dei rischi (DVR)",
        ],
        link: "/contatti"
    },
    {
        title: "Formazione Preposti",
        slug: 'formazione-preposti',
        description:
            "Formazione aggiuntiva e specifica per i preposti sui compiti di vigilanza e sulle responsabilità connesse al ruolo, in linea con l'aggiornamento dell'Accordo Stato-Regioni.",
        image: "/img/elmetti.png",
        price: "Su richiesta",
        modality: "In aula / Videoconferenza",
        duration: "8 ore",
        target:
            "Lavoratori che ricoprono il ruolo di preposto sovrintendendo all'attività lavorativa.",
        objectives:
            "Fornire ai preposti le conoscenze per esercitare correttamente la funzione di vigilanza e per intervenire sulle criticità di sicurezza.",
        program: [
            "Soggetti del sistema di prevenzione aziendale e relativi obblighi",
            "Relazioni tra i soggetti interni ed esterni",
            "Definizione e individuazione dei fattori di rischio",
            "Incidenti, infortuni mancati e tecniche di comunicazione",
            "Valutazione dei rischi e individuazione delle misure",
            "Modalità di esercizio della funzione di controllo e vigilanza",
        ],
        link: "/contatti"
    },
    {
        title: "Formazione Dirigenti",
        slug: 'formazione-dirigenti',
        description:
            "Percorso formativo per i dirigenti su obblighi, organizzazione della sicurezza aziendale, gestione e valutazione del rischio e attività di vigilanza.",
        image: "/img/architetto.png",
        price: "Su richiesta",
        modality: "In aula / Videoconferenza",
        duration: "16 ore",
        target:
            "Dirigenti che organizzano e dirigono le attività secondo le attribuzioni ricevute.",
        objectives:
            "Fornire ai dirigenti le competenze giuridiche, gestionali e organizzative per garantire la sicurezza nei processi aziendali.",
        program: [
            "Sistema legislativo in materia di sicurezza",
            "Soggetti del sistema di prevenzione e responsabilità",
            "Gestione ed organizzazione della sicurezza",
            "Individuazione e valutazione dei rischi",
            "Comunicazione, formazione e consultazione dei lavoratori",
            "Rapporti con i rappresentanti dei lavoratori",
        ],
        link: "/contatti"
    }
];

export default safetyCourses;
