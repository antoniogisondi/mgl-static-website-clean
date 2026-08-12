// Certificazioni informatiche EIPASS.
// Prezzi indicativi, da confermare in fase di iscrizione.
const eipassCourses = [
    {
        title: "EIPASS 7 Moduli User",
        slug: 'eipass-7-moduli-user',
        description:
            "Certificazione informatica riconosciuta per concorsi, graduatorie e CV. Attesta il possesso delle competenze digitali di base secondo lo standard e-Competence Framework.",
        image: "/images/eipass/7moduli.jpg",
        price: "da €138",
        modality: "Online",
        duration: "200 ore (indicative)",
        target:
            "Studenti, candidati a concorsi pubblici e chiunque voglia certificare le proprie competenze digitali di base.",
        objectives:
            "Certificare la capacità di utilizzare in autonomia il computer, la rete e i principali strumenti di produttività individuale.",
        program: [
            "IT Security — sicurezza informatica",
            "Navigare e cercare informazioni sul Web",
            "Comunicare e collaborare in Rete",
            "I fondamenti dell'ICT",
            "Elaborazione testi (Word)",
            "Foglio di calcolo (Excel)",
            "Presentazioni (PowerPoint)",
        ],
        link: "/contatti"
    },
    {
        title: "EIPASS Standard (Accredia) DigComp 2.2",
        slug: 'eipass-standard-digicomp-2.2',
        description:
            "Versione avanzata, certificata Accredia, allineata al framework europeo DigComp 2.2 delle competenze digitali dei cittadini.",
        image: "/images/eipass/standard.jpg",
        price: "€198",
        modality: "Online",
        duration: "Percorso flessibile",
        target:
            "Chi necessita di una certificazione accreditata Accredia, valida in ambito MIUR e nei contesti europei.",
        objectives:
            "Attestare le competenze digitali secondo le cinque aree del framework europeo DigComp 2.2.",
        program: [
            "Alfabetizzazione su informazioni e dati",
            "Comunicazione e collaborazione",
            "Creazione di contenuti digitali",
            "Sicurezza",
            "Risoluzione di problemi",
        ],
        link: "/contatti"
    },
    {
        title: "EIPASS LIM",
        slug: 'eipass-lim',
        description:
            "Certificazione sull'uso didattico della Lavagna Interattiva Multimediale, valida come titolo per la formazione dei docenti.",
        image: "/images/eipass/lim.jpg",
        price: "da €138",
        modality: "Online",
        duration: "Percorso flessibile",
        target:
            "Docenti e aspiranti docenti che vogliono integrare la LIM nella didattica.",
        objectives:
            "Acquisire le competenze per progettare e gestire lezioni interattive con la Lavagna Interattiva Multimediale.",
        program: [
            "Hardware e software della LIM",
            "Progettare una lezione multimediale",
            "Strumenti e risorse per la didattica interattiva",
            "Gestione della classe con la LIM",
        ],
        link: "/contatti"
    },
    {
        title: "EIPASS Personale ATA",
        slug: 'eipass-personale-ata',
        description:
            "Certificazione specifica per il personale amministrativo, tecnico e ausiliario (ATA), valida come titolo nelle graduatorie di settore.",
        image: "/images/eipass/ata.jpg",
        price: "da €138",
        modality: "Online",
        duration: "Percorso flessibile",
        target:
            "Personale ATA e aspiranti tali che intendono valorizzare il proprio profilo in graduatoria.",
        objectives:
            "Certificare le competenze digitali e amministrative utili al lavoro nella scuola.",
        program: [
            "I fondamenti dell'ICT",
            "Sicurezza informatica e privacy",
            "Elaborazione testi e fogli di calcolo",
            "La digitalizzazione dei documenti nella PA",
            "Servizi digitali e dematerializzazione",
        ],
        link: "/contatti"
    },
    {
        title: "EIPASS CAD",
        slug: 'eipass-cad',
        description:
            "Certificazione sull'utilizzo dei software di disegno tecnico assistito (CAD) per il disegno 2D e 3D.",
        image: "/images/eipass/cad.jpg",
        price: "da €138",
        modality: "Online",
        duration: "Percorso flessibile",
        target:
            "Studenti, geometri, tecnici e professionisti del disegno tecnico e della progettazione.",
        objectives:
            "Attestare la capacità di realizzare disegni tecnici bidimensionali e tridimensionali con software CAD.",
        program: [
            "Interfaccia e strumenti di un software CAD",
            "Disegno tecnico 2D",
            "Modellazione 3D",
            "Quotature, layer e stampa dei progetti",
        ],
        link: "/contatti"
    },
    {
        title: "EIPASS Cybercrimes",
        slug: 'eipass-cybercrimes',
        description:
            "Certificazione sulla sicurezza informatica e sulle tecniche di prevenzione dei crimini informatici (cybercrime).",
        image: "/images/eipass/cybercrimes.jpg",
        price: "da €138",
        modality: "Online",
        duration: "Percorso flessibile",
        target:
            "Professionisti, aziende e utenti che vogliono proteggere dati e sistemi dalle minacce informatiche.",
        objectives:
            "Riconoscere le principali minacce informatiche e adottare misure efficaci di prevenzione e protezione.",
        program: [
            "Tipologie di minacce e attacchi informatici",
            "Malware, phishing e social engineering",
            "Protezione dei dati e crittografia",
            "Buone pratiche e strumenti di difesa",
        ],
        link: "/contatti"
    },
    {
        title: "EIPASS Web",
        slug: 'eipass-web',
        description:
            "Certificazione delle competenze per la progettazione, lo sviluppo e la pubblicazione di siti e contenuti web.",
        image: "/images/eipass/web.jpg",
        price: "da €138",
        modality: "Online",
        duration: "Percorso flessibile",
        target:
            "Chi desidera avviarsi alla progettazione e allo sviluppo di siti e contenuti per il web.",
        objectives:
            "Acquisire le competenze di base per creare e pubblicare pagine e siti web.",
        program: [
            "Fondamenti del World Wide Web",
            "Linguaggio HTML e struttura delle pagine",
            "Fogli di stile CSS",
            "Pubblicazione e gestione di un sito web",
        ],
        link: "/contatti"
    },
    {
        title: "EIPASS IT Security",
        slug: 'eipass-it-security',
        description:
            "Certificazione focalizzata sulla sicurezza ICT, sulla protezione dei dati e sulla tutela della privacy.",
        image: "/images/eipass/itsecurity.jpg",
        price: "da €138",
        modality: "Online",
        duration: "Percorso flessibile",
        target:
            "Utenti e professionisti che gestiscono dati e sistemi e devono garantirne la sicurezza.",
        objectives:
            "Attestare le competenze necessarie a proteggere dati, dispositivi e reti dalle minacce informatiche.",
        program: [
            "Concetti di sicurezza informatica",
            "Malware e protezione dei dispositivi",
            "Sicurezza di rete e navigazione sicura",
            "Backup, ripristino e gestione delle password",
            "Privacy e protezione dei dati personali",
        ],
        link: "/contatti"
    }
];

export default eipassCourses;
