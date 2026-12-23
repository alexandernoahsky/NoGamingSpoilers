// SPDX-License-Identifier: MIT
// Titles as people really write them, and everyday sentences that must stay visible.

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '../extension/src/matcher.js'), 'utf8');
const { buildMatcher } = vm.runInNewContext(`${source}; ({ buildMatcher })`);

const playing = (name, ...extraWords) => {
  const findMentions = buildMatcher([{ name, extraWords, finished: false }]);
  return findMentions && ((sentence) => findMentions([sentence]).length > 0);
};

const cases = [
  ['Elden Ring', 'ELDEN RING ending explained', true],
  ['Elden Ring', 'my #EldenRing build', true],
  ['Elden Ring', 'Elden Ring’s DLC sold ten million', true],
  ['Baldurs Gate 3', "Baldur's Gate 3 finale", true],
  ['Elden Ring', 'The golden ring was stolen', false],
  ['Elden Ring', 'elden rings', false],
  ["Baldur's Gate 3", 'Baldur’s Gate III: who dies in act 3', true],
  ["Baldur's Gate 3", 'BG3 romance guide', true],
  ["Baldur's Gate 3", 'Baldurs Gate 2 retrospective', false],
  ['Final Fantasy VII', 'final fantasy 7 rebirth', true],
  ['Final Fantasy VII', 'FF7 ending', true],
  ['Final Fantasy VII', 'Final Fantasy VIII', false],
  ['Grand Theft Auto VI', 'GTA 6 leak', true],
  ['Grand Theft Auto VI', 'gta6 map', true],
  ['Grand Theft Auto VI', 'GTA 5 mods', false],
  ['Resident Evil 4', 'Re: 4 tickets for Friday', false],
  ['The Last of Us Part II', 'TLOU2 finale', true],
  ['Pokémon Violet', 'pokemon violet secrets', true],
  ['ゼルダの伝説', '新作ゼルダの伝説の結末', true],
  ['NieR: Automata', 'nier automata route E', true],
  ['C++ (the game)', 'c the game', true],
];

for (const [name, sentence, hidden] of cases) {
  test(`${name}: "${sentence}" ${hidden ? 'is hidden' : 'stays visible'}`, () => {
    assert.equal(playing(name)(sentence), hidden);
  });
}

test('extra words are hidden too', () => {
  assert.equal(playing('Elden Ring', 'Malenia')('How I beat Malenia'), true);
});

test('finished games are no longer hidden', () => {
  assert.equal(buildMatcher([{ name: 'Elden Ring', extraWords: [], finished: true }]), null);
});

test('a name made only of symbols hides nothing', () => {
  assert.equal(playing('???'), null);
});

test('a mention split over several pieces of text is placed on those pieces', () => {
  const findMentions = buildMatcher([{ name: 'Elden Ring', extraWords: [], finished: false }]);
  assert.equal(JSON.stringify(findMentions(['Bread', '', 'the Elden', 'Ring', 'Tea'])), '[[2,3]]');
});
