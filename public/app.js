// Lógica principal de Dulce Espera PWA (inspirada en italia-app)

const STORAGE_KEYS = {
    lmp: 'dulce_espera_lmp_v1',
    theme: 'dulce_espera_theme_v1',
    checks: 'dulce_espera_checks_v1'
};

let currentTodayDayIndex = DEFAULT_TODAY_GESTATION_DAY;
let selectedDayIndex = DEFAULT_TODAY_GESTATION_DAY;
let showAllWeeks = false;

function toLocalISODate(dateObj) {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, '0');
    const d = String(dateObj.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
}

function parseLocalDate(isoStr) {
    const [y, m, d] = isoStr.split('-').map(Number);
    return new Date(y, m - 1, d, 12, 0, 0);
}

function addDays(dateObj, days) {
    const copy = new Date(dateObj.getTime());
    copy.setDate(copy.getDate() + days);
    return copy;
}

function getDefaultLmpIso() {
    // FUM por defecto para nuevas instalaciones: 1 de septiembre de 2026.
    return '2026-09-01';
}

function getActiveLmpDate() {
    let saved = localStorage.getItem(STORAGE_KEYS.lmp);
    if (!saved || !/^\d{4}-\d{2}-\d{2}$/.test(saved)) {
        saved = getDefaultLmpIso();
        localStorage.setItem(STORAGE_KEYS.lmp, saved);
    }
    return parseLocalDate(saved);
}

function computeTodayGestationDay() {
    const lmp = getActiveLmpDate();
    const now = new Date();
    const todayNoon = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12, 0, 0);
    const diffDays = Math.round((todayNoon - lmp) / (1000 * 60 * 60 * 24));
    return Math.max(1, Math.min(TOTAL_GESTATION_DAYS, diffDays));
}

function formatShortSpanishDate(dateObj) {
    const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
    return `${dateObj.getDate()} ${months[dateObj.getMonth()]} ${dateObj.getFullYear()}`;
}

function initApp() {
    applySavedTheme();
    currentTodayDayIndex = computeTodayGestationDay();
    selectedDayIndex = currentTodayDayIndex;

    const lmpInput = document.getElementById('lmp-input');
    if (lmpInput) {
        lmpInput.value = toLocalISODate(getActiveLmpDate());
    }

    const todayData = getDayData(currentTodayDayIndex);
    const todayQuickBtn = document.getElementById('todayQuickBtn');
    if (todayQuickBtn) {
        todayQuickBtn.textContent = `📍 Hoy: ${todayData.shortLabel}`;
    }

    renderWeekStrip();
    renderSelectedDay();
    renderGuideTab();
    renderAllChecklists();
}

function renderSelectedDay() {
    const day = getDayData(selectedDayIndex);
    const lmp = getActiveLmpDate();
    const selectedCalendarDate = addDays(lmp, day.dayIndex);
    const dueDate = addDays(lmp, TOTAL_GESTATION_DAYS);

    // Hero Summary Card + Barra de Progreso
    document.getElementById('day-counter-label').textContent = `DÍA ${day.dayIndex} DE ${TOTAL_GESTATION_DAYS}`;
    document.getElementById('hero-gestation-title').textContent = day.weekLabel;

    const badge = document.getElementById('trimester-badge');
    badge.textContent = `${day.trimester}° Trimestre · Mes ${day.month}`;
    badge.className = `status-badge pulse ${day.trimester === 1 ? 't1' : day.trimester === 3 ? 't3' : ''}`;

    document.getElementById('hero-size').textContent = `~${day.lengthCm} cm · ${day.fruit}`;
    document.getElementById('hero-weight').textContent = `${day.weightLabel} · Mes ${day.month}`;
    document.getElementById('progress-percent').textContent = `${day.percent}%`;
    document.getElementById('progress-label').textContent =
        day.dayIndex === currentTodayDayIndex ? 'Progreso actual hacia los 9 meses' : `Progreso simulado · Día ${day.dayIndex}`;
    const daysBadge = document.getElementById('progress-days-badge');
    if (daysBadge) {
        daysBadge.textContent = `${day.dayIndex} de ${TOTAL_GESTATION_DAYS} días · ${day.remainingDays === 0 ? '¡Meta 9 meses!' : `Faltan ${day.remainingDays}`}`;
    }

    const bar = document.getElementById('main-progress');
    const thumb = document.getElementById('progress-thumb');
    const clampedThumb = Math.max(4, Math.min(96, day.percent));
    if (bar) {
        requestAnimationFrame(() => {
            bar.style.width = `${day.percent}%`;
            if (thumb) thumb.style.left = `${clampedThumb}%`;
        });
    }

    renderMonthsTrack(day);
    document.querySelectorAll('#trimester-scale .tri-seg').forEach((seg) => {
        seg.classList.toggle('active-tri', Number(seg.dataset.tri) === day.trimester);
    });

    document.getElementById('pregnancy-dates').textContent =
        day.remainingDays === 0
            ? `¡9 meses completos! FPP: ${formatShortSpanishDate(dueDate)}`
            : `Faltan ${day.remainingDays} días · FPP: ${formatShortSpanishDate(dueDate)}`;

    document.getElementById('selected-calendar-date').textContent = formatShortSpanishDate(selectedCalendarDate);
    document.getElementById('selected-day-pill').textContent = `Semana ${day.week} · Día ${day.dayOfWeek}`;

    // Ficha Completa del Día con diagramas SVG
    renderActiveFicha(day);

    // Actualizar pills de semana y timeline
    updateWeekStripActive(day.week);
    renderTimeline(day);
    renderMasterMap(day);
}

function renderMonthsTrack(day) {
    const track = document.getElementById('months-track');
    if (!track) return;
    let html = '';
    for (let m = 1; m <= 9; m++) {
        const cls = m < day.month ? 'done' : m === day.month ? 'current' : '';
        html += `<button class="month-pip ${cls}" onclick="jumpToMonth(${m})" title="Ver Mes ${m}">M${m}</button>`;
    }
    track.innerHTML = html;
}

function jumpToMonth(month) {
    vibrate();
    const monthStartDays = { 1: 1, 2: 35, 3: 63, 4: 94, 5: 119, 6: 147, 7: 175, 8: 203, 9: 231 };
    const targetDay = month === 9 && selectedDayIndex >= 231 ? 280 : (monthStartDays[month] || 1);
    selectedDayIndex = targetDay;
    showAllWeeks = false;
    renderSelectedDay();
}

function renderActiveFicha(day) {
    const container = document.getElementById('active-ficha');
    const isToday = day.dayIndex === currentTodayDayIndex;
    const p1 = day.paragraphs[0] || '';
    const p2 = day.paragraphs[1] || '';
    const p3 = day.paragraphs[2] || '';

    container.innerHTML = `
        <div class="ficha-top">
            <div>
                <span class="eyebrow">${isToday ? 'ETAPA ACTUAL · HOY' : `FICHA DEL DÍA ${day.dayIndex}`}</span>
                <h3>${day.headline}</h3>
            </div>
            <span class="ficha-chip">${day.shortLabel}</span>
        </div>

        <div class="diagrams-grid">
            <div class="diagram-box">
                ${renderFetalDiagramSVG(day)}
                <div class="diagram-caption">Desarrollo embrionario y fetal</div>
            </div>
            <div class="diagram-box">
                ${renderSizeComparisonSVG(day)}
                <div class="diagram-caption">Escala comparativa</div>
            </div>
            <div class="diagram-box wide">
                ${renderCareDiagramSVG(day)}
            </div>
        </div>

        <button class="atlas-toggle-btn" onclick="toggleFichaAtlas()">
            Ver proceso completo Mes 1–9 (actual: Mes ${day.month})
        </button>
        <div class="atlas-drawer" id="ficha-atlas-drawer">
            ${renderNineMonthAtlasHTML(day)}
        </div>

        <div class="ficha-metrics">
            <span class="metric-tag"><span class="material-icons-round">straighten</span> ${day.tamanoTexto}</span>
            <span class="metric-tag"><span class="material-icons-round">monitor_weight</span> ${day.pesoTexto}</span>
            <span class="metric-tag"><span class="material-icons-round">calendar_today</span> Mes ${day.month} de 9</span>
            <span class="metric-tag"><span class="material-icons-round">schedule</span> ${day.remainingDays} días restantes</span>
        </div>

        <div class="ficha-section">
            <h4><span class="material-icons-round">child_care</span> Qué ocurre con el bebé hoy</h4>
            <p>${p1}</p>
        </div>

        <div class="ficha-section">
            <h4><span class="material-icons-round">self_improvement</span> Tu cuerpo y síntomas normales en esta etapa</h4>
            <p>${p2}</p>
        </div>

        <div class="ficha-section">
            <h4><span class="material-icons-round">health_and_safety</span> Tip práctico y señal de cuidado</h4>
            <p>${p3}</p>
        </div>

        <div class="ficha-fact-box">
            <div class="fact-header">
                <span class="material-icons-round">biotech</span>
                <strong>Dato científico</strong>
            </div>
            <p>${day.datoCientifico}</p>
            <small class="fact-source">Fuentes: ${day.fuente}</small>
        </div>
    `;
}

function renderWeekStrip() {
    const strip = document.getElementById('week-strip');
    const todayWeek = getDayData(currentTodayDayIndex).week;
    let html = '';
    for (let w = 0; w <= 40; w++) {
        const isToday = w === todayWeek ? 'is-today' : '';
        html += `<button class="week-pill ${isToday}" data-week="${w}" onclick="selectWeek(${w})">Sem ${w}</button>`;
    }
    strip.innerHTML = html;
}

function updateWeekStripActive(week) {
    const pills = document.querySelectorAll('.week-pill');
    pills.forEach((pill) => {
        const w = Number(pill.dataset.week);
        pill.classList.toggle('active', w === week);
        if (w === week) {
            pill.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        }
    });
}

function renderTimeline(activeDay) {
    const container = document.getElementById('timeline-container');
    const titleEl = document.getElementById('timeline-section-title');
    const toggleBtn = document.getElementById('all-weeks-btn');
    const lmp = getActiveLmpDate();

    const items = [];
    if (showAllWeeks) {
        titleEl.textContent = 'Resumen por Semanas (0 a 40 · 9 Meses)';
        toggleBtn.textContent = `Ver días de Sem ${activeDay.week}`;
        for (let w = 0; w <= 40; w++) {
            const dIdx = w === 40 ? 280 : Math.max(1, w * 7 + (w === 13 ? 3 : 0));
            items.push(getDayData(dIdx));
        }
    } else {
        titleEl.textContent = `Días de la Semana ${activeDay.week}`;
        toggleBtn.textContent = 'Ver las 40 semanas';
        const startDay = activeDay.week === 0 ? 1 : activeDay.week * 7;
        const endDay = Math.min(TOTAL_GESTATION_DAYS, startDay + 6);
        for (let d = startDay; d <= endDay; d++) {
            items.push(getDayData(d));
        }
    }

    container.innerHTML = items.map((obj, idx) => {
        const calDate = formatShortSpanishDate(addDays(lmp, obj.dayIndex));
        const isCurrent = obj.dayIndex === selectedDayIndex;
        const isTodayMark = obj.dayIndex === currentTodayDayIndex ? ' · HOY' : '';
        return `
            <div class="timeline-item ${isCurrent ? 'active-day' : ''}" onclick="toggleDetails(${idx})">
                <div class="timeline-icon">${renderMiniTimelineIconSVG(obj)}</div>
                <div class="timeline-content">
                    <div class="timeline-head">
                        <span class="timeline-date">${obj.shortLabel}${isTodayMark} · ${calDate}</span>
                        <span class="timeline-temp">${obj.percent}%</span>
                    </div>
                    <div class="timeline-title">${obj.headline}</div>
                    <div class="desc-tags">
                        <span class="desc-tag">${obj.fruit}</span>
                        <span class="desc-tag">${obj.lengthCm} cm</span>
                        <span class="desc-tag">${obj.weightLabel}</span>
                    </div>
                    <div class="timeline-details ${isCurrent ? 'open' : ''}" id="details-${idx}">
                        <div class="detail-row">
                            <span class="detail-time">Desarrollo</span>
                            <span class="detail-act">${obj.datoCientifico}</span>
                            <span class="detail-note">${(obj.paragraphs[0] || '').split(/(?<=[.!?])\s+/)[0] || ''}</span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-time">Cuidado</span>
                            <span class="detail-act">Orientación del día</span>
                            <span class="detail-note">${(obj.paragraphs[2] || '').split(/(?<=[.!?])\s+/)[0] || ''}</span>
                        </div>
                        <button class="open-ficha-btn" onclick="event.stopPropagation(); selectDay(${obj.dayIndex})">
                            Abrir ficha médica y diagramas (${obj.shortLabel})
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function toggleDetails(idx) {
    vibrate();
    const el = document.getElementById(`details-${idx}`);
    if (el) {
        const isOpen = el.classList.contains('open');
        document.querySelectorAll('.timeline-details').forEach((d) => d.classList.remove('open'));
        if (!isOpen) el.classList.add('open');
    }
}

function selectDay(dayIdx) {
    vibrate();
    selectedDayIndex = Math.max(1, Math.min(TOTAL_GESTATION_DAYS, dayIdx));
    renderSelectedDay();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function stepDay(delta) {
    vibrate();
    selectedDayIndex = Math.max(1, Math.min(TOTAL_GESTATION_DAYS, selectedDayIndex + delta));
    renderSelectedDay();
}

function selectWeek(week) {
    vibrate();
    const targetDay = week === 40 ? 280 : Math.max(1, week * 7 + (week === 13 ? 3 : 0));
    selectedDayIndex = targetDay;
    showAllWeeks = false;
    renderSelectedDay();
}

function jumpToToday() {
    vibrate();
    selectedDayIndex = currentTodayDayIndex;
    showAllWeeks = false;
    renderSelectedDay();
}

function toggleTimelineScope() {
    vibrate();
    showAllWeeks = !showAllWeeks;
    renderTimeline(getDayData(selectedDayIndex));
}

function toggleFichaAtlas() {
    vibrate();
    const drawer = document.getElementById('ficha-atlas-drawer');
    if (drawer) drawer.classList.toggle('open');
}

function selectMonthFromAtlas(month) {
    jumpToMonth(month);
    const firstTabBtn = document.querySelector('.tab[data-tab="itinerario"]');
    switchTab('itinerario', firstTabBtn);
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderMasterMap(day) {
    const el = document.getElementById('master-pregnancy-map');
    if (el) {
        el.innerHTML = renderMasterNineMonthsSVG(day);
    }
    const atlasEl = document.getElementById('master-atlas-map');
    if (atlasEl) {
        atlasEl.innerHTML = renderNineMonthAtlasHTML(day);
    }
}

function renderGuideTab() {
    renderList('controls-container', controlsData);
    renderList('nutrition-container', nutritionData);
}

function renderList(id, data) {
    const el = document.getElementById(id);
    if (!el) return;
    el.innerHTML = data.map((obj) => `
        <div class="finance-item" onclick="vibrate()">
            <div class="fin-icon">${obj.icon}</div>
            <div class="fin-details">
                <h4>${obj.name}</h4>
                <p>${obj.desc}</p>
                <span class="fin-price">${obj.price}</span>
            </div>
        </div>
    `).join('');
}

function renderAllChecklists() {
    renderChecklist('check-exams', examsChecklist);
    renderChecklist('check-daily', dailyCareChecklist);
    renderChecklist('check-hospital', hospitalBagChecklist);
}

function renderChecklist(id, items) {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.checks) || '{}');
    const container = document.getElementById(id);
    container.innerHTML = items.map((item, idx) => {
        const key = `${id}-${idx}`;
        const checked = saved[key] ? 'checked' : '';
        return `
            <li class="packing-item">
                <label class="checkbox-container">
                    <input type="checkbox" id="${key}" ${checked} onchange="toggleCheck('${key}', this.checked)">
                    <span class="checkmark"></span>
                    <span class="item-text">${item}</span>
                </label>
            </li>
        `;
    }).join('');
}

function toggleCheck(key, isChecked) {
    vibrate();
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.checks) || '{}');
    saved[key] = isChecked;
    localStorage.setItem(STORAGE_KEYS.checks, JSON.stringify(saved));
}

function switchTab(tabId, buttonEl) {
    vibrate();
    document.querySelectorAll('.tab').forEach((b) => b.classList.remove('active'));
    if (buttonEl) buttonEl.classList.add('active');
    document.querySelectorAll('.tab-content').forEach((c) => c.classList.remove('active-tab'));
    document.getElementById(`${tabId}-tab`).classList.add('active-tab');
}

function toggleTheme() {
    vibrate();
    const isLight = document.body.classList.toggle('light-guide');
    localStorage.setItem(STORAGE_KEYS.theme, isLight ? 'light' : 'dark');
    document.getElementById('themeIcon').textContent = isLight ? 'dark_mode' : 'light_mode';
}

function applySavedTheme() {
    const saved = localStorage.getItem(STORAGE_KEYS.theme);
    const isLight = saved === 'light';
    document.body.classList.toggle('light-guide', isLight);
    const icon = document.getElementById('themeIcon');
    if (icon) icon.textContent = isLight ? 'dark_mode' : 'light_mode';
}

function toggleDateAdjust() {
    vibrate();
    document.getElementById('date-adjust-drawer').classList.toggle('open');
}

function applyCustomLmp() {
    const input = document.getElementById('lmp-input');
    if (input && input.value) {
        localStorage.setItem(STORAGE_KEYS.lmp, input.value);
        currentTodayDayIndex = computeTodayGestationDay();
        selectedDayIndex = currentTodayDayIndex;
        const todayData = getDayData(currentTodayDayIndex);
        document.getElementById('todayQuickBtn').textContent = `📍 Hoy: ${todayData.shortLabel}`;
        renderSelectedDay();
    }
}

function resetDefaultLmp() {
    const freshLmp = getDefaultLmpIso();
    localStorage.setItem(STORAGE_KEYS.lmp, freshLmp);
    currentTodayDayIndex = computeTodayGestationDay();
    selectedDayIndex = currentTodayDayIndex;
    document.getElementById('lmp-input').value = freshLmp;
    const todayData = getDayData(currentTodayDayIndex);
    document.getElementById('todayQuickBtn').textContent = `📍 Hoy: ${todayData.shortLabel}`;
    renderSelectedDay();
}

function vibrate() {
    if (navigator.vibrate) navigator.vibrate(10);
}

function closeHttpsModal() {
    const modal = document.getElementById('offline-https-modal');
    if (modal) modal.classList.remove('open');
}

function openHttpsModal() {
    const modal = document.getElementById('offline-https-modal');
    if (!modal) return;
    const host = window.location.hostname || '192.168.1.8';
    const httpsLink = document.getElementById('open-https-link');
    const caLink = document.getElementById('download-ca-link');
    if (httpsLink) httpsLink.href = `https://${host}:8443`;
    if (caLink) caLink.href = `http://${host}:8090/cert/dulce-espera-ca.crt`;
    modal.classList.add('open');
}

async function forceOfflineCache() {
    vibrate();
    const btn = document.getElementById('offlineBtn');
    btn.innerHTML = '⏳ Guardando...';

    // Respaldar siempre datos personales en localStorage
    localStorage.setItem(STORAGE_KEYS.lmp, toLocalISODate(getActiveLmpDate()));

    if (!window.caches || !window.isSecureContext) {
        btn.innerHTML = '🔒 Activar HTTPS Local';
        openHttpsModal();
        return;
    }
    try {
        if ('serviceWorker' in navigator) {
            await navigator.serviceWorker.register('./sw.js');
        }
        const cache = await caches.open('dulce-espera-v13');
        const localResources = [
            './',
            './index.html',
            './style.css',
            './app.js',
            './month-fetus-svgs.js',
            './month-3-fetus.svg',
            './month-9-fetus.svg',
            './svg-diagrams.js',
            './data/days-t1.js',
            './data/days-t2.js',
            './data/days-t3.js',
            './data/fichas-280.js',
            './data/fichas-280.json',
            './data/gestation.js',
            './manifest.webmanifest',
            './icons/icon-192.png',
            './icons/icon-512.png'
        ];
        for (const res of localResources) {
            try {
                await cache.add(res);
            } catch (e) {
                console.warn('Cache warning:', res, e);
            }
        }
        btn.classList.add('success');
        btn.innerHTML = '✅ Disponible Offline';
    } catch (e) {
        btn.innerHTML = '⚠️ Error Offline';
    }
}

if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch((err) => {
        console.log('SW info:', err.message);
    });
}

document.addEventListener('DOMContentLoaded', initApp);
