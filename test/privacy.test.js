// SPDX-License-Identifier: MIT
// Keeps the privacy promise honest: no code that can reach the network, no synced storage,
// no text put on a page that names a game, and every language complete.

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '../extension');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const scripts = fs.readdirSync(root, { recursive: true }).filter((file) => file.endsWith('.js'));
const manifest = JSON.parse(read('manifest.json'));

for (const file of scripts) {
  test(`${file} cannot reach the network or synced storage`, () => {
    assert.doesNotMatch(read(file),
      /\bfetch\b|XMLHttpRequest|WebSocket|EventSource|sendBeacon|importScripts|storage\.sync|innerHTML|https?:/);
  });
}

test('the manifest asks for nothing beyond storage and scripting', () => {
  assert.deepEqual(manifest.permissions, ['storage', 'scripting']);
  assert.equal(manifest.host_permissions, undefined);
  assert.equal(manifest.web_accessible_resources, undefined);
  assert.match(manifest.content_security_policy.extension_pages, /^default-src 'none'/);
});

test('all six languages have the same messages', () => {
  const english = Object.keys(JSON.parse(read('_locales/en/messages.json')));
  for (const language of ['fr', 'ja', 'ko', 'zh_CN', 'zh_TW']) {
    assert.deepEqual(Object.keys(JSON.parse(read(`_locales/${language}/messages.json`))), english, language);
  }
});

test('every message used by a page exists', () => {
  const messages = JSON.parse(read('_locales/en/messages.json'));
  for (const page of ['popup/popup.html', 'library/library.html']) {
    for (const [, key] of read(page).matchAll(/data-(?:text|label|example)="(\w+)"/g)) assert.ok(messages[key], key);
  }
});
