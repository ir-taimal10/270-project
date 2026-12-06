# Especificación Técnica: PWA Guía de Gestación Día a Día ("Limonchello · Dulce Espera")

Esta especificación define la arquitectura, el diseño visual inspirado en guías de maternidad, el comportamiento interactivo (alineado con `italia-app`) y la publicación en red local/pública mediante servidor Node.js (`0.0.0.0`) y código QR para iPhone.

---

## 1. Arquitectura de Servidor y Distribución Móvil

A diferencia de un servidor estático simple, la aplicación se sirve mediante un servidor **Node.js** propio (`server.js`), siguiendo la arquitectura de `WebService` con soporte para archivos estáticos PWA, CORS, MIME types correctos (`application/manifest+json`, `image/svg+xml`, etc.), endpoint de estado (`/api/status`) y generación automática de códigos QR.

```mermaid
graph LR
    classDef apple fill:#E87A90,stroke:#FFFFFF,stroke-width:2px,color:#FFFFFF;
    classDef qr fill:#FFB74D,stroke:#FFFFFF,stroke-width:2px,color:#202124;
    classDef server fill:#6EC1A4,stroke:#FFFFFF,stroke-width:2px,color:#FFFFFF;
    classDef tunnel fill:#7EB6FF,stroke:#FFFFFF,stroke-width:2px,color:#FFFFFF;

    A["📱 iPhone (Safari)<br/>Escanea QR"]:::apple
    B["📷 QR Generado<br/>http://190.66.84.199:8090<br/>(+ IP LAN / HTTPS Túnel)"]:::qr
    C["💻 Servidor Node.js (server.js)<br/>0.0.0.0:8090"]:::server
    D["🔒 Túnel HTTPS (Opcional iOS SW)<br/>ssh -R 80:localhost:8090 localhost.run"]:::tunnel

    A --> B
    B --> C
    A -. "Para instalar Service Worker Offline en iOS" .-> D
    D -. "Proxy HTTPS" .-> C
```

### Restricción de iOS y Service Workers (Solución 100% Local sin Externos)
- Apple Safari exige **HTTPS** (o `localhost`) para habilitar **Service Workers** (`navigator.serviceWorker`) y **CacheStorage** (`window.caches`).
- Para resolverlo **100% en local sin servicios externos**, `server.js` levanta simultáneamente:
  - **HTTP (`0.0.0.0:8090`):** acceso rápido, visor `/qr` y descarga del certificado raíz local `/cert/dulce-espera-ca.crt`.
  - **HTTPS (`0.0.0.0:8443`):** servidor TLS firmado por la CA local (`certs/ca.crt` + `certs/server.crt` con SAN para la IP local). Una vez instalado y confiado el certificado en el iPhone (*Ajustes → Perfil descargado* y *General → Información → Certificados de confianza*), el botón **`☁️ Guardar Offline`** y la instalación PWA offline funcionan de manera nativa en la red Wi-Fi local.
- *(Opcional)* Si no se desea instalar certificado en el dispositivo, también sigue disponible el túnel externo `ssh -R 80:localhost:8090 localhost.run`.

### Arranque del Servidor
El servidor escucha en todas las interfaces (`0.0.0.0`) en el puerto configurado (`PORT = process.env.PORT || 8090`):
```js
server.listen(PORT, '0.0.0.0', () => {
    console.log(`=======================================================`);
    console.log(` Listening on: http://0.0.0.0:${PORT}`);
    console.log(`=======================================================`);
});
```

---

## 2. Estilo Visual: Fusión `italia-app` + Guías de Maternidad

La interfaz conserva la estructura y fluidez móvil de `italia-app`, adaptada a la estética orgánica y didáctica de las guías médicas de maternidad:

### Paleta Cromática por Trimestres (Código de Maternidad)
| Etapa | Semanas | Color Guía | Significado |
|---|---|---|---|
| **1er Trimestre** | Semanas 1 – 12 | Verde Salvia / Menta (`#6EC1A4`) | Fundación, tubo neural y organogénesis |
| **2do Trimestre** | Semanas 13 – 27 | Durazno / Rosa Coral (`#EC708E` & `#FFB27D`) | Crecimiento, sentidos y primeros movimientos |
| **3er Trimestre** | Semanas 28 – 40 | Azul Cielo / Lavanda (`#7EB6FF`) | Maduración pulmonar, ganancia de peso y preparación al parto |

### Sistema de Diseño (Glassmorphism Suave)
- **Tipografía:** `Outfit` (Google Fonts) + iconos `Material Icons Round`.
- **Tarjetas (`.glass`):** `backdrop-filter: blur(14px)`, bordes translúcidos suaves, esquinas redondeadas (`24px`) y gradiente radial ambiental (con opción de alternar entre modo oscuro cálido por defecto y modo lectura clara tipo guía impresa).
- **Cabecera (`.app-header`):** Título de la app, subtítulo de etapa actual, botón de caché offline (`☁️ Guardar Offline`), selector de tema y emblema SVG.

---

## 3. Comportamiento y Funcionalidades Día a Día

### 3.1 Tarjeta Resumen y Barra de Progreso (0 a 9 Meses / 280 Días)
- **Cálculo Gestacional Automático:** Anclado para que la fecha actual (`2026-12-03`) corresponda exactamente a **Semana 13 y 3 días** (`Día 94 de 280`, `33.6%`), con avance automático cada día calendario hasta completar los **9 meses (40 semanas / 280 días = 100%)**.
- **Barra de Progreso Dinámica (`.progress-container` / `.progress-bar`):**
  - Muestra el porcentaje exacto (`%`), días transcurridos y días restantes hasta la Fecha Probable de Parto (FPP).
  - Incluye marcadores visuales de los 3 trimestres y los 9 meses.
  - Al explorar cualquier día pasado o futuro (Días 1–280), la barra y la ficha se actualizan en tiempo real para reflejar el progreso en ese día.

### 3.2 Ficha Diaria Completa (Días 1 a 280)
Cada día cuenta con una ficha estructurada que incluye:
1. **Encabezado del Día:** Semana + días (`Sem 13 · 3 días`), número de día global (`Día 94 / 280`), mes de embarazo y trimestre.
2. **Características del Bebé:** Longitud estimada (`cm` CRL o coronilla-talón), peso estimado (`g` / `kg`), fruta/semilla comparativa (p. ej. *Limón* en la semana 13+3) y desarrollo anatómico específico de ese día.
3. **Descripción e Información:** Texto claro y cálido explicando los cambios del bebé y del cuerpo materno en esa jornada.
4. **Datos de Interés:** Curiosidades científicas y hitos sorprendentes propios de esa etapa (huellas dactilares, deglución de líquido amniótico, acomodación intestinal, etc.).
5. **Recomendaciones Diarias:** Consejos accionables según la etapa (nutrición, hidratación, postura sobre costado izquierdo, ejercicios de Kegel, controles ecográficos y señales de cuidado).

### 3.3 Diagramas Educativos en SVG
Siguiendo el lenguaje visual de las guías de maternidad, todas las ilustraciones anatómicas y comparativas se generan dinámicamente en **SVG vectorial** (`public/svg-diagrams.js`):
- **Diagrama Fetal y Uterino:** Ilustración evolutiva del embrión/feto dentro del saco amniótico y útero, con placenta, cordón umbilical y etiquetas anatómicas según la semana (implantación, embrión en C, feto 1er/2do/3er trimestre, posición cefálica).
- **Diagrama de Tamaño y Regla Biométrica:** Ilustración vectorial de la fruta/semilla correspondiente junto a una regla graduada en centímetros/milímetros.
- **Diagrama Contextual de Maternidad / Cuidado:** Curva de altura uterina y hitos de los 9 meses, más diagramas de postura lateral izquierda (flujo en vena cava), suelo pélvico (Kegel) o encajamiento pélvico según la recomendación del día.

### 3.4 Navegación por Pestañas (Comportamiento `italia-app`)
1. **Día a Día:** Ficha interactiva del día seleccionado con navegación (`◀ Anterior`, `Hoy (13+3)`, `Siguiente ▶`, selector rápido de semana) + línea de tiempo expandible día a día (`.timeline-item` con acordeón `.timeline-details.open` y feedback háptico `vibrate()`).
2. **Guía & Controles:** Resumen visual de los 9 meses en SVG, calendario de controles prenatales y ecografías, guía nutricional por trimestre y señales de alerta.
3. **Mi Checklist:** Listas interactivas con casillas personalizadas y persistencia en `localStorage` (Exámenes prenatales, Hábitos diarios y Maleta de clínica).

---

## 4. Estructura de Archivos del Proyecto

```text
limonchello/
├── .gitignore
├── .github/
│   └── workflows/
│       └── deploy.yml         # Despliegue automático a GitHub Pages (path: './public')
├── package.json
├── server.js                  # Servidor HTTP/HTTPS 0.0.0.0:PORT + generador QR
├── specs/
│   └── pwa-technical-spec.md  # Esta especificación
└── public/
    ├── index.html             # Shell PWA móvil (iOS/Android) con rutas relativas ./
    ├── style.css              # Estilos glassmorphism + paleta guías de maternidad
    ├── app.js                 # Lógica de progreso, pestañas, SW y día activo
    ├── svg-diagrams.js        # Motor de diagramas SVG anatómicos, frutas y cuidados
    ├── manifest.webmanifest   # Manifiesto PWA con scope/start_url relativos e iconos PNG
    ├── sw.js                  # Service Worker para caché offline
    ├── icons/
    │   ├── icon-192.png       # Ícono PWA 192x192
    │   └── icon-512.png       # Ícono PWA 512x512 (any maskable)
    └── data/
        ├── days-t1.js         # Fichas únicas días 1–90 (1er trimestre)
        ├── days-t2.js         # Fichas únicas días 91–195 (2do trimestre, hoy Sem 13+3)
        ├── days-t3.js         # Fichas únicas días 196–280 (3er trimestre hasta 9 meses)
        └── gestation.js       # Índice biométrico y ensamblador de los 280 días + guías
```

## 5. Despliegue en GitHub Pages (Vanilla HTTPS Nativo)
- La app es **100% Vanilla HTML/JS/CSS** dentro de `public/`, por lo que todas las rutas (`./index.html`, `./manifest.webmanifest`, `./sw.js`, `./icons/*.png`, `./data/*.js`) son relativas y funcionan bajo cualquier subruta `https://TU-USUARIO.github.io/NOMBRE-REPO/`.
- El flujo `.github/workflows/deploy.yml` publica directamente `./public` en cada `push` a `main` sin paso de build ni dependencias externas.
