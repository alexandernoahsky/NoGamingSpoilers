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

// Read again before every write: the toolbar window and the library page can both be open.
async function changeGames(change) {
  await browser.storage.local.set({ games: change(await loadGames()) });
}

function tidyWords(typed) {
  return typed.split(/[,、，]/).map((word) => word.trim()).filter(Boolean).slice(0, MOST_EXTRA_WORDS);
}

// Resolves to the message key for a problem, or an empty string once the game is on the list.
async function addGame(typed) {
  const name = typed.trim().replace(/\s+/g, ' ');
  if (normalise(name).length < 2) return 'nameTooShort';
  const games = await loadGames();
  const known = games.find(sameGame(name));
  if (known && !known.finished) return 'alreadyListed';
  if (!known && games.length >= MOST_GAMES) return 'listFull';
  if (known) {
    await setFinished(name, false);
    return '';
  }
  const listed = CATALOGUE.find(sameGame(name));
  const game = { name: listed?.name ?? name, extraWords: listed?.shortNames ?? [], finished: false };
  await changeGames((current) => [game, ...current]);
  return '';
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
  return /^[\p{Script=Latin}]+$/u.test(name);
}
