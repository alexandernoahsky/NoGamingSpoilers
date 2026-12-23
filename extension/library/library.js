// SPDX-License-Identifier: MIT
// The library page: pick games from a shelf of cases, and look after the list beside it.

const EVERY_SITE = { origins: ['*://*/*'] };
const CASES_AT_ONCE = 120;

// One drawing per genre, on a 24 by 24 grid.
const GENRE_ART = {
  rpg: 'M20 3L9 14M20 3h-4L6 13l5 5L21 8V4zM5 12l7 7M8.5 15.5L4 20M3 19l2 2',
  action: 'M13 2L5 13h6l-1 9 9-12h-6z',
  adventure: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M15.5 8.5l-2 5-5 2 2-5z',
  shooter: 'M12 5a7 7 0 1 0 0 14a7 7 0 1 0 0-14M12 2v6M12 16v6M2 12h6M16 12h6',
  horror: 'M5 21V11a7 7 0 0 1 14 0v10l-3-2-2 2-2-2-2 2-2-2zM9.5 11v1M14.5 11v1',
  platformer: 'M3 20h6v-5h6v-5h6M6 11V4M3 7l3-3 3 3',
  puzzle: 'M4 8h5a2.5 2.5 0 1 1 5 0h5v5a2.5 2.5 0 1 0 0 5v3H4z',
  fighting: 'M6 11V7a2 2 0 0 1 4 0V6a2 2 0 0 1 4 0v1a2 2 0 0 1 4 0v7a6 6 0 0 1-6 6H9a4 4 0 0 1-3-4zM10 7v4M14 7v4M6 13h6',
  simulation: 'M4 21V10l5-4 5 4v11M14 21V4h6v17M3 21h18M8 13h2M8 17h2M17 8v1M17 12v1M17 16v1',
  sport: 'M5 21V3M5 4h14v10H5M9.67 4v10M14.33 4v10M5 9h14',
  strategy: 'M7 21h10M8 18h8l-1-7H9zM7 4v5l2 2h6l2-2V4h-3v2h-1V4h-2v2h-1V4z',
};

const search = byId('search');
let genre = '';
let games = [];
let notYetShown = [];

function say(message) {
  byId('note').textContent = message;
}

async function pick(name) {
  const problem = await addGame(name);
  if (problem) say(text(problem));
  else say(isOneWord(name.trim()) ? text('oneWordNote') : text('nowHiding', name.trim()));
}

function gameCase(game) {
  const item = byId('case').content.firstElementChild.cloneNode(true);
  fillText(item);
  const button = item.querySelector('.case');
  button.dataset.genre = game.genre;
  button.dataset.name = game.name;
  button.querySelector('.art path').setAttribute('d', GENRE_ART[game.genre] ?? GENRE_ART.action);
  const title = button.querySelector('.title');
  title.textContent = game.name;
  title.classList.toggle('long', game.name.length > 24);
  button.addEventListener('click', async () => {
    if (button.getAttribute('aria-pressed') === 'false') return pick(game.name);
    await removeGame(game.name);
    say(text('noLongerHiding', game.name));
  });
  return item;
}

function markPicked() {
  const picked = new Set(games.filter((game) => !game.finished).map((game) => normalise(game.name)));
  for (const button of byId('cases').querySelectorAll('.case')) {
    button.setAttribute('aria-pressed', picked.has(normalise(button.dataset.name)));
  }
}

function showCases() {
  const typed = search.value.trim().replace(/\s+/g, ' ');
  const inGenre = searchCatalogue(typed, genre);
  const found = inGenre.length ? inGenre : searchCatalogue(typed);
  const isListed = Boolean(findInCatalogue(typed));
  // Whatever was typed is always offered, so a game missing from the catalogue is one click away.
  const own = normalise(typed).length > 1 && !isListed ? [{ name: typed, genre: 'own' }] : [];
  // Thousands of partial matches would bury the typed name, so it goes first unless a title starts with it.
  const startsWithTyped = found.length > 0 && squash(found[0].name).startsWith(squash(typed));
  notYetShown = startsWithTyped ? [...found, ...own] : [...own, ...found];
  byId('cases').replaceChildren();
  showMoreCases();
  if (typed && !found.length) say(text('notInLibrary'));
  else say('');
}

function showMoreCases() {
  byId('cases').append(...notYetShown.splice(0, CASES_AT_ONCE).map(gameCase));
  markPicked();
  // Asked again from the start, or it stays silent when the end of the shelf is still in view.
  shelfEnd.disconnect();
  if (notYetShown.length) shelfEnd.observe(byId('shelf-end'));
}

const shelfEnd = new IntersectionObserver(([end]) => {
  if (end.isIntersecting) showMoreCases();
}, { rootMargin: '800px' });

function showGenres() {
  byId('genres').replaceChildren(...['', ...GENRES].map((name) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = text(name ? `genre_${name}` : 'genre_all');
    button.setAttribute('aria-pressed', name === genre);
    button.addEventListener('click', () => {
      genre = name;
      for (const other of byId('genres').children) other.setAttribute('aria-pressed', other === button);
      showCases();
    });
    return button;
  }));
}

function listedGame(game) {
  const item = byId('listed').content.firstElementChild.cloneNode(true);
  fillText(item);
  item.querySelector('h3').textContent = game.name;
  const extra = item.querySelector('.extra');
  extra.hidden = game.finished;
  const words = extra.querySelector('input');
  words.value = game.extraWords.join(', ');
  words.addEventListener('change', () => setExtraWords(game.name, words.value));
  const move = item.querySelector('.move');
  move.textContent = text(game.finished ? 'playAgain' : 'finishedIt');
  move.addEventListener('click', () => setFinished(game.name, !game.finished));
  const remove = item.querySelector('.remove');
  remove.setAttribute('aria-label', text('removeGame', game.name));
  remove.addEventListener('click', () => removeGame(game.name));
  return item;
}

const shownOnList = (game) => `${game.name}/${game.finished}`;

async function showList() {
  const before = games.map(shownOnList).join();
  games = await loadGames();
  // Clicking "Finished it" also saves the words being edited; redrawing then would take the button away mid-click.
  if (games.length && games.map(shownOnList).join() === before) return;
  const playing = games.filter((game) => !game.finished);
  const finished = games.filter((game) => game.finished);
  byId('playing').replaceChildren(...playing.map(listedGame));
  byId('finished').replaceChildren(...finished.map(listedGame));
  byId('empty').hidden = playing.length > 0;
  byId('finished-section').hidden = finished.length === 0;
  markPicked();
}

search.addEventListener('input', showCases);

byId('find').addEventListener('submit', (event) => {
  event.preventDefault();
  const first = byId('cases').querySelector('.case');
  if (search.value.trim() && first?.getAttribute('aria-pressed') === 'false') pick(first.dataset.name);
});

byId('every-site').addEventListener('change', async (event) => {
  const box = event.target;
  if (box.checked) box.checked = await browser.permissions.request(EVERY_SITE);
  else await browser.permissions.remove(EVERY_SITE);
});

browser.storage.local.onChanged.addListener(showList);

async function showEverySite() {
  byId('every-site').checked = await browser.permissions.contains(EVERY_SITE);
}

// The permission can also be changed in Firefox's own add-on settings.
browser.permissions.onAdded.addListener(showEverySite);
browser.permissions.onRemoved.addListener(showEverySite);

async function open() {
  document.documentElement.lang = browser.i18n.getUILanguage();
  fillText(document);
  const label = text('searchLabel', CATALOGUE.length.toLocaleString(browser.i18n.getUILanguage()));
  search.placeholder = label;
  search.setAttribute('aria-label', label);
  showGenres();
  showCases();
  await showList();
  await showEverySite();
}

open();
