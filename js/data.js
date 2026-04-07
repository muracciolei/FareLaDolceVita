/**
 * =====================================================
 * DATA.JS — Fare La Dolce Vita
 * =====================================================
 * File: js/data.js
 * Descrizione: Database delle attività per ogni tipo di giornata.
 *              Contiene tutte le attività predefinite in italiano.
 * 
 * NOTA: Questo file può essere esteso facilmente aggiungendo
 *       nuove attività o nuove categorie.
 * =====================================================
 */

const ATTIVITA_DATABASE = {
    
    // =====================================================
    // ATTIVITÀ ATTIVE DENTRO CASA
    // =====================================================
    attivo_dentro: [
        {
            id: 1,
            titolo: "Yoga mattutino",
            descrizione: "Inizia la giornata con una sessione di yoga per energizzare corpo e mente. Cerca una guida video online per una sessione di 30 minuti.",
            icona: "fa-person-rays",
            durata: "30 min"
        },
        {
            id: 2,
            titolo: "Cucinare con amore",
            descrizione: "Prepara un piatto della tradizione italiana con calma e passione. Lasciati ispirare dai sapori del Mediterraneo.",
            icona: "fa-utensils",
            durata: "1-2 ore"
        },
        {
            id: 3,
            titolo: "Playlist e danza",
            descrizione: "Crea una playlist dei tuoi brani preferiti e lasciati andare al ritmo. Ballare in casa è un ottimo modo per scaricare energia!",
            icona: "fa-music",
            durata: "45 min"
        },
        {
            id: 4,
            titolo: "Pulizie energiche",
            descrizione: "Metti ordine nella tua casa ascoltando musica allegra. Una casa in ordine porta serenità alla mente!",
            icona: "fa-broom",
            durata: "1 ora"
        },
        {
            id: 5,
            titolo: "Esercizi fitness",
            descrizione: "Workout leggero, pilates o esercizi a corpo libero. Il tuo corpo ti ringrazierà!",
            icona: "fa-dumbbell",
            durata: "30-45 min"
        },
        {
            id: 6,
            titolo: "Giardinaggio indoor",
            descrizione: "Dedica tempo alle tue piante da appartamento. Rinvasare, innaffiare e curare le piante è terapeutico e gratificante.",
            icona: "fa-seedling",
            durata: "30 min"
        },
        {
            id: 7,
            titolo: "Disegno e pittura",
            descrizione: "Esprimi la tua creatività con matite, pennarelli o tempere. Non c'è bisogno di essere esperti, l'importante è lasciarsi andare.",
            icona: "fa-palette",
            durata: "1 ora"
        },
        {
            id: 8,
            titolo: "Giochi da tavolo",
            descrizione: "Sfida la famiglia o il partner a un gioco da tavolo. Divertimento assicurato e momenti di condivisione preziosi.",
            icona: "fa-chess",
            durata: "1-2 ore"
        },
        {
            id: 9,
            titolo: "Cucito e creatività",
            descrizione: "Riprendi in mano ago e filo per piccoli lavori di cucito o crafting. Creare con le proprie mani porta grande soddisfazione.",
            icona: "fa-scissors",
            durata: "1 ora"
        },
        {
            id: 10,
            titolo: "Organizzazione armadi",
            descrizione: "Dedica tempo a riordinare e organizzare i tuoi armadi. Un guardaroba ordinato rende più facile la scelta quotidiana.",
            icona: "fa-shirt",
            durata: "1-2 ore"
        }
    ],

    // =====================================================
    // ATTIVITÀ ATTIVE FUORI CASA
    // =====================================================
    attivo_fuori: [
        {
            id: 11,
            titolo: "Passeggiata nel parco",
            descrizione: "Goditi una piacevole passeggiata nella natura vicino a casa. L'aria fresca e il verde fanno sempre bene all'anima.",
            icona: "fa-tree",
            durata: "1 ora"
        },
        {
            id: 12,
            titolo: "Gita in bici",
            descrizione: "Esplora i dintorni su due ruote. Scegli un percorso che non conosci ancora per scoprire nuovi luoghi.",
            icona: "fa-bicycle",
            durata: "1-2 ore"
        },
        {
            id: 13,
            titolo: "Caffè in piazza",
            descrizione: "Vai al bar del tuo quartiere e assapora un espresso come un vero italiano. Osserva la vita che scorre intorno a te.",
            icona: "fa-mug-hot",
            durata: "30 min"
        },
        {
            id: 14,
            titolo: "Visita al mercato",
            descrizione: "Scopri i prodotti locali freschi del tuo mercato rionale. Approfitta per comprare ingredienti di qualità.",
            icona: "fa-shopping-basket",
            durata: "1 ora"
        },
        {
            id: 15,
            titolo: "Escursionismo leggero",
            descrizione: "Trekking su sentieri panoramici vicini a te. La montagna o la collina offrono vistas mozzafiato.",
            icona: "fa-mountain-sun",
            durata: "2-3 ore"
        },
        {
            id: 16,
            titolo: "Fotografia urbana",
            descrizione: "Esci con la tua fotocamera o smartphone e cattura la bellezza nascosta della tua città. Angoli, luci, volti.",
            icona: "fa-camera",
            durata: "1 ora"
        },
        {
            id: 17,
            titolo: "Sport con amici",
            descrizione: "Organizza una partita a tennis, calcetto o pallavolo con gli amici. Lo sport è ancora più bello se condiviso!",
            icona: "fa-volleyball",
            durata: "1-2 ore"
        },
        {
            id: 18,
            titolo: "Visita a mostre",
            descrizione: "Scopri mostre d'arte e cultura nella tua città. Un pomeriggio di arte arricchisce l'anima.",
            icona: "fa-image",
            durata: "2-3 ore"
        },
        {
            id: 19,
            titolo: "Nuoto in piscina",
            descrizione: "Un tuffo in piscina per mantenerti in forma e rilassarti. L'acqua è terapeutica per corpo e mente.",
            icona: "fa-person-swimming",
            durata: "1 ora"
        },
        {
            id: 20,
            titolo: "Corso o workshop",
            descrizione: "Iscriviti a un corso o workshop nella tua zona: cucina, ceramica, fotografia, lingue. Imparare è sempre刺激!",
            icona: "fa-graduation-cap",
            durata: "2-3 ore"
        }
    ],

    // =====================================================
    // ATTIVITÀ TRANQUILLE DENTRO CASA
    // =====================================================
    tranquillo_dentro: [
        {
            id: 21,
            titolo: "Lettura di un buon libro",
            descrizione: "Perditi nelle pagine di un romanzo avvincente o esplora un saggio interessante. La lettura è un viaggio dell'anima.",
            icona: "fa-book-open",
            durata: "2 ore"
        },
        {
            id: 22,
            titolo: "Meditazione guidata",
            descrizione: "Trova pace e serenità con una sessione di meditazione. Anche solo 20 minuti possono fare la differenza nella tua giornata.",
            icona: "fa-spa",
            durata: "20-30 min"
        },
        {
            id: 23,
            titolo: "Ascolto di musica classica",
            descrizione: "Lasciati cullare dalle note di Mozart, Beethoven o Vivaldi. La musica classica eleva lo spirito.",
            icona: "fa-headphones",
            durata: "1 ora"
        },
        {
            id: 24,
            titolo: "Scrittura creativa",
            descrizione: "Scrivi riflessioni, pensieri o un diario personale. La scrittura è cathartica e aiuta a chiarire le idee.",
            icona: "fa-pen-fancy",
            durata: "45 min"
        },
        {
            id: 25,
            titolo: "Tè e contemplazione",
            descrizione: "Prepara una tazza del tuo tè preferito e dedicati a momenti di pura contemplazione. Assapora ogni sorso.",
            icona: "fa-mug-saucer",
            durata: "30 min"
        },
        {
            id: 26,
            titolo: "Film e Serie TV",
            descrizione: "Maratona di film italiani o esteri sul divano. Un modo dolce per trascorrere una serata.",
            icona: "fa-film",
            durata: "2-3 ore"
        },
        {
            id: 27,
            titolo: "Puzzle e rompicapi",
            descrizione: "Mantieni la mente attiva con puzzle o giochi di logica. Rompicapi che stimolano il cervello in modo divertente.",
            icona: "fa-puzzle-piece",
            durata: "1 ora"
        },
        {
            id: 28,
            titolo: "Ricamo e craft",
            descrizione: "Lavori manuali come uncinetto, ricamo o bigiotteria. Creare con le mani porta grande pace interiore.",
            icona: "fa-hand-sparkles",
            durata: "1-2 ore"
        },
        {
            id: 29,
            titolo: "Bagno rilassante",
            descrizione: "Un bagno caldo con sali e oli essenziali. Lascia che lo stress della giornata scorra via con l'acqua.",
            icona: "fa-bath",
            durata: "30-45 min"
        },
        {
            id: 30,
            titolo: "Giardinaggio sul davanzale",
            descrizione: "Dedica tempo alle tue piante aromatiche o da appartamento. La cura delle piante è meditativa e gratificante.",
            icona: "fa-leaf",
            durata: "30 min"
        }
    ],

    // =====================================================
    // ATTIVITÀ TRANQUILLE FUORI CASA
    // =====================================================
    tranquillo_fuori: [
        {
            id: 31,
            titolo: "Lettura in giardino",
            descrizione: "Trova un angolo verde tranquillo e immergiti nella lettura. Il canto degli uccelli farà da sottofondo perfetto.",
            icona: "fa-book",
            durata: "1-2 ore"
        },
        {
            id: 32,
            titolo: "Passeggiata al tramonto",
            descrizione: "Osserva i colori mozzafiato del cielo al tramonto. Un momento di pura bellezza naturale che rinfranca l'anima.",
            icona: "fa-sun",
            durata: "45 min"
        },
        {
            id: 33,
            titolo: "Picnic al parco",
            descrizione: "Prepara un cestino con delizie locali e trascorri un pomeriggio relax in un parco. Mangiare all'aria aperta è impagabile.",
            icona: "fa-utensils",
            durata: "1 ora"
        },
        {
            id: 34,
            titolo: "Visita a un museo tranquillo",
            descrizione: "Approffitta delle ore meno affollate per visitare un museo. L'arte senza fretta si apprezza meglio.",
            icona: "fa-landmark",
            durata: "2 ore"
        },
        {
            id: 35,
            titolo: "Osservazione uccelli",
            descrizione: "Trova un luogo naturalistico e dedicati all'osservazione degli uccelli. La natura offre spettacoli incredibili.",
            icona: "fa-feather",
            durata: "1 ora"
        },
        {
            id: 36,
            titolo: "Giornata in spiaggia",
            descrizione: "Rilassati sul bagnasciuga ascoltando il ritmo delle onde. Il mare ha un potere taumaturgico unico.",
            icona: "fa-umbrella-beach",
            durata: "3-4 ore"
        },
        {
            id: 37,
            titolo: "Viaggio in treno",
            descrizione: "Escursione giornaliera in un borgo o città vicina. Il treno permette di godersi il paesaggio in relax.",
            icona: "fa-train",
            durata: "Intera giornata"
        },
        {
            id: 38,
            titolo: "Fotografia naturalistica",
            descrizione: "Cattura momenti di quiete nella natura: fiori, foglie, insetti, paesaggi. La fotografia rallenta il tempo.",
            icona: "fa-camera-retro",
            durata: "1-2 ore"
        },
        {
            id: 39,
            titolo: "Mercatino dell'antiquariato",
            descrizione: "Esplora i mercatini vintage della tua zona. Scoprire oggetti con storia è come viaggiare nel tempo.",
            icona: "fa-store",
            durata: "1-2 ore"
        },
        {
            id: 40,
            titolo: "Visita a una libreria",
            descrizione: "Perditi tra gli scaffali di una libreria indipendente. Lasciati ispirare dalle copertine e dalle，推荐.",
            icona: "fa-bookmark",
            durata: "1 ora"
        }
    ]
};


/**
 * =====================================================
 * TIPI DI GIORNATA
 * =====================================================
 * Definizione dei 4 tipi di giornata con le loro
 * caratteristiche e metadati.
 */

const TIPI_GIORNATA = {
    attivo_dentro: {
        id: "attivo_dentro",
        titolo: "Giorno Attivo Dentro Casa",
        descrizione: "Energia e movimento tra le mura domestiche",
        icona: "fa-house-chimney-crack",
        emoji: "🏠⚡",
        colore: "attivo-dentro",
        categoriaBadge: "Attivo"
    },
    attivo_fuori: {
        id: "attivo_fuori",
        titolo: "Giorno Attivo Fuori Casa",
        descrizione: "Esplora, cammina, vivi all'aria aperta",
        icona: "fa-person-walking",
        emoji: "🚶‍♂️⚡",
        colore: "attivo-fuori",
        categoriaBadge: "Attivo"
    },
    tranquillo_dentro: {
        id: "tranquillo_dentro",
        titolo: "Giorno Tranquillo Dentro Casa",
        descrizione: "Pace e relax nella tua oasi di comfort",
        icona: "fa-couch",
        emoji: "🛋️🌿",
        colore: "tranquillo-dentro",
        categoriaBadge: "Tranquillo"
    },
    tranquillo_fuori: {
        id: "tranquillo_fuori",
        titolo: "Giorno Tranquillo Fuori Casa",
        descrizione: "Contempla la bellezza del mondo esterno",
        icona: "fa-sun-plant-wilt",
        emoji: "🌳🌿",
        colore: "tranquillo-fuori",
        categoriaBadge: "Tranquillo"
    }
};


/**
 * =====================================================
 * MESSAGGI E TESTI
 * =====================================================
 * Testi statici usati nell'interfaccia utente.
 */

const MESSAGGI = {
    hero: {
        titolo: "Fare La Dolce Vita: Essere felici a modo tuo",
        sottotitolo: "Ogni giorno è un'opportunità per vivere la tua dolce vita. Scegli il tipo di giornata che preferisci e lasciati ispirare da attività che portano gioia e benessere."
    },
    sezioneScelta: {
        titolo: "Scegli il tuo giorno",
        sottotitolo: "Che tipo di giornata desideri oggi? Seleziona una o più opzioni per scoprire attività perfette per te."
    },
    sezioneAttività: {
        titolo: "Ecco le tue attività",
        sottotitolo: "Non ti piacciono queste? Clicca per nuove idee!",
        emptyState: "Seleziona un tipo di giornata per scoprire idee ispiratrici",
        emptyStateIcon: "fa-lightbulb"
    },
    orari: {
        mattina: "Mattina",
        pomeriggio: "Pomeriggio",
        sera: "Sera"
    },
    preferiti: {
        titolo: "I tuoi Preferiti",
        vuoto: "Nessun preferito ancora. Clicca sul cuore per salvare le attività che ami!"
    },
    bottoni: {
        inizia: "Inizia il tuo viaggio",
        altreAttività: "Altre attività",
        chiudi: "Chiudi",
        mostraPreferiti: "Preferiti"
    },
    footer: {
        messaggio: "La dolce vita non è una destinazione, è un modo di essere. Buon viaggio!",
        crediti: "Progetto creato con ❤️ in Italia — Fare La Dolce Vita 2024"
    }
};


/**
 * =====================================================
 * ESPORTAZIONE
 * =====================================================
 */

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { ATTIVITA_DATABASE, TIPI_GIORNATA, MESSAGGI };
}
