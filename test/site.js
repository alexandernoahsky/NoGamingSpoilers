// SPDX-License-Identifier: MIT
// Serves test pages at the addresses of real sites and opens them in Firefox.

const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const https = require('node:https');
const os = require('node:os');
const path = require('node:path');
const { startFirefox } = require('./firefox.js');

function makeCertificate() {
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'nogamingspoilers-cert-'));
  const [key, cert] = ['key.pem', 'cert.pem'].map((file) => path.join(folder, file));
  execFileSync('openssl', ['req', '-x509', '-newkey', 'rsa:2048', '-nodes', '-days', '1', '-subj', '/CN=localhost',
    '-keyout', key, '-out', cert], { stdio: 'ignore', timeout: 20_000 });
  const pair = { key: fs.readFileSync(key), cert: fs.readFileSync(cert) };
  fs.rmSync(folder, { recursive: true });
  return pair;
}

async function startSite(pages) {
  const server = https.createServer(makeCertificate(), (request, response) => {
    const page = pages[request.headers.host.split(':')[0] + request.url.split('?')[0]];
    response.writeHead(page ? 200 : 404, { 'content-type': 'text/html; charset=utf-8' });
    response.end(`<!DOCTYPE html><html><body>${page ?? ''}</body></html>`);
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const firefox = await startFirefox({ hosts: Object.keys(pages).map((page) => page.split('/')[0]) });
  const site = {
    firefox,
    open: (page) => firefox.open(`https://${page.replace('/', `:${server.address().port}/`)}`),
    saveSettings: (settings) =>
      firefox.run(`() => browser.storage.local.set(${JSON.stringify(settings)})`, firefox.library),
    async stop() {
      await firefox.stop();
      server.close();
    },
  };
  await site.saveSettings({ paused: false, games: [{ name: 'Elden Ring', extraWords: [], finished: false }] });
  return site;
}

module.exports = { startSite };
