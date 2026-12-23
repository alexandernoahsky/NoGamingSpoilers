// SPDX-License-Identifier: MIT
// Starts a real Firefox with a throwaway profile and the extension installed,
// and talks to it over WebDriver BiDi so the tests need no packages.

const { spawn } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const EXTENSION_ID = '@nogamingspoilers';
const EXTENSION_HOST = '6f0c1c5e-3a52-4a5e-9f0e-0d6d3a9b7c11';
const ANSWER_TIMEOUT_MS = 30_000;

function profilePreferences({ hosts, language, dark }) {
  return {
    'extensions.webextensions.uuids': JSON.stringify({ [EXTENSION_ID]: EXTENSION_HOST }),
    // Lets the test pages answer at addresses the extension really runs on.
    'network.dns.localDomains': hosts.join(','),
    'intl.locale.requested': language,
    'intl.accept_languages': language,
    'ui.systemUsesDarkTheme': dark ? 1 : 0,
    'layout.css.prefers-color-scheme.content-override': dark ? 0 : 1,
    'datareporting.policy.dataSubmissionEnabled': false,
    'browser.shell.checkDefaultBrowser': false,
  };
}

async function startFirefox({ hosts = [], language = 'en-US', dark = false } = {}) {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'nogamingspoilers-'));
  const preferences = Object.entries(profilePreferences({ hosts, language, dark }));
  fs.writeFileSync(path.join(profile, 'user.js'),
    preferences.map(([name, value]) => `user_pref(${JSON.stringify(name)}, ${JSON.stringify(value)});\n`).join(''));

  const firefox = spawn('firefox',
    ['--headless', '--no-remote', '--profile', profile, '--remote-debugging-port', '0'],
    // Without this Firefox refuses to run test scripts in the extension's own pages.
    { env: { ...process.env, MOZ_REMOTE_ALLOW_SYSTEM_ACCESS: '1' } });
  const address = await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('Firefox did not start')), ANSWER_TIMEOUT_MS);
    firefox.stderr.on('data', (output) => {
      const found = /WebDriver BiDi listening on (ws:\S+)/.exec(output);
      if (!found) return;
      clearTimeout(timer);
      resolve(found[1]);
    });
  });

  const socket = new WebSocket(`${address}/session`);
  await new Promise((resolve, reject) => {
    socket.addEventListener('open', resolve);
    socket.addEventListener('error', reject);
  });
  const waiting = new Map();
  socket.addEventListener('message', ({ data }) => {
    const answer = JSON.parse(data);
    const { resolve, reject, timer } = waiting.get(answer.id) ?? {};
    if (!resolve) return;
    clearTimeout(timer);
    waiting.delete(answer.id);
    if (answer.type === 'error') reject(new Error(`${answer.error}: ${answer.message}`));
    else resolve(answer.result);
  });

  let lastId = 0;
  function send(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = ++lastId;
      const timer = setTimeout(() => reject(new Error(`${method} timed out`)), ANSWER_TIMEOUT_MS);
      waiting.set(id, { resolve, reject, timer });
      socket.send(JSON.stringify({ id, method, params }));
    });
  }

  await send('session.new', { capabilities: { alwaysMatch: { acceptInsecureCerts: true } } });
  await send('webExtension.install', {
    extensionData: { type: 'path', path: path.join(__dirname, '../extension') },
  });

  // Installing opens the library, which is the only way to reach it: tests may not navigate to extension pages.
  async function findTab(page) {
    const giveUp = Date.now() + ANSWER_TIMEOUT_MS;
    while (Date.now() < giveUp) {
      const { contexts } = await send('browsingContext.getTree');
      const found = contexts.find((context) => context.url === `moz-extension://${EXTENSION_HOST}/${page}`);
      if (found) return found.context;
      await new Promise((resolve) => setTimeout(resolve, 50));
    }
    throw new Error(`${page} did not open`);
  }
  const library = await findTab('library/library.html');
  const { context: tab } = await send('browsingContext.create', { type: 'tab' });

  async function run(script, context = tab) {
    const { result, exceptionDetails } = await send('script.evaluate', {
      expression: `(async () => JSON.stringify(await (${script})()) ?? 'null')()`,
      target: { context }, awaitPromise: true, userActivation: true,
    });
    if (exceptionDetails) throw new Error(exceptionDetails.text);
    return JSON.parse(result.value);
  }

  async function runInBrowser(script) {
    const { contexts } = await send('browsingContext.getTree', { 'moz:scope': 'chrome' });
    await run(`async () => {
      const { extension } = WebExtensionPolicy.getByID('${EXTENSION_ID}');
      await ${script};
      return true;
    }`, contexts[0].context);
  }

  return {
    send,
    tab,
    run,
    library,
    async openPopup() {
      await runInBrowser(`gBrowser.addTab(extension.baseURL + 'popup/popup.html', { triggeringPrincipal: extension.principal })`);
      return findTab('popup/popup.html');
    },
    showLibrary: () => runInBrowser(`(gBrowser.selectedTab = gBrowser.tabs.find((tab) =>
      tab.linkedBrowser.currentURI.spec.endsWith('library/library.html')))`),
    collectGarbage: () => runInBrowser(`(async () => {
      for (let round = 0; round < 3; round += 1) {
        Services.obs.notifyObservers(null, 'child-gc-request');
        Services.obs.notifyObservers(null, 'child-cc-request');
        await new Promise((resolve) => setTimeout(resolve, 300));
      }
    })()`),
    // Stands in for the player pressing Allow, which happens in a Firefox window tests cannot click.
    allowEverySite: () => runInBrowser(`ChromeUtils.importESModule('resource://gre/modules/ExtensionPermissions.sys.mjs')
      .ExtensionPermissions.add(extension.id, { permissions: [], origins: ['*://*/*'], data_collection: [] }, extension)`),
    open: (url, context = tab) => send('browsingContext.navigate', { context, url, wait: 'complete' }),
    resize: (width, height, scale = 1, context = tab) =>
      send('browsingContext.setViewport', { context, viewport: { width, height }, devicePixelRatio: scale }),
    async until(script, context = tab) {
      const giveUp = Date.now() + 5000;
      while (!(await run(script, context))) {
        if (Date.now() > giveUp) throw new Error(`Still not true after 5 s: ${script}`);
        await new Promise((resolve) => setTimeout(resolve, 50));
      }
    },
    async press(key, context = tab) {
      await send('input.performActions', {
        context, actions: [{ type: 'key', id: 'keys', actions: [{ type: 'keyDown', value: key }, { type: 'keyUp', value: key }] }],
      });
    },
    async click(selector, context = tab) {
      const point = await run(`() => { const e = document.querySelector(${JSON.stringify(selector)}); e.scrollIntoView({ block: 'center' });
        const r = e.getBoundingClientRect(); return { x: Math.round(r.x + r.width / 2), y: Math.round(r.y + r.height / 2) }; }`, context);
      await send('input.performActions', {
        context, actions: [{ type: 'pointer', id: 'mouse', actions: [
          { type: 'pointerMove', ...point }, { type: 'pointerDown', button: 0 }, { type: 'pointerUp', button: 0 }] }],
      });
    },
    async screenshot(file, context = tab) {
      const { data } = await send('browsingContext.captureScreenshot', { context });
      fs.writeFileSync(file, Buffer.from(data, 'base64'));
    },
    async stop() {
      socket.close();
      const closed = new Promise((resolve) => firefox.once('exit', resolve));
      firefox.kill();
      await closed;
      fs.rmSync(profile, { recursive: true, force: true });
    },
  };
}

module.exports = { startFirefox };
