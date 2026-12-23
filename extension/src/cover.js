// SPDX-License-Identifier: MIT
// Finds posts, results and comments that mention a game on the player's list and covers them.
// Nothing read here leaves the page: the only message sent out is how many posts are covered.

const COVER = 'data-spoiler-cover';
const COVERED = `[${COVER}]`;
const WAITING = 'data-spoiler-wait';
const LONGEST_CARD = 800;
const TALLEST_CARD = 1200;
const PROSE = 'p, blockquote, h1, h2, h3, h4, h5, h6, dd, td, figcaption';
const LIST_ITEM = 'article, li, [role="article"], [role="listitem"]';
// Forms with links in them are result lists (Steam wraps its whole search page in one), not places to type.
const TYPING = 'head, label, select, [role="search"], [contenteditable="true"], form:not(:has(a[href]))';
const UNREAD_TAGS = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEXTAREA', 'TEMPLATE']);
const READ_ATTRIBUTES = ['title', 'aria-label', 'alt', 'post-title'];

const rules = rulesFor(location.hostname);
// The key remembered for a revealed card changes when a site reuses the element for another post.
const revealed = new WeakMap();
const ownAttributes = new WeakMap();
const coveredReplies = new WeakSet();

// The saved list can take over half a second to arrive on a busy computer, long enough to read a headline.
if (document.readyState === 'loading') document.documentElement.setAttribute(WAITING, '');

let mentionsGame = null;
let topicIsGame = false;
let showingAll = false;
let address = location.href;
let countTimer = 0;

function readText(root) {
  if (root.closest('script, style, noscript, textarea, template')) return '';
  const parts = [];
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, (node) =>
    UNREAD_TAGS.has(node.nodeName) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT);
  for (let node = root; node; node = walker.nextNode()) {
    if (node.nodeType === Node.TEXT_NODE) {
      parts.push(node.data);
      continue;
    }
    // While a card is covered its aria-label is ours, not the site's.
    if (node.hasAttribute(COVER)) {
      const label = ownAttributes.get(node)?.['aria-label'];
      if (label) parts.push(label);
    }
    for (const name of READ_ATTRIBUTES) {
      if (name === 'aria-label' && node.hasAttribute(COVER)) continue;
      const value = node.getAttribute(name);
      if (value) parts.push(value);
    }
  }
  return parts.join(' ');
}

function cardKey(card) {
  const link = card.matches('a[href]') ? card : card.querySelector('a[href]');
  return card.id + (link ? link.href : readText(card).slice(0, 200));
}

function linkTargets(element) {
  const targets = new Set();
  for (const link of element.querySelectorAll('a[href]')) targets.add(link.href.split('#')[0]);
  if (element.matches('a[href]')) targets.add(element.href.split('#')[0]);
  return targets.size;
}

function canCover(element) {
  return element !== document.body
    && element !== document.documentElement
    && !element.matches('main, [role="main"], nav, header, form, ul, ol, table, tbody')
    && !element.querySelector('h1, main, input[type="search"]')
    && element.textContent.length <= LONGEST_CARD
    && element.getBoundingClientRect().height <= TALLEST_CARD;
}

// A page can fill an almost empty container that was covered for its first line of text.
function hasOutgrownCover(card) {
  return !(rules.card && card.matches(rules.card)) && !canCover(card);
}

// A thumbnail, headline and blurb that all lead to the same address belong to one card.
function growAroundLink(link) {
  let card = link;
  while (card.parentElement && canCover(card.parentElement) && linkTargets(card.parentElement) === 1) {
    card = card.parentElement;
  }
  return card;
}

function growUntilBlock(element) {
  let block = element;
  while (/^(inline|contents)$/.test(getComputedStyle(block).display) && canCover(block.parentElement)) {
    block = block.parentElement;
  }
  return block;
}

function findCard(mention) {
  const known = rules.card && mention.closest(rules.card);
  if (known) return known;

  const link = mention.closest('a[href]') ?? mention.querySelector('a[href]');
  const around = link ? growAroundLink(link) : mention;
  const prose = around.closest(PROSE);
  const item = around.closest(LIST_ITEM);
  if (item && item.contains(prose ?? around) && canCover(item)) return item;
  // The player opened this page on purpose, so its own text stays readable.
  if (topicIsGame && (prose || !link)) return null;
  return growUntilBlock(prose ?? around);
}

function deepestMentions(element) {
  const inside = [...element.children].filter((child) => mentionsGame(readText(child)));
  return inside.length ? inside.flatMap(deepestMentions) : [element];
}

function cover(card) {
  if (card.closest(COVERED) || revealed.get(card) === cardKey(card)) return;
  ownAttributes.set(card, Object.fromEntries(
    ['role', 'tabindex', 'aria-label'].map((name) => [name, card.getAttribute(name)])));
  const inFlow = getComputedStyle(card).position === 'static';
  card.setAttribute(COVER, inFlow ? 'flow' : 'placed');
  card.setAttribute('role', 'button');
  card.setAttribute('tabindex', '0');
  // Sites can read this label, so it must not say which game is on the list.
  card.setAttribute('aria-label', browser.i18n.getMessage('hiddenPostLabel'));
}

function uncover(card) {
  card.removeAttribute(COVER);
  for (const [name, value] of Object.entries(ownAttributes.get(card) ?? {})) {
    if (value === null) card.removeAttribute(name);
    else card.setAttribute(name, value);
  }
  coveredReplies.delete(card);
}

function uncoverAll() {
  for (const card of document.querySelectorAll(COVERED)) uncover(card);
}

function scan(root) {
  const covered = root.closest(COVERED);
  if (covered) {
    if (coveredReplies.has(covered)) return;
    if (mentionsGame(readText(covered)) && !hasOutgrownCover(covered)) return;
    uncover(covered);
    root = covered;
  }
  if (!mentionsGame(readText(root))) return;
  for (const mention of deepestMentions(root)) {
    if (mention.closest(TYPING)) continue;
    if (rules.leaveAlone && mention.closest(rules.leaveAlone)) continue;
    const card = findCard(mention);
    if (card && !card.matches('h1, body, html')) cover(card);
  }
}

// Comments rarely name the game they spoil, so on a page about the game they are all covered.
function scanReplies() {
  // "Results for Elden Ring" is a list of other people's posts, not a page about the game.
  const isSearch = /[?&](q|s|k|term|query|search\w*)=/i.test(location.search);
  const topics = rules.topic && !isSearch ? [...document.querySelectorAll(rules.topic)] : [];
  const wasGame = topicIsGame;
  topicIsGame = topics.some((topic) => mentionsGame(readText(topic)));
  if (wasGame && !topicIsGame) {
    for (const card of document.querySelectorAll(COVERED)) {
      if (coveredReplies.has(card) && !mentionsGame(readText(card))) uncover(card);
    }
  }
  if (!topicIsGame || !rules.replies) return;
  for (const reply of document.querySelectorAll(rules.replies)) {
    if (reply.closest(COVERED) || !reply.textContent.trim()) continue;
    cover(reply);
    if (reply.hasAttribute(COVER)) coveredReplies.add(reply);
  }
}

function scanPage() {
  scanReplies();
  scan(document.documentElement);
  reportCount();
}

function reportCount() {
  clearTimeout(countTimer);
  countTimer = setTimeout(() => {
    // The background page may be restarting; the next change on the page sends a fresh count.
    browser.runtime.sendMessage({ covered: countCovered() }).catch(() => {});
  }, 250);
}

function countCovered() {
  return document.querySelectorAll(COVERED).length;
}

function changedElements(mutations) {
  const changed = new Set();
  for (const mutation of mutations) {
    if (mutation.type !== 'childList') {
      changed.add(mutation.target.nodeType === Node.TEXT_NODE ? mutation.target.parentElement : mutation.target);
      continue;
    }
    for (const node of mutation.addedNodes) {
      changed.add(node.nodeType === Node.ELEMENT_NODE ? node : node.parentElement);
    }
    if (mutation.removedNodes.length) {
      const covered = mutation.target.nodeType === Node.ELEMENT_NODE && mutation.target.closest(COVERED);
      if (covered) changed.add(covered);
    }
  }
  changed.delete(null);
  return changed;
}

// Sites often add a post and then its parts; reading the post once is enough.
function isInsideAnother(element, changed) {
  for (let parent = element.parentElement; parent; parent = parent.parentElement) {
    if (changed.has(parent)) return true;
  }
  return false;
}

const pageChanges = new MutationObserver((mutations) => {
  if (location.href !== address) {
    address = location.href;
    showingAll = false;
  }
  if (!mentionsGame || showingAll) return;
  scanReplies();
  const changed = changedElements(mutations);
  for (const element of changed) {
    if (element.isConnected && !isInsideAnother(element, changed)) scan(element);
  }
  reportCount();
});

function reveal(card) {
  revealed.set(card, cardKey(card));
  uncover(card);
  reportCount();
}

// Runs before the site's own listeners, so a covered post cannot be opened or start a hover preview.
function guardCoveredCard(event) {
  const card = event.target instanceof Element && event.target.closest(COVERED);
  if (!card) return;
  const opensCard = event.type === 'click' || (event.type === 'keydown' && ['Enter', ' '].includes(event.key));
  if (event.type === 'keydown' && !opensCard) return;
  event.preventDefault();
  event.stopImmediatePropagation();
  if (opensCard) reveal(card);
}

function useSettings({ games = [], paused = false }) {
  uncoverAll();
  mentionsGame = paused ? null : buildMatcher(games);
  topicIsGame = false;
  if (mentionsGame && !showingAll) scanPage();
  else reportCount();
}

for (const type of ['click', 'auxclick', 'mousedown', 'pointerdown', 'mouseover', 'pointerover', 'mouseenter',
  'pointerenter', 'keydown']) {
  window.addEventListener(type, guardCoveredCard, { capture: true });
}

browser.runtime.onMessage.addListener((request) => {
  if (request === 'showAll') {
    showingAll = true;
    uncoverAll();
    reportCount();
  }
  return Promise.resolve({ covered: countCovered() });
});

browser.storage.local.onChanged.addListener(() => {
  browser.storage.local.get(['games', 'paused']).then(useSettings);
});

browser.storage.local.get(['games', 'paused']).then((settings) => {
  useSettings(settings);
  pageChanges.observe(document.documentElement, {
    subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: READ_ATTRIBUTES,
  });
}).finally(() => document.documentElement.removeAttribute(WAITING));
