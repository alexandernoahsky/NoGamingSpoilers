// SPDX-License-Identifier: MIT
// Checks the built-in list of games and the way the picker searches it.

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const read = (file) => fs.readFileSync(path.join(__dirname, '../extension', file), 'utf8');
const { CATALOGUE, searchCatalogue, normalise } = vm.runInNewContext(
  `${read('src/matcher.js')}${read('shared/catalogue.js')}; ({ CATALOGUE, searchCatalogue, normalise })`);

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
]) {
  test(`searching "${typed}" finds ${first} first`, () => {
    assert.equal(searchCatalogue(typed)[0].name, first);
  });
}
