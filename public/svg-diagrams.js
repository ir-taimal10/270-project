// Generadores de diagramas vectoriales SVG inspirados en guías médicas de maternidad

function getTrimesterPalette(trimester) {
    if (trimester === 1) {
        return { main: '#6EC1A4', soft: 'rgba(110, 193, 164, 0.22)', glow: '#A5E6CE', sac: '#53A88B' };
    }
    if (trimester === 2) {
        return { main: '#EC708E', soft: 'rgba(255, 178, 125, 0.22)', glow: '#FFB27D', sac: '#D96A88' };
    }
    return { main: '#7EB6FF', soft: 'rgba(126, 182, 255, 0.22)', glow: '#B3D6FF', sac: '#5F99E8' };
}

function renderFetalDiagramSVG(day) {
    const month = Math.max(1, Math.min(9, day.month));
    const pal = getTrimesterPalette(day.trimester);

    if (month === 3) {
        return `
            <svg viewBox="0 0 200 226" role="img" aria-label="Desarrollo fetal ${day.shortLabel} · mes 3">
                <image href="./month-3-fetus.svg" x="16" y="20" width="168" height="186" preserveAspectRatio="xMidYMid meet"/>
                <text x="12" y="16" fill="var(--svg-muted)" font-size="9.5" font-weight="700">DÍA ${day.dayIndex} · MES 3</text>
                <text x="100" y="219" text-anchor="middle" fill="${pal.main}" font-size="10.5" font-weight="700">${day.shortLabel} · ${day.lengthCm} cm</text>
            </svg>
        `;
    }

    if (month === 9) {
        return `
            <svg viewBox="0 0 200 226" role="img" aria-label="Desarrollo fetal ${day.shortLabel} · mes 9">
                <svg x="16" y="20" width="168" height="186" viewBox="160 30 990 1310" preserveAspectRatio="xMidYMid meet">
                    <image href="./month-9-fetus.svg" x="0" y="0" width="1392" height="1552"/>
                </svg>
                <text x="12" y="16" fill="var(--svg-muted)" font-size="9.5" font-weight="700">DÍA ${day.dayIndex} · MES 9</text>
                <text x="100" y="219" text-anchor="middle" fill="${pal.main}" font-size="10.5" font-weight="700">${day.shortLabel} · ${day.lengthCm} cm</text>
            </svg>
        `;
    }

    const inner = MONTH_FETUS_INNER[month];
    const tilt = (day.dayOfWeek - 3) * 1.15;
    const monthProgress = Math.min(1, Math.max(0, (day.week % 4 + day.dayOfWeek / 7) / 4));
    const scale = 0.94 + monthProgress * 0.08;
    const wobble = Math.sin(day.dayIndex * 0.7) * 1.8;

    return `
        <svg viewBox="0 0 200 226" role="img" aria-label="Desarrollo fetal ${day.shortLabel} · mes ${month}">
            <g transform="translate(100 112) rotate(${tilt.toFixed(2)}) scale(${scale.toFixed(3)}) translate(-100 -100)">
                <g transform="translate(0 ${wobble.toFixed(2)})">
                    ${inner}
                </g>
            </g>
            <text x="12" y="16" fill="var(--svg-muted)" font-size="9.5" font-weight="700">DÍA ${day.dayIndex} · MES ${month}</text>
            <text x="100" y="219" text-anchor="middle" fill="${pal.main}" font-size="10.5" font-weight="700">${day.shortLabel} · ${day.lengthCm} cm</text>
        </svg>
    `;
}

function renderNineMonthAtlasHTML(activeDay) {
    const monthSubtitles = {
        1: 'Sem 1–4 · Embrión',
        2: 'Sem 5–8 · Latido',
        3: 'Sem 9–12 · Feto',
        4: 'Sem 13–16 · Huellas',
        5: 'Sem 17–20 · Mitad',
        6: 'Sem 21–24 · Pulmones',
        7: 'Sem 25–28 · Ojos',
        8: 'Sem 29–32 · 1.5 kg',
        9: 'Sem 33–40 · Cefálico'
    };
    let cells = '';
    for (let m = 1; m <= 9; m++) {
        const isCurrent = m === activeDay.month;
        const isDone = m < activeDay.month;
        const stateCls = isCurrent ? 'current' : isDone ? 'done' : '';
        cells += `
            <button class="atlas-cell ${stateCls}" onclick="selectMonthFromAtlas(${m})" aria-label="Ver Mes ${m}">
                <svg viewBox="0 0 200 202" aria-hidden="true">${MONTH_FETUS_INNER[m]}</svg>
                <strong>Mes ${m}</strong>
                <span>${monthSubtitles[m]}</span>
            </button>
        `;
    }
    return `<div class="atlas-grid">${cells}</div>`;
}

function renderFruitGraphic(fruitKey) {
    switch (fruitKey) {
        case 'seed':
        case 'poppy':
        case 'sesame':
            return `<circle cx="92" cy="64" r="8" fill="#FFB27D" stroke="#FFF6F3" stroke-width="1.5"/>
                    <circle cx="92" cy="64" r="18" fill="none" stroke="#FFB27D" stroke-opacity="0.4" stroke-dasharray="3 3"/>`;
        case 'lentil':
        case 'blueberry':
            return `<circle cx="92" cy="64" r="16" fill="#7EB6FF"/>
                    <path d="M87 49 L92 44 L97 49" fill="none" stroke="#A5E6CE" stroke-width="2" stroke-linecap="round"/>`;
        case 'raspberry':
        case 'strawberry':
            return `<path d="M92 42 C108 42, 114 58, 106 76 C100 86, 84 86, 78 76 C70 58, 76 42, 92 42 Z" fill="#EC708E"/>
                    <path d="M84 42 Q92 34 100 42" fill="none" stroke="#6EC1A4" stroke-width="3" stroke-linecap="round"/>`;
        case 'grape':
        case 'fig':
        case 'plum':
            return `<ellipse cx="92" cy="64" rx="22" ry="25" fill="#B388EB"/>
                    <path d="M92 39 Q98 30 105 33" fill="none" stroke="#6EC1A4" stroke-width="2.5" stroke-linecap="round"/>
                    <ellipse cx="84" cy="56" rx="5" ry="9" fill="#FFFFFF" fill-opacity="0.22" transform="rotate(-20 84 56)"/>`;
        case 'lemon':
            return `<g transform="rotate(-12 92 64)">
                        <ellipse cx="92" cy="64" rx="30" ry="22" fill="#F9D65C"/>
                        <circle cx="62" cy="64" r="4" fill="#F9D65C"/>
                        <circle cx="122" cy="64" r="4" fill="#F9D65C"/>
                        <path d="M118 48 Q128 38 134 45 Q126 54 118 48 Z" fill="#6EC1A4"/>
                        <ellipse cx="83" cy="56" rx="8" ry="3.5" fill="#FFF9E0" fill-opacity="0.45"/>
                    </g>`;
        case 'peach':
        case 'apple':
        case 'mango':
            return `<circle cx="92" cy="66" r="25" fill="#FF9E7A"/>
                    <path d="M92 41 C92 32, 102 30, 105 36" fill="none" stroke="#6EC1A4" stroke-width="2.6" stroke-linecap="round"/>
                    <ellipse cx="83" cy="57" rx="6" ry="10" fill="#FFFFFF" fill-opacity="0.22" transform="rotate(-20 83 57)"/>`;
        case 'avocado':
        case 'pear':
            return `<path d="M92 36 C103 36, 106 50, 112 62 C118 76, 108 90, 92 90 C76 90, 66 76, 72 62 C78 50, 81 36, 92 36 Z" fill="#6EC1A4"/>
                    <circle cx="92" cy="70" r="10" fill="#A97458"/>`;
        case 'banana':
        case 'carrot':
        case 'corn':
            return `<path d="M64 78 Q88 86 118 46" fill="none" stroke="#F9D65C" stroke-width="15" stroke-linecap="round"/>
                    <path d="M115 44 L123 39" stroke="#6EC1A4" stroke-width="3.5" stroke-linecap="round"/>`;
        case 'eggplant':
            return `<path d="M84 42 C96 40, 108 54, 110 72 C112 86, 98 92, 84 88 C72 84, 72 66, 84 42 Z" fill="#8C6BB1"/>
                    <path d="M80 42 Q88 35 96 42" fill="#6EC1A4"/>`;
        case 'pineapple':
        case 'coconut':
        case 'cabbage':
        case 'cauliflower':
        case 'lettuce':
            return `<ellipse cx="92" cy="68" rx="24" ry="26" fill="#FFB27D"/>
                    <path d="M80 44 L86 28 L92 42 L98 26 L104 44" fill="none" stroke="#6EC1A4" stroke-width="3" stroke-linejoin="round"/>
                    <path d="M74 62 L110 76 M74 76 L110 62" stroke="#D97E4A" stroke-width="1.4" stroke-opacity="0.55"/>`;
        default:
            return `<circle cx="92" cy="65" r="28" fill="#6EC1A4"/>
                    <path d="M74 44 Q82 65 74 86 M92 37 Q98 65 92 93 M110 44 Q102 65 110 86" fill="none" stroke="#2D6E55" stroke-width="2" stroke-opacity="0.5"/>`;
    }
}

function renderSizeComparisonSVG(day) {
    const barPercent = Math.min(100, Math.max(6, (day.lengthCm / 52) * 100));
    const fruitSvg = renderFruitGraphic(day.fruitKey);

    return `
        <svg viewBox="0 0 184 142" role="img" aria-label="Comparación de tamaño ${day.fruit}">
            <text x="92" y="18" text-anchor="middle" fill="var(--svg-ink)" font-size="10.5" font-weight="700">${day.fruit}</text>
            ${fruitSvg}
            <line x1="22" y1="112" x2="162" y2="112" stroke="var(--svg-muted)" stroke-width="1.5"/>
            <line x1="22" y1="107" x2="22" y2="117" stroke="var(--svg-muted)" stroke-width="1.5"/>
            <line x1="57" y1="109" x2="57" y2="115" stroke="var(--svg-muted)" stroke-width="1"/>
            <line x1="92" y1="108" x2="92" y2="116" stroke="var(--svg-muted)" stroke-width="1"/>
            <line x1="127" y1="109" x2="127" y2="115" stroke="var(--svg-muted)" stroke-width="1"/>
            <line x1="162" y1="107" x2="162" y2="117" stroke="var(--svg-muted)" stroke-width="1.5"/>
            <rect x="22" y="110" width="${(1.4 * barPercent).toFixed(1)}" height="4" rx="2" fill="#EC708E"/>
            <text x="92" y="132" text-anchor="middle" fill="var(--svg-muted)" font-size="8.8" font-weight="600">
                ${day.lengthCm} cm (${day.measureType}) · ${day.weightLabel}
            </text>
        </svg>
    `;
}

function renderCareDiagramSVG(day) {
    const mode = day.diagram;

    if (mode === 'posture-left') {
        return `
            <svg viewBox="0 0 340 105" role="img" aria-label="Diagrama postura costado izquierdo">
                <text x="14" y="18" fill="var(--svg-ink)" font-size="10.5" font-weight="700">Postura Lateral Izquierda · ${day.shortLabel}</text>
                <text x="14" y="32" fill="var(--svg-muted)" font-size="8.5">Libera la vena cava inferior y optimiza oxígeno hacia la placenta</text>
                <rect x="14" y="45" width="312" height="46" rx="14" fill="rgba(110,193,164,0.12)" stroke="#6EC1A4" stroke-width="1.2"/>
                <circle cx="56" cy="68" r="12" fill="#FFB27D" fill-opacity="0.85"/>
                <path d="M72 68 Q128 52 178 66 Q204 72 224 68" fill="none" stroke="#6EC1A4" stroke-width="5" stroke-linecap="round"/>
                <circle cx="136" cy="66" r="14" fill="#EC708E" fill-opacity="0.35" stroke="#EC708E" stroke-width="1.4"/>
                <path d="M236 68 L286 68" stroke="#6EC1A4" stroke-width="2.5" stroke-linecap="round"/>
                <polygon points="286,63 296,68 286,73" fill="#6EC1A4"/>
                <text x="236" y="58" fill="var(--svg-ink)" font-size="8" font-weight="600">Flujo óptimo</text>
            </svg>
        `;
    }

    if (mode === 'kegel') {
        return `
            <svg viewBox="0 0 340 105" role="img" aria-label="Diagrama suelo pélvico Kegel">
                <text x="14" y="18" fill="var(--svg-ink)" font-size="10.5" font-weight="700">Suelo Pélvico (Kegel) · Día ${day.dayIndex}</text>
                <text x="14" y="32" fill="var(--svg-muted)" font-size="8.5">Contrae suavemente 5 seg · Relaja 5 seg (3 series al día)</text>
                <path d="M54 48 Q170 98 286 48" fill="none" stroke="#EC708E" stroke-width="6" stroke-linecap="round"/>
                <circle cx="170" cy="56" r="18" fill="rgba(255,178,125,0.35)" stroke="#FFB27D" stroke-width="1.5"/>
                <path d="M170 86 L170 72" stroke="#6EC1A4" stroke-width="2.5" stroke-linecap="round"/>
                <polygon points="165,74 170,66 175,74" fill="#6EC1A4"/>
                <text x="170" y="59" text-anchor="middle" fill="var(--svg-ink)" font-size="8" font-weight="700">Útero</text>
                <text x="170" y="99" text-anchor="middle" fill="var(--svg-muted)" font-size="8">Soporte muscular pélvico</text>
            </svg>
        `;
    }

    if (mode === 'nutrition-plate') {
        return `
            <svg viewBox="0 0 340 105" role="img" aria-label="Guía nutricional del día">
                <text x="14" y="18" fill="var(--svg-ink)" font-size="10.5" font-weight="700">Plato de Maternidad · ${day.shortLabel}</text>
                <text x="14" y="32" fill="var(--svg-muted)" font-size="8.5">Balance diario de micronutrientes para madre y bebé</text>
                <circle cx="68" cy="68" r="24" fill="rgba(255,255,255,0.06)" stroke="var(--svg-muted)" stroke-width="1.4"/>
                <path d="M68 44 A24 24 0 0 1 68 92 Z" fill="#6EC1A4" fill-opacity="0.65"/>
                <path d="M68 44 A24 24 0 0 0 44 68 L68 68 Z" fill="#FFB27D" fill-opacity="0.72"/>
                <path d="M44 68 A24 24 0 0 0 68 92 L68 68 Z" fill="#EC708E" fill-opacity="0.68"/>
                <rect x="112" y="45" width="210" height="46" rx="12" fill="rgba(255,255,255,0.04)" stroke="var(--glass-border)"/>
                <circle cx="128" cy="57" r="4" fill="#6EC1A4"/><text x="138" y="60" fill="var(--svg-ink)" font-size="8.2">50% Hojas verdes, fibra y vitamina C</text>
                <circle cx="128" cy="70" r="4" fill="#EC708E"/><text x="138" y="73" fill="var(--svg-ink)" font-size="8.2">25% Proteína, hierro y colina</text>
                <circle cx="128" cy="83" r="4" fill="#FFB27D"/><text x="138" y="86" fill="var(--svg-ink)" font-size="8.2">25% Granos integrales y grasas DHA</text>
            </svg>
        `;
    }

    if (mode === 'placenta') {
        return `
            <svg viewBox="0 0 340 105" role="img" aria-label="Intercambio placentario">
                <text x="14" y="18" fill="var(--svg-ink)" font-size="10.5" font-weight="700">Puente Placentario · Día ${day.dayIndex}</text>
                <text x="14" y="32" fill="var(--svg-muted)" font-size="8.5">Oxígeno, aminoácidos, calcio y anticuerpos hacia el bebé</text>
                <rect x="20" y="46" width="84" height="44" rx="14" fill="rgba(236,112,142,0.22)" stroke="#EC708E" stroke-width="1.4"/>
                <text x="62" y="65" text-anchor="middle" fill="var(--svg-ink)" font-size="8.5" font-weight="700">Mamá</text>
                <text x="62" y="77" text-anchor="middle" fill="var(--svg-muted)" font-size="7.5">O₂ · Nutrientes</text>
                <path d="M108 62 L144 62" stroke="#6EC1A4" stroke-width="2.5"/>
                <polygon points="144,58 152,62 144,66" fill="#6EC1A4"/>
                <path d="M152 75 L116 75" stroke="#FFB27D" stroke-width="2"/>
                <polygon points="116,71 108,75 116,79" fill="#FFB27D"/>
                <ellipse cx="188" cy="68" rx="34" ry="22" fill="rgba(110,193,164,0.25)" stroke="#6EC1A4" stroke-width="1.5"/>
                <text x="188" y="71" text-anchor="middle" fill="var(--svg-ink)" font-size="8.2" font-weight="700">Placenta</text>
                <path d="M222 68 Q242 56 258 68" fill="none" stroke="#FFB27D" stroke-width="3.5" stroke-linecap="round"/>
                <rect x="258" y="46" width="66" height="44" rx="14" fill="rgba(126,182,255,0.2)" stroke="#7EB6FF" stroke-width="1.4"/>
                <text x="291" y="65" text-anchor="middle" fill="var(--svg-ink)" font-size="8.5" font-weight="700">Bebé</text>
                <text x="291" y="77" text-anchor="middle" fill="var(--svg-muted)" font-size="7.5">${day.weightLabel}</text>
            </svg>
        `;
    }

    if (mode === 'lungs' || mode === 'breathing-prep') {
        return `
            <svg viewBox="0 0 340 105" role="img" aria-label="Maduración pulmonar y respiración">
                <text x="14" y="18" fill="var(--svg-ink)" font-size="10.5" font-weight="700">Maduración Pulmonar y Diafragma · ${day.shortLabel}</text>
                <text x="14" y="32" fill="var(--svg-muted)" font-size="8.5">Práctica de movimientos torácicos y desarrollo alveolar</text>
                <path d="M90 42 L90 56 M90 56 L72 68 M90 56 L108 68" stroke="#7EB6FF" stroke-width="3" stroke-linecap="round"/>
                <ellipse cx="66" cy="74" rx="18" ry="16" fill="rgba(126,182,255,0.28)" stroke="#7EB6FF" stroke-width="1.4"/>
                <ellipse cx="114" cy="74" rx="18" ry="16" fill="rgba(126,182,255,0.28)" stroke="#7EB6FF" stroke-width="1.4"/>
                <path d="M44 94 Q90 83 136 94" fill="none" stroke="#6EC1A4" stroke-width="2.5" stroke-linecap="round"/>
                <rect x="154" y="46" width="168" height="44" rx="12" fill="rgba(255,255,255,0.04)" stroke="var(--glass-border)"/>
                <text x="166" y="64" fill="var(--svg-ink)" font-size="8.4" font-weight="700">Respiración consciente materna</text>
                <text x="166" y="78" fill="var(--svg-muted)" font-size="7.8">Inhala 4 seg · Exhala suave 6 seg</text>
            </svg>
        `;
    }

    if (mode === 'hydration-flow' || mode === 'glucose-care') {
        const isGluc = mode === 'glucose-care';
        return `
            <svg viewBox="0 0 340 105" role="img" aria-label="${isGluc ? 'Equilibrio glucémico' : 'Hidratación y circulación'}">
                <text x="14" y="18" fill="var(--svg-ink)" font-size="10.5" font-weight="700">${isGluc ? 'Curva Estable de Energía' : 'Hidratación y Flujo Sanguíneo'} · Día ${day.dayIndex}</text>
                <text x="14" y="32" fill="var(--svg-muted)" font-size="8.5">${isGluc ? 'Carbohidratos complejos + proteína evitan picos bruscos' : '2 L diarios apoyan volumen plasmático y líquido amniótico'}</text>
                <path d="M24 84 Q75 56 125 66 Q175 76 225 60 Q275 50 316 62" fill="none" stroke="${isGluc ? '#FFB27D' : '#7EB6FF'}" stroke-width="3" stroke-linecap="round"/>
                <rect x="24" y="46" width="292" height="44" rx="12" fill="rgba(126,182,255,0.06)" stroke="var(--glass-border)"/>
                <text x="36" y="65" fill="var(--svg-ink)" font-size="8.5" font-weight="700">${isGluc ? 'Meta diaria: energía estable' : 'Meta diaria: 8 vasos de agua'}</text>
                <text x="36" y="79" fill="var(--svg-muted)" font-size="7.8">${isGluc ? 'Caminar 15 min tras comer favorece equilibrio metabólico' : 'Previene calambres, fatiga y retención en tobillos'}</text>
            </svg>
        `;
    }

    if (mode === 'ultrasound-tn' || mode === 'anatomy-scan' || mode === 'fetal-movement' || mode === 'cephalic-birth') {
        const titleMap = {
            'ultrasound-tn': 'Control Ecográfico 1er Trimestre',
            'anatomy-scan': 'Ecografía Morfológica Detallada',
            'fetal-movement': 'Patrón Diario de Movimientos',
            'cephalic-birth': 'Preparación Pélvica y Cefálica'
        };
        const subMap = {
            'ultrasound-tn': `Longitud CRL ${day.lengthCm} cm · Seguimiento prenatal`,
            'anatomy-scan': `Biometría fetal (${day.lengthCm} cm) · Corazón y anatomía`,
            'fetal-movement': `Actividad fetal activa · ${day.weightLabel}`,
            'cephalic-birth': `Encajamiento pélvico progresivo · ${day.remainingDays} días restantes`
        };
        return `
            <svg viewBox="0 0 340 105" role="img" aria-label="${titleMap[mode]}">
                <text x="14" y="18" fill="var(--svg-ink)" font-size="10.5" font-weight="700">${titleMap[mode]} · ${day.shortLabel}</text>
                <text x="14" y="32" fill="var(--svg-muted)" font-size="8.5">${subMap[mode]}</text>
                <path d="M24 52 L116 42 L116 92 L24 82 Z" fill="rgba(126,182,255,0.14)" stroke="#7EB6FF" stroke-width="1.3"/>
                <circle cx="72" cy="67" r="14" fill="rgba(255,178,125,0.45)" stroke="#FFB27D" stroke-width="1.5"/>
                <path d="M58 67 L86 67" stroke="#EC708E" stroke-width="1.6" stroke-dasharray="3 2"/>
                <rect x="134" y="45" width="190" height="46" rx="12" fill="rgba(255,255,255,0.04)" stroke="var(--glass-border)"/>
                <text x="146" y="64" fill="var(--svg-ink)" font-size="8.4" font-weight="700">Progreso acumulado: ${day.percent}%</text>
                <text x="146" y="78" fill="var(--svg-muted)" font-size="7.8">Mes ${day.month} de 9 · Trimestre ${day.trimester}</text>
            </svg>
        `;
    }

    // Por defecto: Curva de Altura Uterina y Avance Gestacional
    const markerX = 24 + (day.dayIndex / 280) * 292;
    const markerY = 84 - (day.dayIndex / 280) * 42;
    return `
        <svg viewBox="0 0 340 105" role="img" aria-label="Curva de crecimiento y altura uterina">
            <text x="14" y="18" fill="var(--svg-ink)" font-size="10.5" font-weight="700">Curva de Crecimiento · Día ${day.dayIndex} (${day.shortLabel})</text>
            <text x="14" y="32" fill="var(--svg-muted)" font-size="8.5">Progreso hacia los 9 meses: ${day.percent}% completado</text>
            <rect x="24" y="46" width="88" height="10" rx="5" fill="#6EC1A4" fill-opacity="0.35"/>
            <rect x="115" y="46" width="108" height="10" rx="5" fill="#FFB27D" fill-opacity="0.38"/>
            <rect x="226" y="46" width="90" height="10" rx="5" fill="#7EB6FF" fill-opacity="0.35"/>
            <path d="M24 84 Q140 80 316 42" fill="none" stroke="#EC708E" stroke-width="2.4"/>
            <circle cx="${markerX.toFixed(1)}" cy="${markerY.toFixed(1)}" r="6" fill="#EC708E" stroke="#FFF8F6" stroke-width="2"/>
            <text x="24" y="97" fill="var(--svg-muted)" font-size="7.8">Sem 1</text>
            <text x="112" y="97" fill="var(--svg-muted)" font-size="7.8">Sem 13</text>
            <text x="168" y="97" fill="var(--svg-muted)" font-size="7.8">Sem 20</text>
            <text x="224" y="97" fill="var(--svg-muted)" font-size="7.8">Sem 28</text>
            <text x="292" y="97" fill="var(--svg-muted)" font-size="7.8">9 Meses</text>
        </svg>
    `;
}

function renderMasterNineMonthsSVG(currentDay) {
    const pct = currentDay.percent;
    const xPos = 24 + (pct / 100) * 312;
    return `
        <svg viewBox="0 0 360 155" role="img" aria-label="Mapa visual de los 9 meses de gestación">
            <text x="18" y="20" fill="var(--svg-ink)" font-size="11.5" font-weight="700">Línea Maestra de los 9 Meses (280 Días)</text>
            <rect x="24" y="42" width="94" height="14" rx="7" fill="#6EC1A4" fill-opacity="0.5"/>
            <rect x="122" y="42" width="116" height="14" rx="7" fill="#FFB27D" fill-opacity="0.55"/>
            <rect x="242" y="42" width="94" height="14" rx="7" fill="#7EB6FF" fill-opacity="0.5"/>
            <text x="71" y="52" text-anchor="middle" fill="#FFFFFF" font-size="7.8" font-weight="700">1° Tri (1–12)</text>
            <text x="180" y="52" text-anchor="middle" fill="#FFFFFF" font-size="7.8" font-weight="700">2° Tri (13–27)</text>
            <text x="289" y="52" text-anchor="middle" fill="#FFFFFF" font-size="7.8" font-weight="700">3° Tri (28–40)</text>

            <line x1="24" y1="88" x2="336" y2="88" stroke="var(--svg-muted)" stroke-width="2" stroke-opacity="0.45"/>
            <circle cx="62" cy="88" r="5" fill="#6EC1A4"/>
            <text x="62" y="105" text-anchor="middle" fill="var(--svg-muted)" font-size="7.5">Sem 5</text>
            <text x="62" y="115" text-anchor="middle" fill="var(--svg-muted)" font-size="7">Latido</text>

            <circle cx="122" cy="88" r="5" fill="#FFB27D"/>
            <text x="122" y="105" text-anchor="middle" fill="var(--svg-muted)" font-size="7.5">Sem 13</text>
            <text x="122" y="115" text-anchor="middle" fill="var(--svg-muted)" font-size="7">Huellas</text>

            <circle cx="180" cy="88" r="5" fill="#EC708E"/>
            <text x="180" y="105" text-anchor="middle" fill="var(--svg-muted)" font-size="7.5">Sem 20</text>
            <text x="180" y="115" text-anchor="middle" fill="var(--svg-muted)" font-size="7">Mitad</text>

            <circle cx="242" cy="88" r="5" fill="#7EB6FF"/>
            <text x="242" y="105" text-anchor="middle" fill="var(--svg-muted)" font-size="7.5">Sem 28</text>
            <text x="242" y="115" text-anchor="middle" fill="var(--svg-muted)" font-size="7">1 kg</text>

            <circle cx="336" cy="88" r="5.5" fill="#EC708E"/>
            <text x="328" y="105" text-anchor="middle" fill="var(--svg-muted)" font-size="7.5">Sem 40</text>
            <text x="326" y="115" text-anchor="middle" fill="var(--svg-muted)" font-size="7">9 Meses</text>

            <line x1="${xPos.toFixed(1)}" y1="34" x2="${xPos.toFixed(1)}" y2="88" stroke="#EC708E" stroke-width="2" stroke-dasharray="3 2"/>
            <circle cx="${xPos.toFixed(1)}" cy="88" r="7" fill="#EC708E" stroke="#FFFFFF" stroke-width="2"/>
            <rect x="${Math.min(255, Math.max(18, xPos - 42)).toFixed(1)}" y="126" width="88" height="20" rx="10" fill="#EC708E"/>
            <text x="${Math.min(299, Math.max(62, xPos + 2)).toFixed(1)}" y="139" text-anchor="middle" fill="#FFFFFF" font-size="8.2" font-weight="700">
                ${currentDay.shortLabel} (${pct}%)
            </text>
        </svg>
    `;
}

function renderMiniTimelineIconSVG(day) {
    const pal = getTrimesterPalette(day.trimester);
    return `
        <svg viewBox="0 0 32 32" width="24" height="24" aria-hidden="true">
            <circle cx="16" cy="16" r="13" fill="${pal.soft}" stroke="${pal.main}" stroke-width="1.6"/>
            <text x="16" y="20" text-anchor="middle" fill="var(--svg-ink)" font-size="9.5" font-weight="700">${day.dayOfWeek}</text>
        </svg>
    `;
}
