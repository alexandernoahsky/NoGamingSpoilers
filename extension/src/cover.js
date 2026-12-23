// SPDX-License-Identifier: MIT
// Finds posts, results and comments that mention a game on the player's list and covers them.
// Nothing read here leaves the page: the only message sent out is how many posts are covered.

const COVER = 'data-spoiler-cover';
const COVERED = `[${COVER}]`;
const WAITING = 'data-spoiler-wait';
const LONGEST_CARD = 800;
const PROSE = 'p, blockquote, h1, h2, h3, h4, h5, h6, dd, td, figcaption';
const LIST_ITEM = 'article, li, [role="article"], [role="listitem"]';
// Forms with links in them are result lists (Steam wraps its whole search page in one), not places to type.
const TYPING = 'head, label, select, [role="search"], [contenteditable="true"], form:not(:has(a[href]))';
const UNREAD_TAGS = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEXTAREA', 'TEMPLATE']);
const READ_ATTRIBUTES = ['title', 'aria-label', 'alt', 'post-title'];

const rules = rulesFor(location.hostname);
const revealedPosts = new Set();
const ownAttributes = new WeakMap();
const lengthWhenCovered = new WeakMap();
const coveredReplies = new WeakSet();

// The saved list can take over half a second to arrive on a busy computer, long enough to read a headline.
if (document.readyState === 'loading') document.documentElement.setAttribute(WAITING, '');

let findMentions = null;
let topicIsGame = false;
let showingAll = false;
let address = location.href;
let countTimer = 0;
let repliesDue = false;

// Every piece of text under an element, with the element it belongs to.
function readParts(root) {
  const parts = [];
  const owners = [];
  if (root.closest('script, style, noscript, textarea, template')) return { parts, owners };
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, (node) =>
    UNREAD_TAGS.has(node.nodeName) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT);
  for (let node = root; node; node = walker.nextNode()) {
    if (node.nodeType === Node.TEXT_NODE) {
      parts.push(node.data);
      owners.push(node.parentElement);
      continue;
    }
    for (const name of READ_ATTRIBUTES) {
      // While a card is covered its aria-label is ours, not the site's.
      const value = name === 'aria-label' && node.hasAttribute(COVER)
        ? ownAttributes.get(node)?.[name]
        : node.getAttribute(name);
      if (!value) continue;
      parts.push(value);
      owners.push(node);
    }
  }
  return { parts, owners };
}

const mentionsGame = (element) => findMentions(readParts(element).parts).length > 0;

function textLengthUpTo(element, limit) {
  const texts = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  let length = 0;
  while (length <= limit && texts.nextNode()) length += texts.currentNode.data.length;
  return length;
}

// Sites add tracking to a link when it is hovered or drawn again; it is still the same post.
function linkKey(link) {
  const url = URL.parse(link.href);
  if (!url) return '';
  for (const extra of ['pp', 't', 'si', 'ref']) url.searchParams.delete(extra);
  return url.origin + url.pathname + url.search;
}

// Links inside drawings have an object for an address, so only page links count.
const isPageLink = (element) => element instanceof HTMLAnchorElement && element.href !== '';

const linksIn = (card) => [card, ...card.querySelectorAll('a[href]')].filter(isPageLink);

// A post usually links to its author and tags as well; its own address is the longest.
function postKey(card) {
  const keys = linksIn(card).map(linkKey).filter(Boolean);
  if (keys.length) return keys.reduce((longest, key) => (key.length > longest.length ? key : longest));
  return card.textContent.trim().slice(0, 200);
}

function isRevealed(card) {
  if (revealedPosts.size === 0) return false;
  return revealedPosts.has(postKey(card)) || linksIn(card).some((link) => revealedPosts.has(linkKey(link)));
}

function leadsToOnePlace(element) {
  let target = isPageLink(element) ? element.href.split('#')[0] : null;
  for (const link of element.getElementsByTagName('a')) {
    if (!isPageLink(link)) continue;
    const next = link.href.split('#')[0];
    if (target !== null && next !== target) return false;
    target = next;
  }
  return true;
}

function canCover(element) {
  return !element.matches('html, body, main, [role="main"], nav, header, form, ul, ol, table, tbody')
    && textLengthUpTo(element, LONGEST_CARD) <= LONGEST_CARD
    && !element.querySelector('h1, main, input[type="search"]');
}

// A thumbnail, headline and blurb that all lead to the same address belong to one card.
function growAroundLink(link) {
  let card = link;
  while (card.parentElement && leadsToOnePlace(card.parentElement) && canCover(card.parentElement)) {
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
  const block = growUntilBlock(prose ?? around);
  // Browsers draw no cover on a picture itself, so it would only swallow the click.
  return block.matches('img, video, iframe, input, svg, svg *') ? block.closest(':not(img, video, iframe, input, svg, svg *)') : block;
}

function mentionedIn(root) {
  const { parts, owners } = readParts(root);
  const elements = new Set();
  for (const [first, last] of findMentions(parts)) {
    let element = owners[first];
    while (!element.contains(owners[last])) element = element.parentElement;
    // Two neighbouring posts can end and begin with halves of a name; that is not a mention.
    if (first !== last && !element.closest(PROSE) && !canCover(element)) continue;
    elements.add(element);
  }
  return elements;
}

// Finds all the cards before touching any: changing the page between readings makes Firefox restyle it each time.
function coverAll(cards) {
  const wanted = [...cards].filter((card) => !card.closest(COVERED) && !isRevealed(card));
  const placed = wanted.map((card) => (getComputedStyle(card).position === 'static' ? 'flow' : 'placed'));
  wanted.forEach((card, index) => {
    if (card.parentElement.closest(COVERED)) return;
    ownAttributes.set(card, Object.fromEntries(
      ['role', 'tabindex', 'aria-label'].map((name) => [name, card.getAttribute(name)])));
    lengthWhenCovered.set(card, textLengthUpTo(card, LONGEST_CARD));
    card.setAttribute(COVER, placed[index]);
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    // Sites can read this label, so it must not say which game is on the list.
    card.setAttribute('aria-label', browser.i18n.getMessage('hiddenPostLabel'));
  });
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

// A page can fill an almost empty container that was covered for its first line of text.
function hasOutgrownCover(card) {
  return !(rules.card && card.matches(rules.card))
    && lengthWhenCovered.get(card) <= LONGEST_CARD
    && textLengthUpTo(card, LONGEST_CARD) > LONGEST_CARD;
}

function scan(root) {
  const covered = root.closest(COVERED);
  if (covered) {
    if (coveredReplies.has(covered)) return;
    if (mentionsGame(covered) && !hasOutgrownCover(covered)) return;
    uncover(covered);
    root = covered;
  }
  const cards = new Set();
  for (const mention of mentionedIn(root)) {
    if (mention.closest(TYPING) || (rules.leaveAlone && mention.closest(rules.leaveAlone))) continue;
    const card = findCard(mention);
    if (card && !card.matches('h1, body, html')) cards.add(card);
  }
  if (cards.size) coverAll(cards);
}

function checkTopic() {
  // "Results for Elden Ring" is a list of other people's posts, not a page about the game.
  const isSearch = /[?&](q|s|k|term|query|search\w*)=/i.test(location.search);
  const topics = rules.topic && !isSearch ? [...document.querySelectorAll(rules.topic)] : [];
  const wasGame = topicIsGame;
  topicIsGame = topics.some(mentionsGame);
  if (topicIsGame && !wasGame) {
    // The heading can arrive after the text it belongs to, which was covered in the meantime.
    uncoverAll();
    scan(document.documentElement);
  }
  if (!wasGame || topicIsGame) return;
  for (const card of document.querySelectorAll(COVERED)) {
    if (coveredReplies.has(card) && !mentionsGame(card)) uncover(card);
  }
}

// Comments rarely name the game they spoil, so on a page about the game they are all covered.
function scanReplies() {
  checkTopic();
  if (!topicIsGame || !rules.replies) return;
  const replies = [...document.querySelectorAll(rules.replies)]
    .filter((reply) => !reply.closest(COVERED) && reply.textContent.trim());
  coverAll(replies);
  for (const reply of replies) if (reply.hasAttribute(COVER)) coveredReplies.add(reply);
}

function scanPage() {
  scanReplies();
  scan(document.documentElement);
  reportCount();
}

function reportCount() {
  if (countTimer) return;
  countTimer = setTimeout(() => {
    countTimer = 0;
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
  if (!findMentions || showingAll) return;
  const changed = changedElements(mutations);
  if (rules.topic && [...changed].some((element) => element.closest(rules.topic) || element.querySelector(rules.topic))) checkTopic();
  for (const element of changed) {
    if (element.isConnected && !isInsideAnother(element, changed)) scan(element);
  }
  // Once per drawn frame is enough for the comments, and it still happens before they are drawn.
  if (!repliesDue) {
    repliesDue = true;
    requestAnimationFrame(() => {
      repliesDue = false;
      if (!findMentions || showingAll) return;
      scanReplies();
      reportCount();
    });
  }
  // Covering a post changes its attributes; reacting to that would go round forever.
  pageChanges.takeRecords();
});

function reveal(card) {
  revealedPosts.add(postKey(card));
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
  findMentions = paused ? null : buildMatcher(games);
  topicIsGame = false;
  if (findMentions && !showingAll) scanPage();
  else reportCount();
}

for (const type of ['click', 'auxclick', 'mousedown', 'mouseup', 'pointerdown', 'pointerup', 'mouseover', 'pointerover', 'mouseenter',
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
