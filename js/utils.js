/**
 * =====================================================
 * UTILS.JS — Fare La Dolce Vita
 * =====================================================
 * File: js/utils.js
 * Descrizione: Funzioni di utilità generali per gestire
 *              IndexedDB, shuffle, e altre operazioni comuni.
 * 
 * Usa IndexedDB per una persistenza più robusta dei dati.
 * =====================================================
 */

const Utils = {
    
    // Nome del database IndexedDB
    DB_NAME: 'DolceVitaDB',
    DB_VERSION: 1,
    db: null,
    
    /**
     * =====================================================
     * INIZIALIZZAZIONE INDEXEDDB
     * =====================================================
     */
    
    /**
     * Inizializza il database IndexedDB
     * @returns {Promise<IDBDatabase>}
     */
    initDB: function() {
        return new Promise((resolve, reject) => {
            if (this.db) {
                resolve(this.db);
                return;
            }
            
            const request = indexedDB.open(this.DB_NAME, this.DB_VERSION);
            
            request.onerror = () => {
                console.error('Errore apertura IndexedDB:', request.error);
                reject(request.error);
            };
            
            request.onsuccess = () => {
                this.db = request.result;
                console.log('✅ IndexedDB inizializzato');
                resolve(this.db);
            };
            
            request.onupgradeneeded = (event) => {
                const db = event.target.result;
                
                // Store per le giornate salvate
                if (!db.objectStoreNames.contains('giornate')) {
                    const store = db.createObjectStore('giornate', { keyPath: 'id', autoIncrement: true });
                    store.createIndex('data', 'data', { unique: false });
                    store.createIndex('nome', 'nome', { unique: false });
                }
                
                // Store per le attività in timeline
                if (!db.objectStoreNames.contains('timeline')) {
                    const store = db.createObjectStore('timeline', { keyPath: 'id', autoIncrement: true });
                    store.createIndex('giornataId', 'giornataId', { unique: false });
                    store.createIndex('orario', 'orario', { unique: false });
                }
                
                // Store per i preferiti
                if (!db.objectStoreNames.contains('preferiti')) {
                    db.createObjectStore('preferiti', { keyPath: 'id' });
                }
                
                console.log('✅ Database IndexedDB aggiornato');
            };
        });
    },
    
    
    /**
     * =====================================================
     * GESTIONE DATABASE GENERICA
     * =====================================================
     */
    
    /**
     * Aggiunge un elemento a uno store
     * @param {string} storeName - Nome dello store
     * @param {Object} data - Dati da salvare
     * @returns {Promise<any>}
     */
    addToStore: function(storeName, data) {
        return this.initDB().then(db => {
            return new Promise((resolve, reject) => {
                const transaction = db.transaction(storeName, 'readwrite');
                const store = transaction.objectStore(storeName);
                const request = store.add(data);
                
                request.onsuccess = () => resolve(request.result);
                request.onerror = () => reject(request.error);
            });
        });
    },
    
    /**
     * Aggiorna un elemento in uno store
     * @param {string} storeName - Nome dello store
     * @param {Object} data - Dati da aggiornare
     * @returns {Promise}
     */
    updateInStore: function(storeName, data) {
        return this.initDB().then(db => {
            return new Promise((resolve, reject) => {
                const transaction = db.transaction(storeName, 'readwrite');
                const store = transaction.objectStore(storeName);
                const request = store.put(data);
                
                request.onsuccess = () => resolve(request.result);
                request.onerror = () => reject(request.error);
            });
        });
    },
    
    /**
     * Elimina un elemento da uno store
     * @param {string} storeName - Nome dello store
     * @param {any} key - Chiave dell'elemento da eliminare
     * @returns {Promise}
     */
    deleteFromStore: function(storeName, key) {
        return this.initDB().then(db => {
            return new Promise((resolve, reject) => {
                const transaction = db.transaction(storeName, 'readwrite');
                const store = transaction.objectStore(storeName);
                const request = store.delete(key);
                
                request.onsuccess = () => resolve();
                request.onerror = () => reject(request.error);
            });
        });
    },
    
    /**
     * Ottiene tutti gli elementi da uno store
     * @param {string} storeName - Nome dello store
     * @returns {Promise<Array>}
     */
    getAllFromStore: function(storeName) {
        return this.initDB().then(db => {
            return new Promise((resolve, reject) => {
                const transaction = db.transaction(storeName, 'readonly');
                const store = transaction.objectStore(storeName);
                const request = store.getAll();
                
                request.onsuccess = () => resolve(request.result);
                request.onerror = () => reject(request.error);
            });
        });
    },
    
    /**
     * Pulisce uno store
     * @param {string} storeName - Nome dello store
     * @returns {Promise}
     */
    clearStore: function(storeName) {
        return this.initDB().then(db => {
            return new Promise((resolve, reject) => {
                const transaction = db.transaction(storeName, 'readwrite');
                const store = transaction.objectStore(storeName);
                const request = store.clear();
                
                request.onsuccess = () => resolve();
                request.onerror = () => reject(request.error);
            });
        });
    },
    
    
    /**
     * =====================================================
     * GESTIONE GIORNATE
     * =====================================================
     */
    
    /**
     * Salva una nuova giornata
     * @param {Object} giornata - Dati della giornata
     * @returns {Promise<number>} - ID della giornata salvata
     */
    saveGiornata: function(giornata) {
        const data = {
            ...giornata,
            data: new Date().toISOString(),
            dataModifica: new Date().toISOString()
        };
        return this.addToStore('giornate', data);
    },
    
    /**
     * Aggiorna una giornata esistente
     * @param {Object} giornata - Dati della giornata
     * @returns {Promise}
     */
    updateGiornata: function(giornata) {
        giornata.dataModifica = new Date().toISOString();
        return this.updateInStore('giornate', giornata);
    },
    
    /**
     * Elimina una giornata
     * @param {number} id - ID della giornata
     * @returns {Promise}
     */
    deleteGiornata: function(id) {
        return this.deleteFromStore('giornate', id);
    },
    
    /**
     * Ottiene tutte le giornate salvate
     * @returns {Promise<Array>}
     */
    getGiornate: function() {
        return this.getAllFromStore('giornate');
    },
    
    /**
     * Ottiene l'ultima giornata salvata
     * @returns {Promise<Object|null>}
     */
    getUltimaGiornata: function() {
        return this.getGiornate().then(giornate => {
            if (giornate.length === 0) return null;
            return giornate.sort((a, b) => 
                new Date(b.data) - new Date(a.data)
            )[0];
        });
    },
    
    
    /**
     * =====================================================
     * GESTIONE TIMELINE
     * =====================================================
     */
    
    /**
     * Aggiunge un'attività alla timeline
     * @param {Object} item - Item della timeline
     * @returns {Promise<number>}
     */
    addToTimeline: function(item) {
        return this.addToStore('timeline', item);
    },
    
    /**
     * Aggiorna un item della timeline
     * @param {Object} item - Item da aggiornare
     * @returns {Promise}
     */
    updateTimelineItem: function(item) {
        return this.updateInStore('timeline', item);
    },
    
    /**
     * Rimuove un'attività dalla timeline
     * @param {number} id - ID dell'item
     * @returns {Promise}
     */
    removeFromTimeline: function(id) {
        return this.deleteFromStore('timeline', id);
    },
    
    /**
     * Ottiene la timeline per una giornata
     * @param {number} giornataId - ID della giornata
     * @returns {Promise<Array>}
     */
    getTimeline: function(giornataId) {
        return this.getAllFromStore('timeline').then(items => {
            return items
                .filter(item => item.giornataId === giornataId)
                .sort((a, b) => {
                    const order = ['mattina', 'mezzogiorno', 'pomeriggio', 'sera', 'notte'];
                    return order.indexOf(a.periodo) - order.indexOf(b.periodo);
                });
        });
    },
    
    /**
     * Pulisce la timeline
     * @returns {Promise}
     */
    clearTimeline: function() {
        return this.clearStore('timeline');
    },
    
    
    /**
     * =====================================================
     * GESTIONE PREFERITI (compatibile con vecchio localStorage)
     * =====================================================
     */
    
    /**
     * Salva un elemento nei preferiti
     * @param {Object} activity - Attività da salvare
     * @returns {Promise<boolean>}
     */
    saveToFavorites: async function(activity) {
        try {
            const favorites = await this.getFavorites();
            const exists = favorites.some(fav => fav.id === activity.id);
            
            if (!exists) {
                await this.addToStore('preferiti', activity);
                return true;
            }
            return false;
        } catch (e) {
            console.error('Errore salvataggio preferito:', e);
            return false;
        }
    },
    
    /**
     * Rimuove un elemento dai preferiti
     * @param {number} activityId - ID dell'attività
     * @returns {Promise<boolean>}
     */
    removeFromFavorites: async function(activityId) {
        try {
            await this.deleteFromStore('preferiti', activityId);
            return true;
        } catch (e) {
            console.error('Errore rimozione preferito:', e);
            return false;
        }
    },
    
    /**
     * Recupera tutti i preferiti
     * @returns {Promise<Array>}
     */
    getFavorites: async function() {
        try {
            return await this.getAllFromStore('preferiti');
        } catch (e) {
            console.error('Errore lettura preferiti:', e);
            return [];
        }
    },
    
    /**
     * Controlla se un'attività è nei preferiti
     * @param {number} activityId - ID dell'attività
     * @returns {Promise<boolean>}
     */
    isFavorite: async function(activityId) {
        const favorites = await this.getFavorites();
        return favorites.some(fav => fav.id === activityId);
    },
    
    /**
     * Svuota tutti i preferiti
     * @returns {Promise}
     */
    clearFavorites: function() {
        return this.clearStore('preferiti');
    },
    
    /**
     * Ottiene il conteggio dei preferiti
     * @returns {Promise<number>}
     */
    getFavoritesCount: async function() {
        const favorites = await this.getFavorites();
        return favorites.length;
    },
    
    
    /**
     * =====================================================
     * UTILITY ARRAY
     * =====================================================
     */
    
    /**
     * Mescola un array (Fisher-Yates shuffle)
     * @param {Array} array - Array da mescolare
     * @returns {Array}
     */
    shuffleArray: function(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    },
    
    /**
     * Restituisce elementi casuali da un array
     * @param {Array} array - Array source
     * @param {number} count - Numero di elementi
     * @returns {Array}
     */
    getRandomItems: function(array, count) {
        const shuffled = this.shuffleArray(array);
        return shuffled.slice(0, Math.min(count, array.length));
    },
    
    
    /**
     * =====================================================
     * UTILITY DOM
     * =====================================================
     */
    
    /**
     * Scroll fluido a un elemento
     * @param {string|HTMLElement} target - Selettore o elemento
     * @param {number} offset - Offset in pixel
     */
    smoothScrollTo: function(target, offset = 0) {
        const element = typeof target === 'string' 
            ? document.querySelector(target) 
            : target;
        
        if (element) {
            const top = element.getBoundingClientRect().top + window.pageYOffset - offset;
            window.scrollTo({ top: top, behavior: 'smooth' });
        }
    },
    
    
    /**
     * =====================================================
     * UTILITY FORMAT
     * =====================================================
     */
    
    /**
     * Formatta una stringa con la prima lettera maiuscola
     * @param {string} str - Stringa
     * @returns {string}
     */
    capitalize: function(str) {
        if (!str) return '';
        return str.charAt(0).toUpperCase() + str.slice(1);
    },
    
    /**
     * Formatta una data per visualizzazione
     * @param {string|Date} date - Data da formattare
     * @returns {string}
     */
    formatDate: function(date) {
        const d = new Date(date);
        return d.toLocaleDateString('it-IT', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
    },
    
    /**
     * Formatta l'orario corrente
     * @returns {string}
     */
    formatTime: function() {
        return new Date().toLocaleTimeString('it-IT', {
            hour: '2-digit',
            minute: '2-digit'
        });
    },
    
    
    /**
     * =====================================================
     * UTILITY BROWSER
     * =====================================================
     */
    
    /**
     * Controlla se IndexedDB è disponibile
     * @returns {boolean}
     */
    hasIndexedDB: function() {
        return 'indexedDB' in window && window.indexedDB !== null;
    },
    
    /**
     * Controlla se l'utente è su dispositivo mobile
     * @returns {boolean}
     */
    isMobile: function() {
        return window.innerWidth < 768;
    }
};


/**
 * =====================================================
 * ESPORTAZIONE
 * =====================================================
 */

if (typeof module !== 'undefined' && module.exports) {
    module.exports = Utils;
}
