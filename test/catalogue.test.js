// SPDX-License-Identifier: MIT
// Checks the built-in list of games and the way the picker searches it.

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const read = (file) => fs.readFileSync(path.join(__dirname, '../extension', file), 'utf8');
const { CATALOGUE, GENRES, searchCatalogue, findInCatalogue, normalise, buildMatcher } = vm.runInNewContext(
  `${read('src/matcher.js')}${read('shared/more-games.js')}${read('shared/catalogue.js')}; ({ CATALOGUE, GENRES, searchCatalogue, findInCatalogue, normalise, buildMatcher })`);

test('there are thousands of games, each on a known shelf', () => {
  assert.ok(CATALOGUE.length > 8000);
  const shelves = new Set([...GENRES, 'other']);
  assert.deepEqual([...CATALOGUE].filter((game) => !shelves.has(game.genre) || !game.name), []);
});

test('no game is listed twice', () => {
  const names = [...CATALOGUE].map((game) => normalise(game.name));
  assert.deepEqual(names.filter((name, index) => names.indexOf(name) !== index), []);
});

for (const [typed, first] of [
  ['bg3', "Baldur's Gate 3"],
  ['totk', 'The Legend of Zelda: Tears of the Kingdom'],
  ['elden', 'Elden Ring'],
  ['gta 6', 'Grand Theft Auto VI'],
  ['pokemon', 'Pokémon Scarlet and Violet'],
  ['silksong', 'Hollow Knight: Silksong'],
  ['minecraft', 'Minecraft'],
  ['yakuza 0', 'Yakuza 0'],
  ['portal', 'Portal'],
]) {
  test(`searching "${typed}" finds ${first} first`, () => {
    assert.equal(searchCatalogue(typed)[0].name, first);
  });
}

test('every game on the shelf hides its own title', () => {
  const missed = [...CATALOGUE].filter(({ name }) =>
    buildMatcher([{ name, extraWords: [], finished: false }])([`Watch ${name}, it is great`]).length === 0);
  assert.deepEqual(missed.map((game) => game.name), []);
});

for (const [typed, name] of [['totk', 'The Legend of Zelda: Tears of the Kingdom'], ['BG3', "Baldur's Gate 3"], ['portal', 'Portal']]) {
  test(`typing "${typed}" means ${name}`, () => {
    assert.equal(findInCatalogue(typed).name, name);
  });
}
