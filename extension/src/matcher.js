// SPDX-License-Identifier: MIT
// Decides whether a piece of text mentions one of the player's games.
// Copes with accents, punctuation, hashtags, "VII" against "7" and short forms such as BG3.

const ROMAN = ['', '', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix', 'x', 'xi', 'xii', 'xiii', 'xiv', 'xv', 'xvi'];

const APOSTROPHES = /['’‘`]/g;

function normalise(text) {
  // Most text needs none of the Unicode work, which is the slowest part of reading a page.
  if (/^[\x00-\x7f]*$/.test(text)) return text.toLowerCase().replace(/['`]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  return text
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .normalize('NFC')
    .toLowerCase()
    .replace(APOSTROPHES, '')
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ')
    .trim();
}

function numeralValue(token) {
  const roman = ROMAN.indexOf(token, 2);
  if (roman > 0) return roman;
  return /^\d{1,2}$/.test(token) ? Number(token) : 0;
}

function numeralPattern(value) {
  // Sports games write their years as 08.
  const digits = value < 10 ? `0?${value}` : String(value);
  return ROMAN[value] ? `(?:${digits}|${ROMAN[value]})` : digits;
}

// Japanese and Chinese are written without spaces, so a title there has no word edge to look for.
function withWordEdges(pattern, phrase) {
  const unspaced = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u;
  const before = unspaced.test(phrase[0]) ? '' : '(?<![\\p{L}\\p{N}])';
  const after = unspaced.test(phrase.at(-1)) ? '' : '(?![\\p{L}\\p{N}])';
  return before + pattern + after;
}

function phrasePattern(phrase) {
  const tokens = phrase.split(' ').map((token, index) => {
    const value = index > 0 ? numeralValue(token) : 0;
    return value > 1 ? numeralPattern(value) : token;
  });
  return withWordEdges(tokens.join(' ?'), phrase);
}

// Only numbered games get a short form: "BG3" is distinctive, "ER" would hide half the internet.
function shortFormPattern(phrase) {
  const tokens = phrase.split(' ').filter((token) => token !== 'part');
  const value = numeralValue(tokens.at(-1));
  const initials = tokens.slice(0, -1).map((token) => token[0]).join('');
  if (value < 2 || initials.length < 2) return null;
  // "RE 4" with a space is also how people write "re: 4 tickets".
  const gap = initials.length > 2 ? ' ?' : '';
  return withWordEdges(initials + gap + numeralPattern(value), 'a');
}

// Joins the parts into one line and remembers where each began, so a page is searched once however deep it is.
function joinParts(parts) {
  const starts = [];
  let line = '';
  for (const part of parts) {
    starts.push(line.length);
    const plain = normalise(part);
    if (plain) line += `${plain} `;
  }
  return { line, starts };
}

function partAt(starts, position) {
  let low = 0;
  let high = starts.length - 1;
  while (low < high) {
    const middle = Math.ceil((low + high) / 2);
    if (starts[middle] <= position) low = middle;
    else high = middle - 1;
  }
  return low;
}

// The returned function lists each mention as the first and last part it touches.
function buildMatcher(games) {
  const patterns = new Set();
  for (const game of games) {
    if (game.finished) continue;
    const name = normalise(game.name);
    for (const phrase of [name, ...game.extraWords.map(normalise)]) {
      if (phrase.length > 1) patterns.add(phrasePattern(phrase));
    }
    const shortForm = name.length > 1 && shortFormPattern(name);
    if (shortForm) patterns.add(shortForm);
  }
  if (patterns.size === 0) return null;
  const mention = new RegExp([...patterns].join('|'), 'gu');

  return (parts) => {
    const readings = [parts];
    // Read both ways: "Baldurs Gate" should find "Baldur's Gate", and "Elden Ring's DLC" is still Elden Ring.
    if (parts.some((part) => /['’‘`]/.test(part))) readings.push(parts.map((part) => part.replace(APOSTROPHES, ' ')));
    return readings.flatMap((reading) => {
      const { line, starts } = joinParts(reading);
      return Array.from(line.matchAll(mention), ({ index, 0: found }) =>
        [partAt(starts, index), partAt(starts, index + found.length - 1)]);
    });
  };
}
