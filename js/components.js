/**
 * =====================================================
 * COMPONENTS.JS — Fare La Dolce Vita
 * =====================================================
 */

const Components = {
    
    // Timeline
    createTimelineSection: function(timelineItems = [], giornata = null) {
        const periodi = ['mattina', 'mezzogiorno', 'pomeriggio', 'sera', 'notte'];
        const periodiIcone = {mattina:'fa-sun',mezzogiorno:'fa-sun',pomeriggio:'fa-cloud-sun',sera:'fa-moon',notte:'fa-star'};
        const periodiLabel = {mattina:'☀️ Mattina',mezzogiorno:'🌤️ Mezzogiorno',pomeriggio:'⛅ Pomeriggio',sera:'🌙 Sera',notte:'⭐ Notte'};
        
        let timelineHtml = periodi.map(periodo => {
            const itemsInPeriodo = timelineItems.filter(item => item.periodo === periodo);
            const itemsHtml = itemsInPeriodo.map((item, i) => this.createTimelineItem(item, i)).join('');
            
            return `
                <div class="timeline-period" data-period="${periodo}">
                    <div class="timeline-period-header">
                        <div class="timeline-period-icon"><i class="fa-solid ${periodiIcone[periodo]}"></i></div>
                        <span class="timeline-period-label">${periodiLabel[periodo]}</span>
                    </div>
                    <div class="timeline-period-items">${itemsHtml || '<div class="timeline-empty">+</div>'}</div>
                    <button class="timeline-add-btn" data-period="${periodo}"><i class="fa-solid fa-plus"></i></button>
                </div>
            `;
        }).join('');
        
        return `
            <section id="timeline" class="timeline-section">
                <div class="container">
                    <header class="timeline-header">
                        <div class="timeline-title-area">
                            <h2><i class="fa-solid fa-calendar-day"></i> La Tua Giornata</h2>
                            <p class="timeline-date">${giornata ? Utils.formatDate(giornata.data) : Utils.formatDate(new Date())}</p>
                        </div>
                        <div class="timeline-actions">
                            <button class="btn btn--primary btn--sm" id="save-giornata"><i class="fa-solid fa-save"></i> Salva</button>
                            <button class="btn btn--ghost btn--sm" id="reset-giornata"><i class="fa-solid fa-trash"></i> Reset</button>
                        </div>
                    </header>
                    <div class="timeline-container">${timelineHtml}</div>
                </div>
            </section>
        `;
    },
    
    createTimelineItem: function(item, index = 0) {
        return `
            <div class="timeline-item" data-timeline-id="${item.id}" data-period="${item.periodo}">
                <div class="timeline-item-content">
                    <div class="timeline-item-icon"><i class="fa-solid ${item.icona || 'fa-star'}"></i></div>
                    <div class="timeline-item-info">
                        <h4 class="timeline-item-title">${item.titolo}</h4>
                        ${item.durata ? `<span class="timeline-item-duration"><i class="fa-regular fa-clock"></i> ${item.durata}</span>` : ''}
                    </div>
                </div>
                <div class="timeline-item-actions">
                    <button class="timeline-item-btn delete" data-action="delete"><i class="fa-solid fa-trash"></i></button>
                </div>
            </div>
        `;
    },
    
    // Giornate Salvate
    createSavedDaysSection: function(giornate = []) {
        if (giornate.length === 0) {
            return `
                <section id="saved-days" class="saved-days-section">
                    <div class="container">
                        <div class="no-saved-days">
                            <i class="fa-solid fa-calendar-xmark" style="font-size:3rem;margin-bottom:1rem;opacity:0.3"></i>
                            <p>Nessuna giornata salvata ancora.<br>Compila la timeline e clicca "Salva"!</p>
                        </div>
                    </div>
                </section>
            `;
        }
        
        const daysHtml = giornate.map(g => `
            <div class="saved-day-card" data-giornata-id="${g.id}">
                <h4>${g.nome}</h4>
                <div class="saved-day-meta">
                    <span><i class="fa-regular fa-calendar"></i> ${Utils.formatDate(g.data)}</span>
                    <span class="saved-day-count">${g.timeline?.length || 0} attività</span>
                </div>
                <div class="saved-day-actions">
                    <button class="btn btn--primary btn--sm load-giornata" data-id="${g.id}"><i class="fa-solid fa-upload"></i> Carica</button>
                    <button class="btn btn--ghost btn--sm delete-giornata" data-id="${g.id}"><i class="fa-solid fa-trash"></i></button>
                </div>
            </div>
        `).join('');
        
        return `
            <section id="saved-days" class="saved-days-section">
                <div class="container">
                    <header class="saved-days-header">
                        <h2><i class="fa-solid fa-clock-rotate-left"></i> Giornate Salvate</h2>
                        <span style="color:var(--color-text-muted)">${giornate.length} giornate</span>
                    </header>
                    <div class="saved-days-list">${daysHtml}</div>
                </div>
            </section>
        `;
    },
    
    // Modal aggiungi attività
    createAddActivityModal: function(activities = [], periodo = 'mattina') {
        const groups = [
            {id:'attivo_dentro',titolo:'⚡ Attivo in Casa',ids:()=>activities.filter(a=>a.id<=10)},
            {id:'attivo_fuori',titolo:'🚶 Attivo Fuori',ids:()=>activities.filter(a=>a.id>10&&a.id<=20)},
            {id:'tranquillo_dentro',titolo:'🛋️ Relax in Casa',ids:()=>activities.filter(a=>a.id>20&&a.id<=30)},
            {id:'tranquillo_fuori',titolo:'🌳 Relax Fuori',ids:()=>activities.filter(a=>a.id>30)}
        ];
        
        const groupsHtml = groups.map(g => {
            const acts = g.ids();
            if (acts.length === 0) return '';
            return `
                <div class="activity-group">
                    <h4 class="activity-group-title">${g.titolo}</h4>
                    <div class="activity-group-items">
                        ${acts.map(a => `
                            <button class="activity-option" data-id="${a.id}" data-titolo="${a.titolo}" data-desc="${a.descrizione||''}" data-icona="${a.icona}" data-durata="${a.durata}" data-periodo="${periodo}">
                                <i class="fa-solid ${a.icona}"></i>
                                <span>${a.titolo}</span>
                            </button>
                        `).join('')}
                    </div>
                </div>
            `;
        }).join('');
        
        return `
            <div class="modal-overlay" id="add-activity-modal">
                <div class="modal-content">
                    <header class="modal-header">
                        <h3><i class="fa-solid fa-plus-circle"></i> Aggiungi ad "${periodo}"</h3>
                        <button class="modal-close" id="close-modal"><i class="fa-solid fa-xmark"></i></button>
                    </header>
                    <div class="modal-body">
                        ${groupsHtml}
                    </div>
                </div>
            </div>
        `;
    },
    
    // Card tipo giornata
    createDayTypeCard: function(tipo, isSelected = false) {
        return `
            <div class="day-type-card day-type-card--${tipo.colore} ${isSelected?'selected':''}" data-type="${tipo.id}" role="button" tabindex="0">
                <span class="day-type-check"><i class="fa-solid fa-check"></i></span>
                <div class="day-type-icon"><i class="fa-solid ${tipo.icona}"></i></div>
                <h3 class="day-type-title">${tipo.titolo}</h3>
                <p class="day-type-description">${tipo.descrizione}</p>
            </div>
        `;
    },
    
    // Card attività
    createActivityCard: function(activity, isFavorite = false, index = 0) {
        let badgeClass = 'primary';
        let badgeText = 'Dentro Casa';
        if (activity.id <= 10) {badgeClass='primary';badgeText='Dentro Casa';}
        else if (activity.id <= 20) {badgeClass='secondary';badgeText='Fuori Casa';}
        else if (activity.id <= 30) {badgeClass='accent';badgeText='Relax Casa';}
        else {badgeClass='success';badgeText='Relax Esterno';}
        
        return `
            <article class="activity-card" data-activity-id="${activity.id}">
                <span class="activity-type-badge badge badge--${badgeClass}">${badgeText}</span>
                <div class="activity-icon-wrapper"><i class="activity-icon fa-solid ${activity.icona}"></i></div>
                <div class="activity-content">
                    <h3 class="activity-title">${activity.titolo}</h3>
                    <p class="activity-description">${activity.descrizione}</p>
                    <div class="activity-footer">
                        <span class="activity-duration"><i class="fa-regular fa-clock"></i> ${activity.durata}</span>
                        <div class="activity-actions">
                            <button class="heart-btn ${isFavorite?'favorited':''}" data-id="${activity.id}"><i class="heart-icon fa${isFavorite?'-solid':'r'} fa-heart"></i></button>
                            <button class="btn btn--primary btn--sm add-to-timeline" data-id="${activity.id}"><i class="fa-solid fa-plus"></i></button>
                        </div>
                    </div>
                </div>
            </article>
        `;
    },
    
    createEmptyState: function() {
        return `
            <div class="empty-state">
                <div class="empty-state-icon"><i class="fa-regular fa-lightbulb"></i></div>
                <h3>Seleziona un tipo di giornata</h3>
                <p>Clicca sulle card sopra per vedere le attività disponibili.</p>
            </div>
        `;
    },
    
    createTimeToggle: function(activeTime = 'mattina') {
        const times = [
            {id:'mattina',label:'☀️ Mattina'},
            {id:'mezzogiorno',label:'🌤️ Mezzogiorno'},
            {id:'pomeriggio',label:'⛅ Pomeriggio'},
            {id:'sera',label:'🌙 Sera'},
            {id:'notte',label:'⭐ Notte'}
        ];
        
        return `
            <div class="time-toggle-container">
                <span class="time-toggle-label">Periodo:</span>
                <div class="time-toggle">
                    ${times.map(t => `<button class="time-toggle-btn ${t.id===activeTime?'active':''}" data-time="${t.id}">${t.label}</button>`).join('')}
                </div>
            </div>
        `;
    },
    
    createHeader: function() {
        return `
            <header class="site-header">
                <div class="container">
                    <a href="#" class="logo"><span class="logo-icon">🌿</span><span>Fare La Dolce Vita</span></a>
                    <nav>
                        <a href="#day-selector" class="btn btn--ghost btn--sm"><i class="fa-solid fa-calendar-day"></i> <span>Giorno</span></a>
                        <a href="#activities" class="btn btn--ghost btn--sm"><i class="fa-solid fa-list-check"></i> <span>Attività</span></a>
                    </nav>
                </div>
            </header>
        `;
    },
    
    createHero: function() {
        return `
            <section id="hero" class="hero">
                <span class="hero-decoration hero-decoration--left">☀️</span>
                <span class="hero-decoration hero-decoration--right">🍋</span>
                <div class="container hero-content">
                    <h1 class="hero-title">Fare La Dolce Vita:<br>Essere felici a modo tuo</h1>
                    <p class="hero-subtitle">Ogni giorno è un'opportunità. Scegli il tipo di giornata e lasciati ispirare!</p>
                    <div class="hero-cta">
                        <a href="#day-selector" class="btn btn--primary btn--lg btn--cta"><i class="fa-solid fa-calendar-plus"></i> Inizia Ora</a>
                    </div>
                </div>
            </section>
        `;
    },
    
    createDaySelectorSection: function(selectedTypes = [], activeTime = 'mattina') {
        const cards = Object.values(TIPI_GIORNATA).map(tipo => 
            this.createDayTypeCard(tipo, selectedTypes.includes(tipo.id))
        ).join('');
        
        return `
            <section id="day-selector" class="day-selector">
                <div class="container">
                    <header class="section-header">
                        <h2>Scegli il tuo giorno</h2>
                        <p>Seleziona una o più opzioni per scoprire attività perfette</p>
                    </header>
                    <div class="day-types-grid" role="group">${cards}</div>
                    ${this.createTimeToggle(activeTime)}
                </div>
            </section>
        `;
    },
    
    createActivitiesSection: function(activities = [], hasSelection = false) {
        let content;
        if (!hasSelection || activities.length === 0) {
            content = this.createEmptyState();
        } else {
            content = activities.map((a,i) => this.createActivityCard(a, false, i)).join('');
        }
        
        return `
            <section id="activities" class="activities-section">
                <div class="container">
                    <header class="section-header">
                        <h2>Attività</h2>
                        ${hasSelection ? '<p>Clicca + per aggiungere alla timeline</p>' : ''}
                    </header>
                    <div class="activities-grid" id="activities-container">${content}</div>
                </div>
            </section>
        `;
    },
    
    createFooter: function() {
        return `
            <footer class="site-footer">
                <div class="container">
                    <p class="footer-message">"La dolce vita non è una destinazione, è un modo di essere."</p>
                    <p class="footer-credits">🌿 Fare La Dolce Vita 2024 — Fatto con ❤️ in Italia</p>
                </div>
            </footer>
        `;
    },
    
    createFavoritesToggle: function(count = 0) {
        return `
            <div class="favorites-toggle">
                <button class="btn btn--primary btn-icon btn--lg" id="open-favorites" title="Preferiti">
                    <i class="fa-solid fa-heart"></i>
                    ${count > 0 ? `<span class="favorites-count">${count}</span>` : ''}
                </button>
            </div>
        `;
    },
    
    createFavoritesPanel: function(favorites = []) {
        return `
            <aside class="favorites-panel" id="favorites-panel">
                <header class="favorites-panel-header">
                    <h2 class="favorites-panel-title"><i class="fa-solid fa-heart"></i> Preferiti</h2>
                    <button class="favorites-panel-close btn btn--ghost" id="close-favorites"><i class="fa-solid fa-xmark"></i></button>
                </header>
                <div class="favorites-panel-content">
                    ${favorites.length > 0 ? 
                        `<div class="favorites-list">${favorites.map(a => this.createActivityCard(a, true)).join('')}</div>` :
                        '<div class="favorites-empty"><p>Nessun preferito ancora.<br>Clicca ❤️ per salvare!</p></div>'
                    }
                </div>
            </aside>
            <div class="favorites-overlay" id="favorites-overlay"></div>
        `;
    }
};
