// Índice gestacional completo: une WEEK_PROFILES (medidas biométricas) con los 280 días únicos (DAYS_T1, DAYS_T2, DAYS_T3)

const TOTAL_GESTATION_DAYS = 280;
const DEFAULT_TODAY_GESTATION_DAY = 94; // 13 * 7 + 3 = Semana 13 + 3 días

const WEEK_PROFILES = [
    { week: 0,  month: 1, trimester: 1, fruit: 'Preparación celular', fruitKey: 'seed',       lenStart: 0.01, lenEnd: 0.02, measureType: 'Diámetro', weightStart: 0.01, weightEnd: 0.01, stage: 'implantation' },
    { week: 1,  month: 1, trimester: 1, fruit: 'Óvulo maduro',        fruitKey: 'seed',       lenStart: 0.02, lenEnd: 0.02, measureType: 'Diámetro', weightStart: 0.01, weightEnd: 0.01, stage: 'implantation' },
    { week: 2,  month: 1, trimester: 1, fruit: 'Cigoto microscópico', fruitKey: 'seed',       lenStart: 0.02, lenEnd: 0.05, measureType: 'Diámetro', weightStart: 0.01, weightEnd: 0.02, stage: 'implantation' },
    { week: 3,  month: 1, trimester: 1, fruit: 'Semilla de amapola',  fruitKey: 'poppy',      lenStart: 0.05, lenEnd: 0.15, measureType: 'CRL',      weightStart: 0.05, weightEnd: 0.2,  stage: 'implantation' },
    { week: 4,  month: 1, trimester: 1, fruit: 'Semilla de sésamo',   fruitKey: 'sesame',     lenStart: 0.15, lenEnd: 0.25, measureType: 'CRL',      weightStart: 0.2,  weightEnd: 0.5,  stage: 'embryo' },
    { week: 5,  month: 2, trimester: 1, fruit: 'Lenteja',             fruitKey: 'lentil',     lenStart: 0.25, lenEnd: 0.5,  measureType: 'CRL',      weightStart: 0.5,  weightEnd: 0.8,  stage: 'embryo' },
    { week: 6,  month: 2, trimester: 1, fruit: 'Arándano',            fruitKey: 'blueberry',  lenStart: 0.5,  lenEnd: 0.9,  measureType: 'CRL',      weightStart: 0.8,  weightEnd: 1.0,  stage: 'embryo' },
    { week: 7,  month: 2, trimester: 1, fruit: 'Frambuesa',           fruitKey: 'raspberry',  lenStart: 1.0,  lenEnd: 1.6,  measureType: 'CRL',      weightStart: 1.0,  weightEnd: 1.5,  stage: 'embryo' },
    { week: 8,  month: 2, trimester: 1, fruit: 'Uva',                 fruitKey: 'grape',      lenStart: 1.6,  lenEnd: 2.3,  measureType: 'CRL',      weightStart: 1.5,  weightEnd: 2.5,  stage: 'early-fetus' },
    { week: 9,  month: 3, trimester: 1, fruit: 'Fresa',               fruitKey: 'strawberry', lenStart: 2.4,  lenEnd: 3.1,  measureType: 'CRL',      weightStart: 2.5,  weightEnd: 4.5,  stage: 'early-fetus' },
    { week: 10, month: 3, trimester: 1, fruit: 'Higo',                fruitKey: 'fig',        lenStart: 3.2,  lenEnd: 4.2,  measureType: 'CRL',      weightStart: 5,    weightEnd: 8,    stage: 'early-fetus' },
    { week: 11, month: 3, trimester: 1, fruit: 'Ciruela',             fruitKey: 'plum',       lenStart: 4.4,  lenEnd: 5.6,  measureType: 'CRL',      weightStart: 9,    weightEnd: 15,   stage: 'early-fetus' },
    { week: 12, month: 3, trimester: 1, fruit: 'Ciruela grande',      fruitKey: 'plum',       lenStart: 5.7,  lenEnd: 7.0,  measureType: 'CRL',      weightStart: 15,   weightEnd: 21,   stage: 'early-fetus' },
    { week: 13, month: 4, trimester: 2, fruit: 'Limón',               fruitKey: 'lemon',      lenStart: 7.1,  lenEnd: 8.4,  measureType: 'CRL',      weightStart: 22,   weightEnd: 32,   stage: 'fetus-t2' },
    { week: 14, month: 4, trimester: 2, fruit: 'Durazno',             fruitKey: 'peach',      lenStart: 8.6,  lenEnd: 9.8,  measureType: 'Total',    weightStart: 35,   weightEnd: 52,   stage: 'fetus-t2' },
    { week: 15, month: 4, trimester: 2, fruit: 'Manzana',             fruitKey: 'apple',      lenStart: 10.0, lenEnd: 11.3, measureType: 'Total',    weightStart: 58,   weightEnd: 80,   stage: 'fetus-t2' },
    { week: 16, month: 4, trimester: 2, fruit: 'Aguacate',            fruitKey: 'avocado',    lenStart: 11.5, lenEnd: 12.8, measureType: 'Total',    weightStart: 88,   weightEnd: 115,  stage: 'fetus-t2' },
    { week: 17, month: 5, trimester: 2, fruit: 'Pera grande',         fruitKey: 'pear',       lenStart: 13.0, lenEnd: 14.0, measureType: 'Total',    weightStart: 125,  weightEnd: 155,  stage: 'fetus-t2' },
    { week: 18, month: 5, trimester: 2, fruit: 'Pimiento dulce',      fruitKey: 'pepper',     lenStart: 14.1, lenEnd: 15.2, measureType: 'Total',    weightStart: 165,  weightEnd: 205,  stage: 'sensory-fetus' },
    { week: 19, month: 5, trimester: 2, fruit: 'Mango',               fruitKey: 'mango',      lenStart: 15.3, lenEnd: 16.5, measureType: 'Total',    weightStart: 215,  weightEnd: 260,  stage: 'sensory-fetus' },
    { week: 20, month: 5, trimester: 2, fruit: 'Banano',              fruitKey: 'banana',     lenStart: 16.6, lenEnd: 25.5, measureType: 'Total',    weightStart: 270,  weightEnd: 320,  stage: 'sensory-fetus' },
    { week: 21, month: 6, trimester: 2, fruit: 'Zanahoria',           fruitKey: 'carrot',     lenStart: 26.0, lenEnd: 27.2, measureType: 'Total',    weightStart: 335,  weightEnd: 390,  stage: 'sensory-fetus' },
    { week: 22, month: 6, trimester: 2, fruit: 'Calabacín',           fruitKey: 'corn',       lenStart: 27.4, lenEnd: 28.4, measureType: 'Total',    weightStart: 405,  weightEnd: 460,  stage: 'sensory-fetus' },
    { week: 23, month: 6, trimester: 2, fruit: 'Mango grande',        fruitKey: 'mango',      lenStart: 28.5, lenEnd: 29.6, measureType: 'Total',    weightStart: 475,  weightEnd: 540,  stage: 'sensory-fetus' },
    { week: 24, month: 6, trimester: 2, fruit: 'Mazorca de maíz',     fruitKey: 'corn',       lenStart: 29.8, lenEnd: 31.8, measureType: 'Total',    weightStart: 560,  weightEnd: 630,  stage: 'sensory-fetus' },
    { week: 25, month: 7, trimester: 2, fruit: 'Coliflor pequeña',    fruitKey: 'cauliflower',lenStart: 32.5, lenEnd: 34.8, measureType: 'Total',    weightStart: 645,  weightEnd: 710,  stage: 'sensory-fetus' },
    { week: 26, month: 7, trimester: 2, fruit: 'Lechuga romana',      fruitKey: 'lettuce',    lenStart: 35.0, lenEnd: 36.2, measureType: 'Total',    weightStart: 730,  weightEnd: 820,  stage: 'sensory-fetus' },
    { week: 27, month: 7, trimester: 2, fruit: 'Coliflor',            fruitKey: 'cauliflower',lenStart: 36.4, lenEnd: 37.3, measureType: 'Total',    weightStart: 840,  weightEnd: 940,  stage: 'sensory-fetus' },
    { week: 28, month: 7, trimester: 3, fruit: 'Berenjena',           fruitKey: 'eggplant',   lenStart: 37.4, lenEnd: 38.3, measureType: 'Total',    weightStart: 960,  weightEnd: 1080, stage: 'cephalic-t3' },
    { week: 29, month: 8, trimester: 3, fruit: 'Calabaza pequeña',    fruitKey: 'pumpkin',    lenStart: 38.4, lenEnd: 39.4, measureType: 'Total',    weightStart: 1110, weightEnd: 1240, stage: 'cephalic-t3' },
    { week: 30, month: 8, trimester: 3, fruit: 'Repollo',             fruitKey: 'cabbage',    lenStart: 39.6, lenEnd: 40.7, measureType: 'Total',    weightStart: 1270, weightEnd: 1410, stage: 'cephalic-t3' },
    { week: 31, month: 8, trimester: 3, fruit: 'Coco',                fruitKey: 'coconut',    lenStart: 40.9, lenEnd: 42.0, measureType: 'Total',    weightStart: 1440, weightEnd: 1600, stage: 'cephalic-t3' },
    { week: 32, month: 8, trimester: 3, fruit: 'Piña pequeña',        fruitKey: 'pineapple',  lenStart: 42.2, lenEnd: 43.3, measureType: 'Total',    weightStart: 1640, weightEnd: 1810, stage: 'cephalic-t3' },
    { week: 33, month: 9, trimester: 3, fruit: 'Piña',                fruitKey: 'pineapple',  lenStart: 43.5, lenEnd: 44.6, measureType: 'Total',    weightStart: 1850, weightEnd: 2040, stage: 'cephalic-t3' },
    { week: 34, month: 9, trimester: 3, fruit: 'Melón cantalupo',     fruitKey: 'melon',      lenStart: 44.8, lenEnd: 45.9, measureType: 'Total',    weightStart: 2080, weightEnd: 2270, stage: 'cephalic-t3' },
    { week: 35, month: 9, trimester: 3, fruit: 'Melón verde',         fruitKey: 'melon',      lenStart: 46.1, lenEnd: 47.1, measureType: 'Total',    weightStart: 2310, weightEnd: 2510, stage: 'cephalic-t3' },
    { week: 36, month: 9, trimester: 3, fruit: 'Lechuga grande',      fruitKey: 'lettuce',    lenStart: 47.3, lenEnd: 48.2, measureType: 'Total',    weightStart: 2550, weightEnd: 2740, stage: 'cephalic-t3' },
    { week: 37, month: 9, trimester: 3, fruit: 'Acelga / Sandía baby',fruitKey: 'watermelon', lenStart: 48.4, lenEnd: 49.4, measureType: 'Total',    weightStart: 2780, weightEnd: 2980, stage: 'cephalic-t3' },
    { week: 38, month: 9, trimester: 3, fruit: 'Sandía pequeña',      fruitKey: 'watermelon', lenStart: 49.5, lenEnd: 50.3, measureType: 'Total',    weightStart: 3010, weightEnd: 3190, stage: 'cephalic-t3' },
    { week: 39, month: 9, trimester: 3, fruit: 'Sandía madura',       fruitKey: 'watermelon', lenStart: 50.4, lenEnd: 51.0, measureType: 'Total',    weightStart: 3220, weightEnd: 3390, stage: 'cephalic-t3' },
    { week: 40, month: 9, trimester: 3, fruit: 'Calabaza dulce (9 meses)', fruitKey: 'pumpkin', lenStart: 51.1, lenEnd: 51.5, measureType: 'Total', weightStart: 3410, weightEnd: 3500, stage: 'cephalic-t3' }
];

function getWeekProfile(week) {
    return WEEK_PROFILES[Math.max(0, Math.min(40, week))];
}

function getUniqueDayEntry(dayIndex) {
    if (typeof window !== 'undefined') {
        if (dayIndex <= 90 && window.DAYS_T1 && window.DAYS_T1[dayIndex]) return window.DAYS_T1[dayIndex];
        if (dayIndex <= 195 && window.DAYS_T2 && window.DAYS_T2[dayIndex]) return window.DAYS_T2[dayIndex];
        if (window.DAYS_T3 && window.DAYS_T3[dayIndex]) return window.DAYS_T3[dayIndex];
    }
    return null;
}

function getDayData(dayIndex) {
    const clampedDay = Math.max(1, Math.min(TOTAL_GESTATION_DAYS, dayIndex));
    const week = Math.floor(clampedDay / 7);
    const dayOfWeek = clampedDay % 7;
    const profile = getWeekProfile(week);
    const entry = getUniqueDayEntry(clampedDay);
    const ficha = (typeof window !== 'undefined' && Array.isArray(window.FICHAS_280))
        ? window.FICHAS_280[clampedDay - 1]
        : null;

    const t = dayOfWeek / 6;
    const lengthCm = +(profile.lenStart + (profile.lenEnd - profile.lenStart) * t).toFixed(2);
    const weightG = +(profile.weightStart + (profile.weightEnd - profile.weightStart) * t).toFixed(1);
    const weightLabel = weightG >= 1000
        ? `${(weightG / 1000).toFixed(2)} kg`
        : weightG < 1
            ? `< 1 g`
            : `${Math.round(weightG)} g`;

    const percent = +((clampedDay / TOTAL_GESTATION_DAYS) * 100).toFixed(1);
    const weekLabel = `Semana ${week} · ${dayOfWeek} ${dayOfWeek === 1 ? 'día' : 'días'}`;
    const shortLabel = `Sem ${week}+${dayOfWeek}`;

    const paragraphs = ficha && ficha.texto
        ? ficha.texto.split('\n\n')
        : [entry ? entry.desc : ''];

    return {
        dayIndex: clampedDay,
        week,
        semanaClinica: ficha ? ficha.semana : Math.ceil(clampedDay / 7),
        dayOfWeek,
        weekLabel,
        shortLabel,
        month: profile.month,
        trimester: ficha ? ficha.trimestre : profile.trimester,
        percent,
        remainingDays: TOTAL_GESTATION_DAYS - clampedDay,
        fruit: profile.fruit,
        fruitKey: profile.fruitKey,
        lengthCm,
        measureType: profile.measureType,
        weightG,
        weightLabel,
        tamanoTexto: ficha ? ficha.tamano : `${lengthCm} cm (${profile.measureType})`,
        pesoTexto: ficha ? ficha.peso : weightLabel,
        stage: profile.stage,
        diagram: entry ? entry.diagram : 'uterus-height',
        headline: ficha ? ficha.titulo : (entry ? entry.headline : `Día ${clampedDay} · ${weekLabel}`),
        paragraphs,
        datoCientifico: ficha ? ficha.dato_cientifico : (entry && entry.funFacts ? entry.funFacts[0] : ''),
        fuente: ficha ? ficha.fuente : 'Williams 26e / Langman 14e / Mayo Clinic / ACOG',
        traits: entry ? entry.traits : [],
        desc: ficha ? ficha.texto : (entry ? entry.desc : ''),
        funFacts: entry ? entry.funFacts : [],
        recommendations: entry ? entry.recommendations : []
    };
}

const controlsData = [
    {
        icon: '🩺',
        name: '1er Trimestre (Sem 6 – 13+6)',
        desc: 'Confirmación de viabilidad, analíticas iniciales (hemograma, grupo, serologías) y ecografía genética con translucencia nucal (sem 11–13+6).',
        price: 'Trimestre 1 · Fundación'
    },
    {
        icon: '🩻',
        name: 'Ecografía Morfológica (Sem 18 – 22)',
        desc: 'Evaluación detallada de anatomía fetal, placenta, líquido amniótico y crecimiento. Momento ideal alrededor de la semana 20.',
        price: 'Trimestre 2 · Anatomía'
    },
    {
        icon: '🧪',
        name: 'Tamizaje de Glucosa & Vacunas (Sem 24 – 28)',
        desc: 'Prueba de tolerancia oral a la glucosa, control de hierro/hemoglobina y aplicación de vacuna Tdap según criterio médico.',
        price: 'Trimestre 2 · Prevención'
    },
    {
        icon: '👶',
        name: 'Recta Final & Monitoreo (Sem 32 – 40)',
        desc: 'Control de crecimiento fetal, posición cefálica, cultivo de estreptococo B (sem 35–37) y controles semanales hasta el nacimiento.',
        price: 'Trimestre 3 · Nacimiento'
    }
];

const nutritionData = [
    {
        icon: '🥬',
        name: 'Ácido Fólico y Hierro + Vitamina C',
        desc: 'Espinacas, lentejas, carnes magras y cítricos para acompañar la expansión del volumen sanguíneo y la formación tisular.',
        price: 'Diario · 1°–3° Trimestre'
    },
    {
        icon: '🥛',
        name: 'Calcio, Vitamina D y Omega-3 (DHA)',
        desc: 'Yogur, almendras, semillas de chía y pescados bajos en mercurio para fortalecer huesos, visión y desarrollo cerebral.',
        price: 'Clave en 2° y 3° Trimestre'
    },
    {
        icon: '💧',
        name: 'Fibra Natural e Hidratación (2–2.5 L)',
        desc: 'Avena, pera, papaya, chía y agua constante para prevenir estreñimiento y calambres por progesterona.',
        price: 'Todos los días'
    }
];

const examsChecklist = [
    'Ecografía temprana de viabilidad (Sem 6–9)',
    'Analíticas de sangre y orina del 1er trimestre',
    'Ecografía de Translucencia Nucal (Sem 11–13+6)',
    'Ecografía Morfológica detallada (Sem 18–22)',
    'Curva de glucosa gestacional (Sem 24–28)',
    'Vacuna Tdap y control de hemoglobina (Sem 27–32)',
    'Cultivo Estreptococo Grupo B (Sem 35–37)'
];

const dailyCareChecklist = [
    'Suplemento prenatal / ácido fólico y hierro',
    'Beber 8 vasos de agua distribuidos en el día',
    'Caminata suave de 20–30 minutos o estiramientos',
    '3 series de ejercicios de suelo pélvico (Kegel)',
    'Descansar sobre el costado izquierdo',
    'Hidratar la piel de abdomen, pecho y caderas'
];

const hospitalBagChecklist = [
    'Documentos de identidad, carné prenatal y ecografías',
    'Pijamas cómodas de apertura frontal para lactancia',
    'Ropa de salida para mamá y 3 mudas para el bebé',
    'Pañales recién nacido, toallitas suaves y mantita',
    'Artículos de aseo personal y cargador largo de celular',
    'Silla de auto infantil instalada antes de la semana 37'
];
