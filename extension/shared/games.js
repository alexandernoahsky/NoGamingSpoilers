// SPDX-License-Identifier: MIT
// The player's list, kept in this browser only. Used by both the toolbar window and the library page.

const MOST_GAMES = 100;
const MOST_EXTRA_WORDS = 20;

const byId = (id) => document.getElementById(id);
const text = (key, ...values) => browser.i18n.getMessage(key, values.map(String));

function fillText(root) {
  for (const element of root.querySelectorAll('[data-text]')) element.textContent = text(element.dataset.text);
  for (const element of root.querySelectorAll('[data-label]')) element.setAttribute('aria-label', text(element.dataset.label));
  for (const element of root.querySelectorAll('[data-example]')) element.placeholder = text(element.dataset.example);
}

async function loadGames() {
  const { games } = await browser.storage.local.get({ games: [] });
  return games;
}

const sameGame = (name) => (game) => normalise(game.name) === normalise(name);

// Two quick clicks, or the toolbar window beside the library, would otherwise overwrite each other's change.
function changeGames(change) {
  return navigator.locks.request('games', async () => {
    const games = change(await loadGames());
    if (games) await browser.storage.local.set({ games });
  });
}

function tidyWords(typed) {
  return typed.split(/[,、，]/).map((word) => word.trim()).filter(Boolean).slice(0, MOST_EXTRA_WORDS);
}

// Resolves to the message key for a problem, or an empty string once the game is on the list.
async function addGame(typed) {
  const written = typed.trim().replace(/\s+/g, ' ');
  if (normalise(written).length < 2) return 'nameTooShort';
  const listed = findInCatalogue(written);
  const name = listed?.name ?? written;
  const game = { name, extraWords: listed?.shortNames ?? [], finished: false };
  let problem = '';
  await changeGames((games) => {
    const known = games.find(sameGame(name));
    if (known?.finished) return games.map((other) => (other === known ? { ...known, finished: false } : other));
    if (known) problem = 'alreadyListed';
    else if (games.length >= MOST_GAMES) problem = 'listFull';
    return problem ? null : [game, ...games];
  });
  return problem;
}

function removeGame(name) {
  return changeGames((games) => games.filter((game) => !sameGame(name)(game)));
}

function setFinished(name, finished) {
  return changeGames((games) => games.map((game) => (sameGame(name)(game) ? { ...game, finished } : game)));
}

function setExtraWords(name, typed) {
  const extraWords = tidyWords(typed);
  return changeGames((games) => games.map((game) => (sameGame(name)(game) ? { ...game, extraWords } : game)));
}

function isOneWord(name) {
  return /^[\p{Script=Latin}\p{N}]+$/u.test(name);
}
