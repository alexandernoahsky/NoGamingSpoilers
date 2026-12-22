// SPDX-License-Identifier: MIT
// The toolbar window: pause, show what is hidden on this page, and add or finish a game quickly.

const field = byId('game-name');

function showSuggestions() {
  const found = field.value.trim() ? searchCatalogue(field.value).slice(0, 4) : [];
  byId('suggestions').replaceChildren(...found.map((game) => {
    const item = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = game.name;
    button.addEventListener('click', () => add(game.name));
    item.append(button);
    return item;
  }));
}

async function add(name) {
  const problem = await addGame(name);
  byId('add-note').textContent = problem ? text(problem) : isOneWord(name.trim()) ? text('oneWordNote') : '';
  if (problem) return;
  field.value = '';
  showSuggestions();
  field.focus();
}

async function showPlaying() {
  const playing = (await loadGames()).filter((game) => !game.finished);
  byId('empty').hidden = playing.length > 0;
  byId('playing').replaceChildren(...playing.map((game) => {
    const row = document.createElement('li');
    const name = document.createElement('span');
    const finished = document.createElement('button');
    name.textContent = game.name;
    finished.type = 'button';
    finished.textContent = text('finishedIt');
    finished.setAttribute('aria-label', text('finishedGame', game.name));
    finished.addEventListener('click', () => setFinished(game.name, true));
    row.append(name, finished);
    return row;
  }));
}

function showPageCount(covered) {
  byId('page').hidden = covered === 0;
  byId('page-count').textContent = text('hiddenOnPage', covered);
}

async function askPage(request) {
  const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
  try {
    showPageCount((await browser.tabs.sendMessage(tab.id, request)).covered);
  } catch {
    // The extension does not run on this page, so there is nothing to count.
    showPageCount(0);
  }
}

function showProtection(on) {
  byId('protection').checked = on;
  byId('paused').hidden = on;
}

field.addEventListener('input', showSuggestions);

byId('add-game').addEventListener('submit', (event) => {
  event.preventDefault();
  add(field.value);
});

byId('protection').addEventListener('change', (event) => {
  browser.storage.local.set({ paused: !event.target.checked });
  showProtection(event.target.checked);
});

byId('show-all').addEventListener('click', () => askPage('showAll'));

byId('open-library').addEventListener('click', async () => {
  await browser.runtime.openOptionsPage();
  window.close();
});

browser.storage.local.onChanged.addListener(showPlaying);

async function open() {
  document.documentElement.lang = browser.i18n.getUILanguage();
  fillText(document);
  const { paused } = await browser.storage.local.get({ paused: false });
  showProtection(!paused);
  await showPlaying();
  await askPage('count');
}

open();
