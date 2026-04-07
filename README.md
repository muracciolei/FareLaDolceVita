# 🌿 Fare La Dolce Vita

> Scegli il tipo di giornata e vivi la tua dolce vita!

## ⚠️ Importante - Server Locale

Per funzionare correttamente (PWA, Service Worker), l'app **deve essere aperta tramite server HTTP**:

```bash
# Opzione 1: Python (già installato su Windows)
python -m http.server 8000

# Opzione 2: Node.js
npx serve .

# Opzione 3: VS Code Live Server
# Click destro su index.html → "Open with Live Server"
```

Poi apri: **http://localhost:8000**

---

## ✨ Funzionalità

### 📋 Tipi di Giornata
- **Giorno Attivo Dentro Casa** - Yoga, cucina, pulizie
- **Giorno Attivo Fuori Casa** - Passeggiate, sport, mercati
- **Giorno Tranquillo Dentro Casa** - Lettura, meditazione, film
- **Giorno Tranquillo Fuori Casa** - Picnic, musei, tramonti

### ⏰ Timeline/Cronograma
- **5 periodi**: Mattina, Mezzogiorno, Pomeriggio, Sera, Notte
- **Aggiungere** attività con il pulsante `+`
- **Rimuovere** attività con il cestino
- **Salvare** la giornata con il pulsante "Salva"
- **Resettare** la timeline con "Reset"

### 💾 Persistenza (IndexedDB)
- Le giornate salvate rimangono anche dopo aver chiuso il browser
- Sezione "Giornate Salvate" per vedere/caricare/eliminare giornate passate
- I preferiti vengono conservati

### 📱 PWA Mobile
- **Installabile** come app sul telefono
- **Funziona offline** (con Service Worker)
- **Touch-friendly** con animazioni fluide
- **Responsive** per tutti i dispositivi

### ❤️ Sistema Preferiti
- Salva le attività che ami
- Accesso rapido dal pulsante cuore

## 🚀 Come Usare

1. **Avvia** un server locale (`python -m http.server 8000`)
2. **Apri** http://localhost:8000 nel browser
3. **Seleziona** uno o più tipi di giornata
4. **Scegli** il periodo (Mattina, Pomeriggio, etc.)
5. **Clicca** `+` nella timeline o sulle attività
6. **Seleziona** un'attività dalla modale
7. **Ripeti** per costruire la tua giornata
8. **Clicca "Salva"** per conservare la giornata

## 📁 Struttura

```
fareladolcevita/
├── index.html          # Pagina principale
├── manifest.json       # PWA manifest
├── service-worker.js   # Offline support
├── css/
│   ├── variables.css   # Colori e variabili
│   ├── style.css       # Layout mobile-first
│   ├── components.css  # Componenti UI
│   └── animations.css  # Animazioni
├── js/
│   ├── data.js        # 40 attività italiane
│   ├── utils.js       # IndexedDB utilities
│   ├── components.js  # Generator HTML
│   └── app.js         # Controller principale
└── README.md
```

## 🎨 Design

- **Mobile-first** - ottimizzato per smartphone
- **Colori caldi** ispirati all'Italia
- **Touch-friendly** - bottoni grandi, feedback immediato
- **Offline-ready** - PWA con Service Worker

## 🛠️ Per Sviluppatori

### Aggiungere nuove attività
In `js/data.js`, aggiungi elementi a `ATTIVITA_DATABASE`:

```javascript
attivo_dentro: [
    { id: 41, titolo: "Nuova Attività", descrizione: "...", icona: "fa-star", durata: "30 min" }
]
```

### Debug Service Worker
```javascript
// In console browser
navigator.serviceWorker.controller.status
// Oppure: Application > Service Workers in DevTools
```

---

*Fatto con ❤️ in Italia*
