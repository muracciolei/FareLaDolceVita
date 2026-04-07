/**
 * APP.JS — Fare La Dolce Vita
 */

const App = {
    state: {
        selectedTypes: [],
        activePeriod: 'mattina',
        currentGiornataId: null,
        timelineItems: [],
        initialized: false
    },
    
    init: async function() {
        if (this.state.initialized) return;
        this.state.initialized = true;
        
        console.log('🚀 Inizializzazione...');
        
        try {
            await Utils.initDB();
            console.log('✅ IndexedDB pronto');
        } catch (e) {
            console.error('❌ Errore:', e);
        }
        
        await this.renderAll();
        this.bindEvents();
        console.log('✅ App pronta!');
    },
    
    renderAll: async function() {
        const app = document.getElementById('app');
        if (!app) return;
        
        const favorites = await Utils.getFavorites();
        const savedDays = await Utils.getGiornate();
        const activities = this.getActivities();
        
        app.innerHTML = `
            ${Components.createFavoritesPanel(favorites)}
            ${Components.createHeader()}
            <main>
                ${Components.createHero()}
                ${Components.createDaySelectorSection(this.state.selectedTypes, this.state.activePeriod)}
                ${Components.createActivitiesSection(activities, this.state.selectedTypes.length > 0)}
                ${Components.createTimelineSection(this.state.timelineItems)}
                ${Components.createSavedDaysSection(savedDays)}
            </main>
            ${Components.createFooter()}
            ${Components.createFavoritesToggle(favorites.length)}
        `;
        
        document.body.classList.add('loaded');
    },
    
    getActivities: function() {
        if (this.state.selectedTypes.length === 0) return [];
        let all = [];
        this.state.selectedTypes.forEach(id => {
            const acts = ATTIVITA_DATABASE[id] || [];
            all = all.concat(acts);
        });
        return Utils.shuffleArray(all);
    },
    
    findActivityById: function(id) {
        for (const key in ATTIVITA_DATABASE) {
            const act = ATTIVITA_DATABASE[key].find(a => a.id === id);
            if (act) return act;
        }
        return null;
    },
    
    bindEvents: function() {
        // Day type cards
        document.querySelectorAll('.day-type-card').forEach(card => {
            card.addEventListener('click', () => this.handleDayTypeClick(card));
            card.addEventListener('keydown', e => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.handleDayTypeClick(card);
                }
            });
        });
        
        // Time toggle
        document.querySelectorAll('.time-toggle-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                this.state.activePeriod = btn.dataset.time;
                document.querySelectorAll('.time-toggle-btn').forEach(b => 
                    b.classList.toggle('active', b === btn)
                );
            });
        });
        
        // Activity heart buttons
        document.querySelectorAll('.activity-card .heart-btn, .favorites-panel .heart-btn').forEach(btn => {
            btn.addEventListener('click', e => {
                e.stopPropagation();
                this.handleFavoriteToggle(parseInt(btn.dataset.id));
            });
        });
        
        // Add to timeline buttons
        document.querySelectorAll('.add-to-timeline').forEach(btn => {
            btn.addEventListener('click', e => {
                e.stopPropagation();
                this.handleAddToTimeline(parseInt(btn.dataset.id));
            });
        });
        
        // Timeline buttons
        this.bindTimelineEvents();
        
        // Saved days events
        this.bindSavedDaysEvents();
        
        // Favorites panel
        const openBtn = document.getElementById('open-favorites');
        const closeBtn = document.getElementById('close-favorites');
        const overlay = document.getElementById('favorites-overlay');
        if (openBtn) openBtn.addEventListener('click', () => this.openFavoritesPanel());
        if (closeBtn) closeBtn.addEventListener('click', () => this.closeFavoritesPanel());
        if (overlay) overlay.addEventListener('click', () => this.closeFavoritesPanel());
        
        // Smooth scroll
        document.querySelectorAll('a[href^="#"]').forEach(link => {
            link.addEventListener('click', e => {
                const href = link.getAttribute('href');
                if (href === '#') return;
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            });
        });
    },
    
    bindTimelineEvents: function() {
        const saveBtn = document.getElementById('save-giornata');
        const resetBtn = document.getElementById('reset-giornata');
        
        if (saveBtn) saveBtn.addEventListener('click', () => this.handleSave());
        if (resetBtn) resetBtn.addEventListener('click', () => this.handleReset());
        
        document.querySelectorAll('.timeline-add-btn').forEach(btn => {
            btn.addEventListener('click', () => this.handleOpenModal(btn.dataset.period));
        });
        
        document.querySelectorAll('.timeline-item-btn.delete').forEach(btn => {
            btn.addEventListener('click', e => {
                e.stopPropagation();
                const item = btn.closest('.timeline-item');
                if (item) this.handleRemoveItem(parseInt(item.dataset.timelineId));
            });
        });
    },
    
    bindSavedDaysEvents: function() {
        document.querySelectorAll('.load-giornata').forEach(btn => {
            btn.addEventListener('click', e => {
                e.stopPropagation();
                this.handleLoadGiornata(parseInt(btn.dataset.id));
            });
        });
        
        document.querySelectorAll('.delete-giornata').forEach(btn => {
            btn.addEventListener('click', e => {
                e.stopPropagation();
                if (confirm('Eliminare questa giornata?')) {
                    this.handleDeleteGiornata(parseInt(btn.dataset.id));
                }
            });
        });
    },
    
    handleDayTypeClick: function(card) {
        const typeId = card.dataset.type;
        
        if (this.state.selectedTypes.includes(typeId)) {
            this.state.selectedTypes = this.state.selectedTypes.filter(id => id !== typeId);
        } else {
            this.state.selectedTypes.push(typeId);
        }
        
        document.querySelectorAll('.day-type-card').forEach(c => {
            const isSelected = this.state.selectedTypes.includes(c.dataset.type);
            c.classList.toggle('selected', isSelected);
        });
        
        this.renderActivities();
    },
    
    renderActivities: function() {
        const container = document.getElementById('activities-container');
        if (!container) return;
        
        const activities = this.getActivities();
        if (activities.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state-icon"><i class="fa-regular fa-lightbulb"></i></div>
                    <h3>Seleziona un tipo di giornata</h3>
                    <p>Clicca sulle card sopra per vedere le attività.</p>
                </div>
            `;
        } else {
            container.innerHTML = activities.map((a, i) => Components.createActivityCard(a, false, i)).join('');
            
            // Re-bind heart and add buttons
            container.querySelectorAll('.heart-btn').forEach(btn => {
                btn.addEventListener('click', e => {
                    e.stopPropagation();
                    this.handleFavoriteToggle(parseInt(btn.dataset.id));
                });
            });
            
            container.querySelectorAll('.add-to-timeline').forEach(btn => {
                btn.addEventListener('click', e => {
                    e.stopPropagation();
                    this.handleAddToTimeline(parseInt(btn.dataset.id));
                });
            });
        }
    },
    
    handleAddToTimeline: function(activityId) {
        const activity = this.findActivityById(activityId);
        if (!activity) return;
        
        this.state.timelineItems.push({
            id: Date.now(),
            ...activity,
            periodo: this.state.activePeriod
        });
        
        this.renderTimeline();
        this.showToast(`"${activity.titolo}" aggiunto!`);
    },
    
    renderTimeline: function() {
        const section = document.getElementById('timeline');
        if (!section) return;
        
        const nuova = Components.createTimelineSection(this.state.timelineItems);
        section.outerHTML = nuova;
        this.bindTimelineEvents();
    },
    
    handleOpenModal: function(periodo) {
        const activities = this.getActivities();
        
        if (activities.length === 0) {
            this.showToast('Seleziona prima un tipo di giornata!');
            return;
        }
        
        const existing = document.getElementById('add-activity-modal');
        if (existing) existing.remove();
        
        document.body.insertAdjacentHTML('beforeend', Components.createAddActivityModal(activities, periodo));
        
        const modal = document.getElementById('add-activity-modal');
        
        document.getElementById('close-modal').addEventListener('click', () => this.closeModal());
        modal.addEventListener('click', e => { if (e.target === modal) this.closeModal(); });
        
        modal.querySelectorAll('.activity-option').forEach(opt => {
            opt.addEventListener('click', () => {
                this.state.timelineItems.push({
                    id: Date.now(),
                    activityId: parseInt(opt.dataset.id),
                    titolo: opt.dataset.titolo,
                    descrizione: opt.dataset.desc,
                    icona: opt.dataset.icona,
                    durata: opt.dataset.durata,
                    periodo: opt.dataset.periodo
                });
                this.renderTimeline();
                this.closeModal();
                this.showToast(`"${opt.dataset.titolo}" aggiunto!`);
            });
        });
        
        document.body.style.overflow = 'hidden';
    },
    
    closeModal: function() {
        const modal = document.getElementById('add-activity-modal');
        if (modal) modal.remove();
        document.body.style.overflow = '';
    },
    
    handleRemoveItem: function(itemId) {
        this.state.timelineItems = this.state.timelineItems.filter(item => item.id !== itemId);
        this.renderTimeline();
        this.showToast('Rimosso');
    },
    
    handleSave: async function() {
        if (this.state.timelineItems.length === 0) {
            this.showToast('Aggiungi attività prima di salvare!');
            return;
        }
        
        const giornata = {
            nome: `Giornata ${new Date().toLocaleDateString('it-IT')}`,
            tipiSelezionati: this.state.selectedTypes,
            timeline: [...this.state.timelineItems]
        };
        
        if (this.state.currentGiornataId) {
            giornata.id = this.state.currentGiornataId;
            await Utils.updateGiornata(giornata);
        } else {
            const id = await Utils.saveGiornata(giornata);
            this.state.currentGiornataId = id;
        }
        
        this.showToast('💾 Giornata salvata!');
        await this.renderSavedDays();
    },
    
    handleReset: function() {
        if (this.state.timelineItems.length === 0) return;
        if (!confirm('Svuotare la timeline?')) return;
        
        this.state.timelineItems = [];
        this.state.currentGiornataId = null;
        this.renderTimeline();
        this.showToast('Timeline svuotata');
    },
    
    renderSavedDays: async function() {
        const section = document.getElementById('saved-days');
        if (!section) return;
        
        const savedDays = await Utils.getGiornate();
        const nuova = Components.createSavedDaysSection(savedDays);
        section.outerHTML = nuova;
        this.bindSavedDaysEvents();
    },
    
    handleLoadGiornata: async function(id) {
        const giornate = await Utils.getGiornate();
        const giornata = giornate.find(g => g.id === id);
        
        if (!giornata) return;
        
        this.state.currentGiornataId = id;
        this.state.timelineItems = [...giornata.timeline];
        this.state.selectedTypes = giornata.tipiSelezionati || [];
        
        // Update day type cards
        document.querySelectorAll('.day-type-card').forEach(c => {
            c.classList.toggle('selected', this.state.selectedTypes.includes(c.dataset.type));
        });
        
        this.renderTimeline();
        this.renderActivities();
        this.showToast('🕐 Giornata caricata!');
        
        document.getElementById('timeline')?.scrollIntoView({ behavior: 'smooth' });
    },
    
    handleDeleteGiornata: async function(id) {
        await Utils.deleteGiornata(id);
        this.showToast('Giornata eliminata');
        await this.renderSavedDays();
    },
    
    handleFavoriteToggle: async function(activityId) {
        const activity = this.findActivityById(activityId);
        if (!activity) return;
        
        const isFav = await Utils.isFavorite(activityId);
        
        if (isFav) {
            await Utils.removeFromFavorites(activityId);
            this.showToast('Rimosso dai preferiti');
        } else {
            await Utils.saveToFavorites(activity);
            this.showToast('💜 Aggiunto!');
        }
        
        // Update button
        const btn = document.querySelector(`.heart-btn[data-id="${activityId}"]`);
        if (btn) btn.classList.toggle('favorited', !isFav);
        
        // Update count
        const count = await Utils.getFavoritesCount();
        const toggle = document.querySelector('.favorites-toggle');
        if (toggle) {
            const badge = toggle.querySelector('.favorites-count');
            if (badge) badge.textContent = count;
            else toggle.querySelector('button').insertAdjacentHTML('beforeend', `<span class="favorites-count">${count}</span>`);
        }
    },
    
    openFavoritesPanel: function() {
        document.getElementById('favorites-panel')?.classList.add('open');
        document.getElementById('favorites-overlay')?.classList.add('open');
        document.body.style.overflow = 'hidden';
    },
    
    closeFavoritesPanel: function() {
        document.getElementById('favorites-panel')?.classList.remove('open');
        document.getElementById('favorites-overlay')?.classList.remove('open');
        document.body.style.overflow = '';
    },
    
    showToast: function(msg) {
        const existing = document.querySelector('.toast-message');
        if (existing) existing.remove();
        
        const toast = document.createElement('div');
        toast.className = 'toast-message';
        toast.textContent = msg;
        toast.style.cssText = `
            position:fixed;bottom:100px;left:50%;transform:translateX(-50%);
            background:#3E2723;color:white;padding:12px 24px;border-radius:50px;
            font-size:14px;z-index:9999;animation:fadeInUp 0.3s;
            box-shadow:0 4px 20px rgba(0,0,0,0.2);
        `;
        
        document.body.appendChild(toast);
        setTimeout(() => {
            toast.style.animation = 'fadeOut 0.3s forwards';
            setTimeout(() => toast.remove(), 300);
        }, 2000);
    }
};

document.addEventListener('DOMContentLoaded', () => App.init());
window.App = App;
