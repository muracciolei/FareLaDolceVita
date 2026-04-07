# SPEC.md — Fare La Dolce Vita

## Documento di Specifica Completo

---

## 1. Panoramica e Visione del Progetto

**Nome del progetto:** Fare La Dolce Vita  
**Tipo:** Applicazione web frontend-only (Single Page Application)  
**Sommario:** Un'applicazione interattiva in italiano che aiuta gli utenti a scegliere il tipo di giornata desiderata e genera attività personalizzate per vivere una giornata felice all'italiana.  
**Utenti target:** Italiani e amanti della cultura italiana che cercano ispirazione per le loro giornate quotidiane, con un tono positivo, accogliente e motivante.  
**Tono e stile:** Caldo, elegante, mediterraneo, ispirato alla dolcezza di vivere italiana. L'esperienza deve evocare sensazioni di pace, gioia e connessione con i piccoli piaceri della vita.

---

## 2. Linguaggio di Design

### 2.1 Tavolozza dei Colori

| Ruolo | Nome | Codice Esadecimale | Uso |
|-------|------|-------------------|-----|
| Primario | Rosso Vespa | `#D32F2F` | CTA principali, accenti energetici |
| Secondario | Azzurro Costa | `#0077B6` | Link, elementi interattivi secondari |
| Accento | Giallo Limone | `#FFD166` | Evidenziazioni, stati hover |
| Sfondo chiaro | Crema Caldo | `#FFF8F0` | Sfondo principale della pagina |
| Sfondo scuro | Terracotta | `#6D4C41` | Footer, sezioni scure |
| Testo principale | Brunello | `#3E2723` | Titoli, testo principale |
| Testo secondario | Grigio Vesuvio | `#5D4037` | Testo secondario, descrizioni |
| Successo | Verde Basilica | `#2E7D32` | Feedback positivi |
| Bianco | Bianco Panna | `#FFFDF9` | Card, contenitori |

### 2.2 Tipografia

| Elemento | Font | Pesi | Fallback |
|----------|------|------|----------|
| Titoli principali | Playfair Display | 400, 700 | Georgia, serif |
| Sottotitoli | Playfair Display | 400 | Georgia, serif |
| Body text | Lato | 300, 400, 700 | Helvetica, sans-serif |
| Citazioni | Playfair Display | 400 italic | Georgia, serif |

**Scale tipografiche:**
- H1 (Titolo principale): 3.5rem (56px), line-height: 1.2
- H2 (Sezioni): 2.5rem (40px), line-height: 1.3
- H3 (Card titoli): 1.5rem (24px), line-height: 1.4
- Body: 1.125rem (18px), line-height: 1.6
- Small: 0.875rem (14px), line-height: 1.5

### 2.3 Sistema di Spaziatura

| Nome | Valore | Uso |
|------|--------|-----|
| xs | 0.5rem (8px) | Spaziatura interna minima |
| sm | 1rem (16px) | Padding card, margini piccoli |
| md | 1.5rem (24px) | Separazione sezioni |
| lg | 2.5rem (40px) | Margini tra sezioni principali |
| xl | 4rem (64px) | Padding sezioni hero |

### 2.4 Filosofia di Movimento e Animazioni

Tutte le animazioni devono evocare la dolcezza e la lentezza piacevole della vita italiana.

| Animazione | Durata | Easing | Uso |
|------------|--------|--------|-----|
| Fade-in elementi | 600ms | ease-out | Apparizione card attività |
| Hover card | 300ms | ease-in-out | Effetto hover su card selezionabili |
| Pulse CTA | 2s | ease-in-out | Pulsazione gentile su pulsanti principali |
| Slide-up | 500ms | cubic-bezier(0.4, 0, 0.2, 1) | Entrata sezioni |
| Scale hover | 250ms | ease | Effetto ingrandimento su elementi interattivi |

**Comportamenti:**
- Al hover sui pulsanti: leggero scale (1.02) + ombra più pronunciata
- Al click: breve scale down (0.98) per feedback tattile
- Transizioni smooth su tutti i cambi di stato

### 2.5 Assets Visivi

- **Icone:** Font Awesome 6 (stile solid e regular) per coerenza visiva
- **Immagini decorative:** SVG inline con motivi geometrici ispirati alla ceramica italiana
- **Pattern:** Motivi geometrici sottili per separatori di sezione (ispirati a Maioliche siciliane)

---

## 3. Layout e Struttura della Pagina

### 3.1 Struttura Generale

```
┌─────────────────────────────────────────────────────────────┐
│  HEADER (logo + navigazione minimalista)                    │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  HERO SECTION                                               │
│  - Titolo principale con animazione fade-in                 │
│  - Sottotitolo introduttivo                                 │
│  - CTA scroll verso sezione scelta                          │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  SEZIONE "SCEGLI IL TUO GIORNO"                             │
│  - Titolo sezione                                           │
│  - 4 Card principali (tipi di giornata)                     │
│  - Toggle per combinazioni (mattina/pomeriggio/sera)        │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  SEZIONE ATTIVITÀ GENERATE                                  │
│  - Titolo contestuale                                       │
│  - Griglia di attività (3 colonne desktop, 2 tablet, 1 mob) │
│  - Ogni attività con icona, titolo, descrizione breve        │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  FOOTER                                                     │
│  - Messaggio motivazionale finale                           │
│  - Crediti progetto                                         │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### 3.2 Responsive Breakpoints

| Breakpoint | Larghezza | Comportamento |
|------------|-----------|---------------|
| Mobile | < 576px | Layout single column, card full-width |
| Tablet | 576px - 992px | 2 colonne per card attività |
| Desktop | > 992px | 3-4 colonne, layout espanso |

### 3.3 Flusso Visivo

1. L'utente arriva → Hero con titolo inspirazionale
2. Scroll fluido verso sezione scelta
3. Selezione tipo giornata → Feedback visivo immediato
4. Visualizzazione attività → Animazione staggered fade-in
5. Possibilità di rigenerare o cambiare selezione

---

## 4. Features e Interazioni Dettagliate

### 4.1 Hero Section

**Elementi:**
- Titolo H1: "Fare La Dolce Vita: Essere felici a modo tuo"
- Paragrafo introduttivo: Invito gentile a scegliere il proprio tipo di giornata
- Pulsante CTA: "Inizia il tuo viaggio" con scroll smooth alla sezione di scelta

**Stati:**
- Default: Titolo con animazione fade-in al caricamento (ritardo 200ms)
- Hover su CTA: Glow effect + scale

### 4.2 Selettore Tipo Giornata

**4 Card Principali:**

| ID | Tipo Giornata | Icona | Colore Accento | Emoji |
|----|---------------|-------|----------------|-------|
| 1 | Giorno Attivo Dentro Casa | `fa-house-chimney-crack` | Rosso Vespa | 🏠⚡ |
| 2 | Giorno Attivo Fuori Casa | `fa-person-walking` | Azzurro Costa | 🚶‍♂️⚡ |
| 3 | Giorno Tranquillo Dentro Casa | `fa-couch` | Giallo Limone | 🛋️🌿 |
| 4 | Giorno Tranquillo Fuori Casa | `fa-sun-plant-wilt` | Verde Basilica | 🌳🌿 |

**Interazioni:**
- Click su card → Card diventa "selezionata" (border accent + check icon)
- Hover → Lift effect (translateY -4px) + ombra
- Selezione multipla: L'utente può selezionare più tipi combinati

**Toggle Orario (Opzionale per combinazioni):**
- 3 segment toggle: Mattina | Pomeriggio | Sera
- Permette di personalizzare le attività per momento della giornata

### 4.3 Generatore di Attività

**Logica di Generazione:**

```
1. Utente seleziona tipo/i giornata
2. Sistema legge la selezione
3. Per ogni tipo selezionato, estrae attività casuali dal database
4. Le attività vengono mostrate con animazione staggered
5. L'utente può:
   - Cliccare "Altre attività" per rigenerare
   - Deselezionare tipi per aggiornare la lista
   - Salvare nei preferiti (localStorage)
```

**Database Attività (struttura JSON):**

```javascript
{
  "attivo_dentro": [
    { id: 1, titolo: "Yoga mattutino", descrizione: "Inizia la giornata con una sessione di yoga", icona: "fa-person-rays", durata: "30 min" },
    { id: 2, titolo: "Cucinare con amore", descrizione: "Prepara un piatto della tradizione italiana", icona: "fa-utensils", durata: "1-2 ore" },
    // ... altre attività
  ],
  "attivo_fuori": [...],
  "tranquillo_dentro": [...],
  "tranquillo_fuori": [...]
}
```

**Stati UI:**
- Vuoto: Messaggio "Seleziona un tipo di giornata per scoprire le attività"
- Loading: Skeleton animation (breve, max 300ms)
- Risultati: Griglia di card attività con animazione d'ingresso
- Errore: Messaggio gentile con retry button (raro per frontend-only)

### 4.4 Card Attività

**Struttura:**
```
┌─────────────────────────────────┐
│  [Icona grande, centrata]       │
│                                 │
│  Titolo Attività                │
│  ─────────────────────         │
│  Breve descrizione              │
│                                 │
│  ⏱️ Durata stimata              │
│                                 │
│  [♡] (pulsante preferiti)       │
└─────────────────────────────────┘
```

**Interazioni:**
- Hover: Elevazione + ombra
- Click su cuore: Toggle preferito + salvataggio localStorage
- Click su card: Espansione per mostrare dettagli (modal opzionale)

### 4.5 Sezione Preferiti (localStorage)

**Funzionalità:**
- Salvataggio automatico delle attività preferite
- Pulsante per visualizzare preferiti salvati
- Possibilità di rimuovere dai preferiti
- Persistenza tra sessioni (localStorage)

### 4.6 Altre Funzionalità Future (Marcatura nel codice)

Le seguenti funzionalità devono essere previste nell'architettura ma non implementate ora:

1. **Playlist Generator:** Generatore di playlist Spotify/YouTube basato sul tipo di giornata
2. **Ricette Italiane:** Sezione con ricette della tradizione italiana
3. **BMI Calculator:** Calcolatore per il benessere fisico
4. **Diario della Dolce Vita:** Journal quotidiano con promemoria
5. **Condivisione Social:** Condivisione delle attività scelte su social

---

## 5. Inventario dei Componenti UI

### 5.1 Componenti Base

| Componente | Stati | Descrizione |
|------------|-------|-------------|
| Button Primary | default, hover, active, disabled | Pulsante principale con sfondo Rosso Vespa |
| Button Secondary | default, hover, active, disabled | Pulsante con bordo e sfondo trasparente |
| Card | default, hover, selected, disabled | Contenitore per tipi giornata e attività |
| Badge | default, success, info | Etichette per durata, categorie |
| Toggle Switch | on, off | Per selezione orario |
| Heart Button | default, hover, favorited | Per preferiti |
| Section Divider | - | Separatore decorativo con pattern |

### 5.2 Componenti Complessi

| Componente | Stati | Descrizione |
|------------|-------|-------------|
| DayTypeSelector | empty, partial, full | Gruppo di 4 card per selezione tipo |
| ActivityGrid | empty, loading, populated | Griglia responsive di attività |
| ActivityCard | default, hover, expanded, favorited | Singola attività |
| TimeToggle | morning, afternoon, evening | Toggle orario |
| FavoritesPanel | empty, populated | Pannello preferiti (slide-in) |
| HeroSection | loading, loaded | Sezione hero con animazioni |

### 5.3 Stati Comuni

- **Empty State:** "Nessuna attività selezionata. Scegli il tuo tipo di giornata!"
- **Loading State:** Skeleton placeholder con shimmer effect
- **Error State:** "Qualcosa è andato storto. Riprova!" (solo per fallback)
- **Success State:** Animazione check verde su azioni completate

---

## 6. Approccio Tecnico

### 6.1 Struttura File

```
fareladolcevita.it/
│
├── index.html          # Struttura HTML semantica principale
├── css/
│   ├── style.css       # Stili principali
│   ├── variables.css   # Custom properties (colori, spacing, typography)
│   ├── components.css  # Stili componenti riutilizzabili
│   └── animations.css  # Keyframes e animazioni
│
├── js/
│   ├── app.js          # Entry point principale
│   ├── data.js         # Database attività (array di oggetti)
│   ├── components.js   # Funzioni per generare HTML componenti
│   ├── logic.js        # Logica di business (generazione attività)
│   └── utils.js        # Funzioni di utilità (localStorage, etc.)
│
├── assets/
│   └── images/         # Immagini e icone (opzionale, useremo Font Awesome CDN)
│
├── SPEC.md             # Questo documento
└── README.md           # Istruzioni di utilizzo
```

### 6.2 Dipendenze Esterne (CDN)

```html
<!-- Font Awesome 6 -->
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">

<!-- Google Fonts -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Lato:wght@300;400;700&display=swap" rel="stylesheet">
```

### 6.3 Architettura JavaScript

**Moduli (approccio IIFE per compatibilità):**

```javascript
// data.js - Database attività
const ATTIVITA_DATABASE = { ... };

// utils.js - Funzioni di utilità
const Utils = {
  saveToFavorites: (activity) => { ... },
  getFavorites: () => { ... },
  shuffleArray: (array) => { ... }
};

// components.js - Generazione HTML
const Components = {
  createActivityCard: (activity) => { ... },
  createDayTypeCard: (type) => { ... }
};

// logic.js - Logica di business
const ActivityGenerator = {
  getActivitiesByType: (types) => { ... },
  generateActivities: (selectedTypes) => { ... }
};

// app.js - Controller principale
const App = {
  init: () => { ... },
  handleDayTypeSelect: (type) => { ... },
  renderActivities: (activities) => { ... }
};
```

### 6.4 Struttura HTML Semantica

```html
<!DOCTYPE html>
<html lang="it">
<head>
  <!-- Meta, title, CSS links -->
</head>
<body>
  <header class="site-header">
    <nav>...</nav>
  </header>

  <main>
    <section id="hero" aria-labelledby="hero-title">
      <h1 id="hero-title">...</h1>
      <p>...</p>
      <button>...</button>
    </section>

    <section id="day-selector" aria-labelledby="selector-title">
      <h2 id="selector-title">...</h2>
      <div class="day-types-grid" role="group" aria-label="Tipi di giornata">
        <!-- Day type cards -->
      </div>
      <div class="time-toggle" role="radiogroup">
        <!-- Time selection -->
      </div>
    </section>

    <section id="activities" aria-labelledby="activities-title">
      <h2 id="activities-title">...</h2>
      <div id="activities-container" class="activities-grid">
        <!-- Generated activities -->
      </div>
      <div class="actions">
        <button id="regenerate-btn">Altre attività</button>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <p>...</p>
  </footer>

  <!-- Scripts -->
</body>
</html>
```

### 6.5 Accessibilità (WCAG 2.1 AA)

- Tutti i pulsanti devono avere `aria-label` se non hanno testo visibile
- Focus visibile su tutti gli elementi interattivi
- Contrasto colori minimo 4.5:1 per testo normale
- Skip link per navigazione da tastiera
- Ruoli ARIA appropriati per componenti personalizzati

---

## 7. Contenuti Testuali

### 7.1 Hero

**Titolo:** "Fare La Dolce Vita: Essere felici a modo tuo"  
**Sottotitolo:** "Ogni giorno è un'opportunità per vivere la tua dolce vita. Scegli il tipo di giornata che preferisci e lasciati ispirare da attività che portano gioia e benessere."

### 7.2 Sezione Scegli Giorno

**Titolo:** "Scegli il tuo giorno"  
**Sottotitolo:** "Che tipo di giornata desideri oggi? Seleziona una o più opzioni per scoprire attività perfette per te."

### 7.3 Titoli Card Tipo Giornata

1. **Giorno Attivo Dentro Casa** - "Energia e movimento tra le mura domestiche"
2. **Giorno Attivo Fuori Casa** - "Esplora, cammina, vivi all'aria aperta"
3. **Giorno Tranquillo Dentro Casa** - "Pace e relax nella tua oasi di comfort"
4. **Giorno Tranquillo Fuori Casa** - "Contempla la bellezza del mondo esterno"

### 7.4 Sezione Attività

**Titolo:** "Ecco le tue attività"  
**Sottotitolo vuoto:** "Seleziona un tipo di giornata per scoprire idee ispiratrici"  
**Messaggio rigenera:** "Non ti piacciono queste? Clicca per nuove idee!"

### 7.5 Footer

**Messaggio:** "La dolce vita non è una destinazione, è un modo di essere. Buon viaggio!"  
**Crediti:** "Progetto creato con ❤️ in Italia — Fare La Dolce Vita 2024"

---

## 8. Liste Attività Predefinite (Per data.js)

### Attivo Dentro Casa
1. Yoga mattutino — Sessione di yoga per energizzare la giornata — 30 min
2. Cucina creativa — Prepara un piatto della tradizione italiana — 1-2 ore
3. Playlist dance — Crea una playlist e balla in casa — 45 min
4. Pulizie energiche — Metti ordine con musica allegra — 1 ora
5. Esercizi fitness — Workout leggero o pilates — 30-45 min
6. Giardinaggio indoor — Cura le tue piante da appartamento — 30 min
7. Disegno e pittura — Esprimi la tua creatività — 1 ora
8. Giochi da tavolo — Sfida la famiglia o il partner — 1-2 ore

### Attivo Fuori Casa
1. Passeggiata nel parco — Goditi la natura vicino a casa — 1 ora
2. Gita in bici — Esplora i dintorni su due ruote — 1-2 ore
3. Caffè in piazza — Assapora un espresso come un italiano — 30 min
4. Visita al mercato — Scopri prodotti locali freschi — 1 ora
5. Escursionismo leggero — Trekking su sentieri panoramici — 2-3 ore
6. Fotografia urbana — Cattura la bellezza della tua città — 1 ora
7. Sport all'aperto — Tennis, calcetto o pallavolo con amici — 1-2 ore
8. Visita a mostre — Arte e cultura in una giornata attiva — 2-3 ore

### Tranquillo Dentro Casa
1. Lettura di un buon libro — Perditi in una storia avvincente — 2 ore
2. Meditazione guidata — Trova pace e serenità — 20-30 min
3. Ascolto di musica classica — Lasciati cullare dalle note — 1 ora
4. Scrittura creativa — Scrivi riflessioni o un diario — 45 min
5. Tè e contemplazione — Momento di pace con una tazza calda — 30 min
6. Film e Serie — Maratona di film italiani o esteri — 2-3 ore
7. Puzzle e rompicapi — Mantieni la mente attiva — 1 ora
8. Ricamo e craft — Lavori manuali rilassanti — 1-2 ore

### Tranquillo Fuori Casa
1. Lettura in giardino — Goditi un libro all'aria aperta — 1-2 ore
2. Passeggiata al tramonto — Osserva i colori del cielo — 45 min
3. Picnic al parco — Merenda tranquilla con vista — 1 ora
4. Visita a un museo tranquillo — Arte senza fretta — 2 ore
5. Osservazione uccelli — Contempla la natura in pace — 1 ora
6. Giornata in spiaggia — Relax sul mare (estate) — 3-4 ore
7. Viaggio in treno — Escursione giornaliera in un borgo — Intera giornata
8. Fotografia naturalistica — Cattura momenti di quiete — 1-2 ore

---

## 9. Checklist Implementazione

### Fase 1: Struttura Base
- [ ] Creare struttura cartelle (css/, js/)
- [ ] Implementare index.html semantico
- [ ] Collegare fogli di stile CSS
- [ ] Collegare script JavaScript

### Fase 2: Stili CSS
- [ ] Definire CSS variables (colors, spacing, typography)
- [ ] Implementare stili base (reset, body, typography)
- [ ] Creare stili componenti (buttons, cards)
- [ ] Implementare animazioni e transizioni
- [ ] Responsive design (media queries)

### Fase 3: Logica JavaScript
- [ ] Creare database attività (data.js)
- [ ] Implementare funzioni utility (utils.js)
- [ ] Creare generatori componenti HTML (components.js)
- [ ] Implementare logica generazione attività (logic.js)
- [ ] Collegare tutto in app.js

### Fase 4: Interazioni
- [ ] Implementare selezione tipo giornata
- [ ] Implementare toggle orario
- [ ] Implementare generazione attività
- [ ] Implementare sistema preferiti (localStorage)
- [ ] Animazioni interazione

### Fase 5: Polish
- [ ] Test responsive su più dispositivi
- [ ] Verificare accessibilità
- [ ] Ottimizzare performance
- [ ] Test localStorage
- [ ] Verificare fallback font e CDN

---

## 10. Note Finali per lo Sviluppatore

- Il progetto è interamente in **italiano** — nessuna stringa in inglese nell'interfaccia
- Tutti i file devono essere **commentati** per facilitare future modifiche
- L'architettura deve permettere **aggiunte facili** (nuove attività, nuove funzionalità)
- Il tono deve essere **sempre positivo e accogliente**
- Prevedere sempre **stati UI** per ogni interazione (hover, active, disabled)
- Ottimizzare per **mobile-first** data la natura dell'applicazione

---

*Documento creato per il progetto "Fare La Dolce Vita" — Versione 1.0*
