// SPDX-License-Identifier: MIT
// Shows the number of covered posts on the toolbar button, and runs NoGamingSpoilers
// on every website for as long as the player allows it.

const EVERY_SITE = { origins: ['*://*/*'] };
const EVERY_SITE_SCRIPT = 'every-site';

// Firefox reads the manifest's paths back as full moz-extension addresses, then refuses them here.
const relativePath = (address) => new URL(address).pathname;

async function matchEverySitePermission() {
  const allowed = await browser.permissions.contains(EVERY_SITE);
  const registered = await browser.scripting.getRegisteredContentScripts({ ids: [EVERY_SITE_SCRIPT] });
  if (registered.length) await browser.scripting.unregisterContentScripts({ ids: [EVERY_SITE_SCRIPT] });
  if (!allowed) return;
  const [builtIn] = browser.runtime.getManifest().content_scripts;
  await browser.scripting.registerContentScripts([{
    id: EVERY_SITE_SCRIPT,
    matches: EVERY_SITE.origins,
    excludeMatches: builtIn.matches,
    js: builtIn.js.map(relativePath),
    css: builtIn.css.map(relativePath),
    runAt: builtIn.run_at,
  }]);
}

// One at a time: flicking the switch on and off quickly must end in the state it was left in.
let lastChange = Promise.resolve();
function followPermission() {
  lastChange = lastChange.then(matchEverySitePermission, matchEverySitePermission);
}

browser.permissions.onAdded.addListener(followPermission);
browser.permissions.onRemoved.addListener(followPermission);
browser.runtime.onInstalled.addListener(({ reason }) => {
  followPermission();
  if (reason === 'install') browser.runtime.openOptionsPage();
});

browser.runtime.onMessage.addListener(({ covered }, sender) => {
  if (!sender.tab) return;
  browser.action.setBadgeBackgroundColor({ color: '#5b45b0' });
  browser.action.setBadgeText({ tabId: sender.tab.id, text: covered ? String(covered) : '' });
});
