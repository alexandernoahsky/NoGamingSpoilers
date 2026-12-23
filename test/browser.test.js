// SPDX-License-Identifier: MIT
// Uses the extension in a real Firefox, on small copies of how each site lays out its posts.

const test = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const https = require('node:https');
const os = require('node:os');
const path = require('node:path');
const { startFirefox } = require('./firefox.js');

const PAGES = {
  'www.youtube.com/': `
    <ytd-rich-item-renderer id="spoiler" style="display:block"><a href="/watch?v=1"><img alt=""></a>
      <h3><a href="/watch?v=1">Elden Ring ending explained</a></h3><span>Ann Lee</span></ytd-rich-item-renderer>
    <ytd-rich-item-renderer id="bread" style="display:block"><h3><a href="/watch?v=2">Sourdough for beginners</a></h3></ytd-rich-item-renderer>`,
  'www.youtube.com/watch': `
    <ytd-watch-metadata><div id="title"><h1>Elden Ring first hour</h1></div></ytd-watch-metadata>
    <ytd-comment-view-model id="comment" style="display:block">It was the sister all along</ytd-comment-view-model>`,
  'www.reddit.com/': `
    <shreddit-post id="spoiler" style="display:block" post-title="That boss in BG3"><a href="/r/games/1">That boss in BG3</a></shreddit-post>
    <shreddit-post id="bread" style="display:block" post-title="My first loaf"><a href="/r/bread/2">My first loaf</a></shreddit-post>`,
  'www.ign.com/': `<main><h1>Latest news</h1><ul>
    <li><a href="/a"><img alt=""><span>The final boss of <b>Elden</b> <b>Ring</b></span></a></li>
    <li><a href="/b"><span>New console colours</span></a></li></ul>
    <div class="grid"><div id="card"><a href="/c"><img alt=""></a><h3><a href="/c">Elden Ring lore</a></h3><p>Who she really is</p></div>
    <div id="other"><a href="/d"><img alt=""></a><h3><a href="/d">Racing game review</a></h3></div></div></main>`,
  'www.ign.com/article': `<article><h1>Elden Ring review</h1><p id="body">Elden Ring is a large game.</p></article>
    <section id="comments"><p>She dies</p></section>`,
  'store.steampowered.com/search/': `<form><input name="term"><div id="results">
    <a id="row" href="/app/1" style="display:block"><span>ELDEN RING</span></a>
    <a id="other" href="/app/2" style="display:block"><span>Farm Simulator</span></a></div></form>`,
  'www.gamespot.com/': `<h1 id="heading">Elden Ring</h1><form id="ask"><label>Search Elden Ring</label><input></form>`,
  'www.pcgamer.com/search/': '<article id="results"><p>Results for Elden Ring</p></article>',
  'www.example.com/': '<p id="post">Elden Ring ending</p>',
};

let firefox;
let server;
let port;

const address = (page) => `https://${page.replace('/', `:${port}/`)}`;
const isCovered = (selector) => `() => document.querySelector('${selector}').closest('[data-spoiler-cover]') !== null`;

async function saveSettings(settings) {
  await firefox.run(`() => browser.storage.local.set(${JSON.stringify(settings)})`, firefox.library);
}

const playing = (...names) => ({ paused: false, games: names.map((name) => ({ name, extraWords: [], finished: false })) });

function makeCertificate() {
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'nogamingspoilers-cert-'));
  const [key, cert] = ['key.pem', 'cert.pem'].map((file) => path.join(folder, file));
  execFileSync('openssl', ['req', '-x509', '-newkey', 'rsa:2048', '-nodes', '-days', '1', '-subj', '/CN=localhost',
    '-keyout', key, '-out', cert], { stdio: 'ignore', timeout: 20_000 });
  const pair = { key: fs.readFileSync(key), cert: fs.readFileSync(cert) };
  fs.rmSync(folder, { recursive: true });
  return pair;
}

test.before(async () => {
  server = https.createServer(makeCertificate(), (request, response) => {
    const page = PAGES[request.headers.host.split(':')[0] + request.url.split('?')[0]];
    response.writeHead(page ? 200 : 404, { 'content-type': 'text/html; charset=utf-8' });
    response.end(`<!DOCTYPE html><html><body>${page ?? ''}</body></html>`);
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  port = server.address().port;
  firefox = await startFirefox({ hosts: Object.keys(PAGES).map((page) => page.split('/')[0]) });
});

test.after(async () => {
  await firefox?.stop();
  server.close();
});

test('covers the matching video and leaves the other', async () => {
  await saveSettings(playing('Elden Ring'));
  await firefox.open(address('www.youtube.com/'));
  await firefox.until(isCovered('#spoiler'));
  assert.equal(await firefox.run(isCovered('#bread')), false);
  assert.equal(await firefox.run("() => getComputedStyle(document.querySelector('#spoiler h3 a')).visibility"), 'hidden');
  assert.match(await firefox.run("() => getComputedStyle(document.querySelector('#spoiler'), '::after').content"), /Possible spoiler/);
});

test('a spoiler is never drawn while the page loads', async () => {
  const { script } = await firefox.send('script.addPreloadScript', { functionDeclaration: `() => {
    window.framesWithSpoiler = 0;
    const look = () => {
      const headline = document.querySelector('#spoiler h3 a');
      if (headline?.checkVisibility({ visibilityProperty: true, opacityProperty: true })) window.framesWithSpoiler += 1;
      requestAnimationFrame(look);
    };
    requestAnimationFrame(look);
  }` });
  for (let load = 0; load < 5; load += 1) {
    await firefox.open(address('www.youtube.com/'));
    await firefox.until(isCovered('#spoiler'));
    await firefox.until("() => !document.documentElement.hasAttribute('data-spoiler-wait')");
    assert.equal(await firefox.run('() => window.framesWithSpoiler'), 0);
  }
  await firefox.send('script.removePreloadScript', { script });
});

test('a page is not left blank if the saved list never arrives', async () => {
  const opacity = '() => getComputedStyle(document.body).opacity';
  await firefox.run("() => { document.documentElement.setAttribute('data-spoiler-wait', ''); }");
  assert.equal(await firefox.run(opacity), '0');
  await firefox.run('() => { for (const wait of document.body.getAnimations()) wait.currentTime = 5001; }');
  assert.equal(await firefox.run(opacity), '1');
  await firefox.run("() => document.documentElement.removeAttribute('data-spoiler-wait')");
});

test('does not tell the page which game is on the list', async () => {
  const label = await firefox.run("() => document.querySelector('#spoiler').getAttribute('aria-label')");
  assert.doesNotMatch(label, /elden/i);
});

test('the first click shows the post without opening it', async () => {
  await firefox.click('#spoiler');
  await firefox.until("() => !document.querySelector('[data-spoiler-cover]')");
  assert.equal(await firefox.run("() => location.pathname"), '/');
  assert.equal(await firefox.run("() => document.querySelector('#spoiler').hasAttribute('role')"), false);
});

test('Enter shows a covered post', async () => {
  await firefox.open(address('www.youtube.com/'));
  await firefox.until(isCovered('#spoiler'));
  await firefox.run("() => document.querySelector('#spoiler').focus()");
  await firefox.press('\uE007');
  await firefox.until("() => !document.querySelector('[data-spoiler-cover]')");
});

test('a post loaded later is covered, and uncovered when the element is reused', async () => {
  await firefox.run("() => { document.querySelector('#bread a').textContent = 'ELDEN RING secret ending'; }");
  await firefox.until(isCovered('#bread'));
  await firefox.run("() => { document.querySelector('#bread a').textContent = 'Rye bread'; }");
  await firefox.until("() => !document.querySelector('#bread').hasAttribute('data-spoiler-cover')");
});

test('comments on a video about the game are covered even when they do not name it', async () => {
  await firefox.open(address('www.youtube.com/watch'));
  await firefox.until(isCovered('#comment'));
  assert.equal(await firefox.run(isCovered('h1')), false);
});

test('Reddit posts are matched by short name', async () => {
  await saveSettings(playing("Baldur's Gate 3"));
  await firefox.open(address('www.reddit.com/'));
  await firefox.until(isCovered('#spoiler'));
  assert.equal(await firefox.run(isCovered('#bread')), false);
});

test('sites without their own rules get whole cards covered', async () => {
  await saveSettings(playing('Elden Ring'));
  await firefox.open(address('www.ign.com/'));
  await firefox.until("() => document.querySelectorAll('[data-spoiler-cover]').length === 2");
  assert.equal(await firefox.run("() => document.querySelector('li').hasAttribute('data-spoiler-cover')"), true);
  assert.equal(await firefox.run("() => document.querySelector('#card').hasAttribute('data-spoiler-cover')"), true);
});

test('an article opened on purpose stays readable, its comments do not', async () => {
  await firefox.open(address('www.ign.com/article'));
  await firefox.until(isCovered('#comments'));
  assert.equal(await firefox.run(isCovered('#body')), false);
});

test('results inside a form are covered', async () => {
  await firefox.open(address('store.steampowered.com/search/'));
  await firefox.until(isCovered('#row'));
  assert.equal(await firefox.run(isCovered('#other')), false);
});

test('a container that fills up later is not covered as a whole', async () => {
  await firefox.open(address('www.pcgamer.com/search/'));
  await firefox.until(isCovered('#results'));
  await firefox.run(`() => {
    for (let n = 1; n <= 30; n += 1) {
      const row = document.createElement('div');
      row.innerHTML = '<a href="/' + n + '">' + (n === 1 ? 'Elden Ring secret' : 'A long headline about keyboards ' + n) + '</a>';
      document.querySelector('#results').append(row);
    }
  }`);
  await firefox.until("() => !document.querySelector('#results').hasAttribute('data-spoiler-cover')");
  assert.equal(await firefox.run(isCovered('a[href="/1"]')), true);
  assert.equal(await firefox.run(isCovered('a[href="/2"]')), false);
});

test('page headings and search boxes are never covered', async () => {
  await firefox.open(address('www.gamespot.com/'));
  await new Promise((resolve) => setTimeout(resolve, 500));
  assert.equal(await firefox.run("() => document.querySelectorAll('[data-spoiler-cover]').length"), 0);
});

test('nothing runs on other websites unless allowed', async () => {
  await firefox.open(address('www.example.com/'));
  await new Promise((resolve) => setTimeout(resolve, 500));
  assert.equal(await firefox.run(isCovered('#post')), false);
});

test('every website is covered once the player allows it', async () => {
  await firefox.allowEverySite();
  await firefox.until("() => browser.scripting.getRegisteredContentScripts().then((scripts) => scripts.length === 1)", firefox.library);
  await firefox.open(address('www.example.com/'));
  await firefox.until(isCovered('#post'));
});

test('pausing uncovers everything', async () => {
  await saveSettings({ ...playing('Elden Ring'), paused: true });
  await firefox.open(address('www.youtube.com/'));
  await new Promise((resolve) => setTimeout(resolve, 500));
  assert.equal(await firefox.run(isCovered('#spoiler')), false);
});

test('picking a case in the library adds the game, picking it again removes it', async () => {
  await saveSettings(playing());
  const picked = "() => browser.storage.local.get('games').then(({ games }) => games.map((game) => game.name))";
  await firefox.click('[data-name="Elden Ring"]', firefox.library);
  await firefox.until("() => document.querySelector('#playing h3')?.textContent === 'Elden Ring'", firefox.library);
  assert.deepEqual(await firefox.run(picked, firefox.library), ['Elden Ring']);
  await firefox.click('[data-name="Elden Ring"]', firefox.library);
  await firefox.until("() => !document.querySelector('#playing h3')", firefox.library);
  assert.deepEqual(await firefox.run(picked, firefox.library), []);
});

test('a game missing from the library can be typed in and added with Enter', async () => {
  await firefox.run("() => { const s = document.querySelector('#search'); s.value = 'Moonlit Orchard'; s.dispatchEvent(new Event('input')); s.focus(); }", firefox.library);
  await firefox.press('\uE007', firefox.library);
  await firefox.until("() => document.querySelector('#playing h3')?.textContent === 'Moonlit Orchard'", firefox.library);
});

test('the toolbar window marks a game as finished', async () => {
  await saveSettings(playing('Elden Ring'));
  const popup = await firefox.openPopup();
  await firefox.until("() => document.querySelector('#playing span')?.textContent === 'Elden Ring'", popup);
  await firefox.run("() => document.querySelector('#playing button').click()", popup);
  await firefox.until("() => document.querySelector('#finished h3')?.textContent === 'Elden Ring'", firefox.library);
});
