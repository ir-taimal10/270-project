const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');
const os = require('os');

let QRCode = null;
try {
    QRCode = require('qrcode');
} catch (_) {
    QRCode = null;
}

const PORT = Number(process.env.PORT) || 8090;
const HTTPS_PORT = Number(process.env.HTTPS_PORT) || 8443;
const PUBLIC_HOST = process.env.PUBLIC_HOST || '190.66.84.199';
const PUBLIC_DIR = path.join(__dirname, 'public');
const CERTS_DIR = path.join(__dirname, 'certs');

const MIME_TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.crt': 'application/x-x509-ca-cert',
    '.cer': 'application/x-x509-ca-cert',
    '.webmanifest': 'application/manifest+json'
};

function getLanIp() {
    const interfaces = os.networkInterfaces();
    for (const name of Object.keys(interfaces)) {
        for (const iface of interfaces[name]) {
            if (iface.family === 'IPv4' && !iface.internal) {
                return iface.address;
            }
        }
    }
    return '127.0.0.1';
}

function hasLocalTls() {
    return (
        fs.existsSync(path.join(CERTS_DIR, 'server.key')) &&
        fs.existsSync(path.join(CERTS_DIR, 'server.crt')) &&
        fs.existsSync(path.join(CERTS_DIR, 'ca.crt'))
    );
}

function serveFile(filePath, res) {
    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    res.setHeader('Cache-Control', 'no-cache, must-revalidate');
    res.writeHead(200, { 'Content-Type': contentType });
    const stream = fs.createReadStream(filePath);
    stream.on('error', () => {
        if (!res.headersSent) {
            res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
            res.end('500 Internal Server Error');
        }
    });
    stream.pipe(res);
}

async function renderQrPage(res, targetUrl, lanUrl, httpsLanUrl) {
    let publicQrSvg = '';
    let lanQrSvg = '';
    let httpsQrSvg = '';

    if (QRCode) {
        publicQrSvg = await QRCode.toString(targetUrl, { type: 'svg', margin: 2, width: 220 });
        lanQrSvg = await QRCode.toString(lanUrl, { type: 'svg', margin: 2, width: 220 });
        if (httpsLanUrl) {
            httpsQrSvg = await QRCode.toString(httpsLanUrl, { type: 'svg', margin: 2, width: 240 });
        }
    }

    const html = `<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>QR iPhone · Dulce Espera PWA</title>
    <style>
        body {
            margin: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
            background: #120e14; color: #fff; min-height: 100vh;
            display: flex; align-items: center; justify-content: center; padding: 24px;
        }
        .wrap { max-width: 980px; width: 100%; display: grid; gap: 20px; grid-template-columns: repeat(auto-fit, minmax(270px, 1fr)); }
        .card {
            background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.12);
            border-radius: 24px; padding: 22px; text-align: center;
        }
        .card.featured { border-color: rgba(110,193,164,0.5); background: rgba(110,193,164,0.08); }
        .qr-box { background: #fff; padding: 12px; border-radius: 18px; display: inline-block; margin: 12px 0; }
        .badge { display: inline-block; padding: 4px 12px; border-radius: 999px; font-size: 12px; font-weight: 700; background: rgba(236,112,142,0.2); color: #ffb2c4; }
        .badge.ok { background: rgba(110,193,164,0.25); color: #9ce5cb; }
        .btn { display: inline-block; margin-top: 10px; padding: 10px 16px; border-radius: 12px; background: #6EC1A4; color: #120e14; font-weight: 700; text-decoration: none; font-size: 14px; }
        .steps { text-align: left; font-size: 13px; line-height: 1.45; color: #d8ced4; margin-top: 12px; padding-left: 18px; }
        a { color: #ffb27d; word-break: break-all; }
    </style>
</head>
<body>
    <div class="wrap">
        <div class="card featured">
            <span class="badge ok">HTTPS Local (Offline 100% sin externos)</span>
            <h2>Modo Offline en iPhone</h2>
            <div class="qr-box">${httpsQrSvg || '<p>Certificado no generado</p>'}</div>
            <p><a href="${httpsLanUrl || '#'}">${httpsLanUrl || 'No disponible'}</a></p>
            <a class="btn" href="/cert/dulce-espera-ca.crt">1. Descargar Certificado Local (.crt)</a>
            <ol class="steps">
                <li>Abre esta página en Safari y toca <strong>Descargar Certificado Local</strong>.</li>
                <li>Ve a <strong>Ajustes → Perfil descargado → Instalar</strong>.</li>
                <li>Ve a <strong>Ajustes → General → Información → Certificados de confianza</strong> y activa <em>Dulce Espera Local CA</em>.</li>
                <li>Abre <a href="${httpsLanUrl}">${httpsLanUrl}</a> y pulsa <strong>Guardar Offline</strong>.</li>
            </ol>
        </div>
        <div class="card">
            <span class="badge">Red Wi-Fi Local (HTTP)</span>
            <h2>Acceso Rápido Wi-Fi</h2>
            <div class="qr-box">${lanQrSvg || '<p>QR no disponible</p>'}</div>
            <p><a href="${lanUrl}">${lanUrl}</a></p>
        </div>
        <div class="card">
            <span class="badge">IP Pública / Solicitada</span>
            <h2>Acceso Externo</h2>
            <div class="qr-box">${publicQrSvg || '<p>QR no disponible</p>'}</div>
            <p><a href="${targetUrl}">${targetUrl}</a></p>
        </div>
    </div>
</body>
</html>`;
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(html);
}

async function handleRequest(req, res) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        res.writeHead(204);
        res.end();
        return;
    }

    const proto = req.socket && req.socket.encrypted ? 'https' : 'http';
    const parsedUrl = new URL(req.url, `${proto}://${req.headers.host || 'localhost'}`);
    let pathname = decodeURIComponent(parsedUrl.pathname);

    if (pathname === '/api/status') {
        const lanIp = getLanIp();
        const tlsReady = hasLocalTls();
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({
            status: 'online',
            app: 'Limonchello · Dulce Espera PWA',
            port: PORT,
            httpsPort: tlsReady ? HTTPS_PORT : null,
            publicUrl: `http://${PUBLIC_HOST}:${PORT}`,
            lanUrl: `http://${lanIp}:${PORT}`,
            httpsLanUrl: tlsReady ? `https://${lanIp}:${HTTPS_PORT}` : null
        }, null, 2));
        return;
    }

    if (pathname === '/cert/dulce-espera-ca.crt') {
        const caPath = path.join(CERTS_DIR, 'ca.crt');
        if (!fs.existsSync(caPath)) {
            res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
            res.end('Certificado CA local no encontrado');
            return;
        }
        res.setHeader('Content-Type', 'application/x-x509-ca-cert');
        res.setHeader('Content-Disposition', 'attachment; filename="dulce-espera-ca.crt"');
        res.writeHead(200);
        fs.createReadStream(caPath).pipe(res);
        return;
    }

    if (pathname === '/qr') {
        const lanIp = getLanIp();
        const lanUrl = `http://${lanIp}:${PORT}`;
        const targetUrl = `http://${PUBLIC_HOST}:${PORT}`;
        const httpsLanUrl = hasLocalTls() ? `https://${lanIp}:${HTTPS_PORT}` : null;
        await renderQrPage(res, targetUrl, lanUrl, httpsLanUrl);
        return;
    }

    if (pathname === '/') {
        pathname = '/index.html';
    }

    const safePath = path.normalize(path.join(PUBLIC_DIR, pathname));
    if (!safePath.startsWith(PUBLIC_DIR)) {
        res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('403 Forbidden');
        return;
    }

    fs.stat(safePath, (err, stats) => {
        if (err || !stats.isFile()) {
            if (!path.extname(pathname)) {
                return serveFile(path.join(PUBLIC_DIR, 'index.html'), res);
            }
            res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
            res.end('404 Not Found');
            return;
        }
        serveFile(safePath, res);
    });
}

const server = http.createServer(handleRequest);

async function generateQrAssets() {
    if (!QRCode) return;
    const lanIp = getLanIp();
    const publicUrl = `http://${PUBLIC_HOST}:${PORT}`;
    const lanUrl = `http://${lanIp}:${PORT}`;
    const httpsLanUrl = hasLocalTls() ? `https://${lanIp}:${HTTPS_PORT}` : null;

    await QRCode.toFile(path.join(__dirname, 'qr-iphone.png'), publicUrl, {
        width: 512,
        margin: 2,
        color: { dark: '#1E1620', light: '#FFF9F6' }
    });
    await QRCode.toFile(path.join(__dirname, 'qr-lan.png'), lanUrl, {
        width: 512,
        margin: 2,
        color: { dark: '#1E1620', light: '#FFF9F6' }
    });
    if (httpsLanUrl) {
        await QRCode.toFile(path.join(__dirname, 'qr-https.png'), httpsLanUrl, {
            width: 512,
            margin: 2,
            color: { dark: '#1E1620', light: '#FFF9F6' }
        });
    }

    const terminalQr = await QRCode.toString(httpsLanUrl || lanUrl, { type: 'terminal', small: true });
    console.log(`📱 QR principal (${httpsLanUrl || lanUrl}):\n${terminalQr}`);
    console.log(`🏠 HTTP Wi-Fi Local: ${lanUrl}`);
    if (httpsLanUrl) {
        console.log(`🔒 HTTPS Wi-Fi Local (Offline sin externos): ${httpsLanUrl}`);
        console.log(`📜 Certificado CA para iPhone: ${lanUrl}/cert/dulce-espera-ca.crt`);
    }
    console.log(`🖼️  Vista QR en navegador: http://localhost:${PORT}/qr`);
}

server.listen(PORT, '0.0.0.0', () => {
    console.log(`=======================================================`);
    
    console.log(` Listening on: http://0.0.0.0:${PORT}`);

    console.log(`=======================================================`);
    generateQrAssets().catch((err) => {
        console.warn('No se pudo generar el QR:', err.message);
    });
});

if (hasLocalTls()) {
    const httpsServer = https.createServer(
        {
            key: fs.readFileSync(path.join(CERTS_DIR, 'server.key')),
            cert: fs.readFileSync(path.join(CERTS_DIR, 'server.crt'))
        },
        handleRequest
    );
    httpsServer.listen(HTTPS_PORT, '0.0.0.0', () => {
        console.log(`🔒 HTTPS Local Listening on: https://0.0.0.0:${HTTPS_PORT}`);
    });
}
