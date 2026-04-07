/**
 * =====================================================
 * LOGIC.JS — Fare La Dolce Vita
 * =====================================================
 * File: js/logic.js
 * Descrizione: Logica di business per la generazione
 *              delle attività e gestione dello stato.
 * =====================================================
 */

const ActivityGenerator = {
    
    // Stato corrente dell'applicazione
    state: {
        selectedTypes: [],      // Tipi di giornata selezionati
        activeTime: 'pomeriggio', // Orario attivo
        currentActivities: [],   // Attività attualmente visualizzate
        isLoading: false        // Se sta caricando
    },
    
    /**
     * =====================================================
     * GETTER E SETTER STATO
     * =====================================================
     */
    
    /**
     * Ottiene i tipi selezionati
     * @returns {Array} - Array di ID tipi selezionati
     */
    getSelectedTypes: function() {
        return [...this.state.selectedTypes];
    },
    
    /**
     * Imposta i tipi selezionati
     * @param {Array} types - Array di ID tipi
     */
    setSelectedTypes: function(types) {
        this.state.selectedTypes = [...types];
    },
    
    /**
     * Aggiunge un tipo alla selezione
     * @param {string} typeId - ID del tipo da aggiungere
     */
    addType: function(typeId) {
        if (!this.state.selectedTypes.includes(typeId)) {
            this.state.selectedTypes.push(typeId);
        }
    },
    
    /**
     * Rimuove un tipo dalla selezione
     * @param {string} typeId - ID del tipo da rimuovere
     */
    removeType: function(typeId) {
        this.state.selectedTypes = this.state.selectedTypes.filter(id => id !== typeId);
    },
    
    /**
     * Toggle sulla selezione di un tipo
     * @param {string} typeId - ID del tipo da togglare
     * @returns {boolean} - True se aggiunto, false se rimosso
     */
    toggleType: function(typeId) {
        if (this.state.selectedTypes.includes(typeId)) {
            this.removeType(typeId);
            return false;
        } else {
            this.addType(typeId);
            return true;
        }
    },
    
    /**
     * Controlla se un tipo è selezionato
     * @param {string} typeId - ID del tipo da controllare
     * @returns {boolean}
     */
    isTypeSelected: function(typeId) {
        return this.state.selectedTypes.includes(typeId);
    },
    
    /**
     * Svuota la selezione
     */
    clearSelection: function() {
        this.state.selectedTypes = [];
    },
    
    /**
     * Ottiene l'orario attivo
     * @returns {string}
     */
    getActiveTime: function() {
        return this.state.activeTime;
    },
    
    /**
     * Imposta l'orario attivo
     * @param {string} time - Orario (mattina/pomeriggio/sera)
     */
    setActiveTime: function(time) {
        this.state.activeTime = time;
    },
    
    
    /**
     * =====================================================
     * GENERAZIONE ATTIVITÀ
     * =====================================================
     */
    
    /**
     * Ottiene le attività per un tipo specifico
     * @param {string} typeId - ID del tipo
     * @returns {Array} - Array di attività
     */
    getActivitiesByType: function(typeId) {
        return ATTIVITA_DATABASE[typeId] || [];
    },
    
    /**
     * Ottiene tutte le attività per i tipi selezionati
     * @returns {Array} - Array combinato di attività
     */
    getAllActivitiesForSelectedTypes: function() {
        let allActivities = [];
        
        this.state.selectedTypes.forEach(typeId => {
            const activities = this.getActivitiesByType(typeId);
            allActivities = allActivities.concat(activities);
        });
        
        return allActivities;
    },
    
    /**
     * Genera un numero specifico di attività casuali
     * @param {number} count - Numero di attività da generare (default: tutte)
     * @returns {Array} - Array di attività casuali
     */
    generateActivities: function(count = null) {
        const allActivities = this.getAllActivitiesForSelectedTypes();
        
        if (count === null || count >= allActivities.length) {
            // Mescola e restituisci tutte
            this.state.currentActivities = Utils.shuffleArray(allActivities);
        } else {
            // Prendi un numero specifico
            this.state.currentActivities = Utils.getRandomItems(allActivities, count);
        }
        
        return this.state.currentActivities;
    },
    
    /**
     * Rigenera le attività (mescola di nuovo)
     * @returns {Array} - Nuovo array di attività
     */
    regenerateActivities: function() {
        return this.generateActivities();
    },
    
    /**
     * Ottiene le attività correnti
     * @returns {Array}
     */
    getCurrentActivities: function() {
        return [...this.state.currentActivities];
    },
    
    
    /**
     * =====================================================
     * FILTRI AVANZATI
     * =====================================================
     */
    
    /**
     * Filtra le attività per durata
     * @param {string} maxDuration - Durata massima (es. "30 min", "1 ora")
     * @returns {Array} - Attività filtrate
     */
    filterByDuration: function(maxDuration) {
        // Logica semplificata - può essere estesa
        const durationMap = {
            '30 min': 30,
            '45 min': 45,
            '1 ora': 60,
            '1-2 ore': 120,
            '2-3 ore': 180,
            '3-4 ore': 240,
            'Intera giornata': 480
        };
        
        const maxMinutes = durationMap[maxDuration] || 60;
        
        return this.state.currentActivities.filter(activity => {
            const activityMinutes = durationMap[activity.durata] || 60;
            return activityMinutes <= maxMinutes;
        });
    },
    
    /**
     * Ottiene statistiche sulle attività selezionate
     * @returns {Object} - Statistiche
     */
    getStats: function() {
        const activities = this.getAllActivitiesForSelectedTypes();
        
        return {
            totalActivities: activities.length,
            byType: this.state.selectedTypes.reduce((acc, typeId) => {
                acc[typeId] = this.getActivitiesByType(typeId).length;
                return acc;
            }, {}),
            selectedTypes: this.state.selectedTypes.length
        };
    },
    
    
    /**
     * =====================================================
     * ESPORTAZIONE / IMPORT STATO
     * =====================================================
     */
    
    /**
     * Esporta lo stato corrente (per debug o salvataggio)
     * @returns {Object} - Stato serializzabile
     */
    exportState: function() {
        return {
            selectedTypes: [...this.state.selectedTypes],
            activeTime: this.state.activeTime,
            currentActivitiesCount: this.state.currentActivities.length,
            favoritesCount: Utils.getFavoritesCount()
        };
    },
    
    /**
     * Reimposta lo stato
     */
    reset: function() {
        this.state.selectedTypes = [];
        this.state.activeTime = 'pomeriggio';
        this.state.currentActivities = [];
        this.state.isLoading = false;
    }
};


/**
 * =====================================================
 * ESPORTAZIONE
 * =====================================================
 */

if (typeof module !== 'undefined' && module.exports) {
    module.exports = ActivityGenerator;
}
