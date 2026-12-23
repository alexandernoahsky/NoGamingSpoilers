// SPDX-License-Identifier: MIT
// Finds posts, results and comments that mention a game on the player's list and covers them.
// Nothing read here leaves the page: the only message sent out is how many posts are covered.

const COVER = 'data-spoiler-cover';
const COVERED = `[${COVER}]`;
const WAITING = 'data-spoiler-wait';
const OWN = 'data-spoiler-own';
const LONGEST_CARD = 800;
const PROSE = 'p, blockquote, h1, h2, h3, h4, h5, h6, dd, td, figcaption';
const LIST_ITEM = 'article, li, [role="article"], [role="listitem"]';
// Forms with links in them are result lists (Steam wraps its whole search page in one), not places to type.
const TYPING = 'head, label, select, [role="search"], [role="textbox"], '
  + '[contenteditable]:not([contenteditable="false"]), form:not(:has(a[href]))';
const UNREAD_TAGS = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEXTAREA', 'TEMPLATE']);
const HIGHLIGHT_TAGS = new Set(['B', 'I', 'EM', 'STRONG', 'MARK']);
const READ_ATTRIBUTES = ['title', 'aria-label', 'alt', 'post-title'];
const LABELLED = READ_ATTRIBUTES.map((name) => `[${name}]`).join();

const rules = rulesFor(location.hostname);
const revealedPosts = [];
const revealedElements = new WeakMap();
const lengthWhenCovered = new WeakMap();
const coveredReplies = new WeakSet();

// The saved list can take over half a second to arrive on a busy computer, long enough to read a headline.
if (document.readyState === 'loading') document.documentElement.setAttribute(WAITING, '');

let findMentions = null;
let topicIsGame = false;
let showingAll = false;
let address = location.pathname + location.search;
let countTimer = 0;
let repliesDue = false;

// What a covered post shows instead: no tooltip, and no address in the corner of the window.
// The label is readable by the site, so it must not say which game is on the list.
const COVER_ATTRIBUTES = {
  role: 'button',
  tabindex: '0',
  'aria-label': browser.i18n.getMessage('hiddenPostLabel'),
  title: null,
  href: null,
};

// Kept on the element itself, so they can still be put back after the extension is updated.
function ownAttributes(card) {
  try {
    return JSON.parse(card.getAttribute(OWN)) ?? {};
  } catch {
    return {};
  }
}

function setOrRemove(element, name, value) {
  if (value === null) element.removeAttribute(name);
  else element.setAttribute(name, value);
}

// Every piece of text under an element, with the element it belongs to.
function readParts(root) {
  const parts = [];
  const owners = [];
  if (root.closest('script, style, noscript, textarea, template')) return { parts, owners };
  const texts = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (texts.nextNode()) {
    const { data, parentElement } = texts.currentNode;
    if (UNREAD_TAGS.has(parentElement.nodeName)) continue;
    parts.push(data);
    owners.push(parentElement);
  }
  for (const element of [root, ...root.querySelectorAll(LABELLED)]) {
    const own = element.hasAttribute(COVER) ? ownAttributes(element) : null;
    for (const name of READ_ATTRIBUTES) {
      const value = own && name in own ? own[name] : element.getAttribute(name);
      if (!value) continue;
      parts.push(value);
      owners.push(element);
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

// Links inside drawings have no address of their own to compare.
function addressOf(link) {
  if (!(link instanceof HTMLAnchorElement)) return null;
  const href = link.hasAttribute(COVER) ? ownAttributes(link).href : link.getAttribute('href');
  return href ? URL.parse(href, document.baseURI) : null;
}

const leadsToThisPage = (url) => url.origin + url.pathname + url.search === location.origin + location.pathname + location.search;

// Sites add tracking to a link when it is hovered or drawn again; it is still the same post.
function linkKey(url) {
  const extras = url.searchParams.has('v') ? ['pp', 't', 'si', 'ref'] : ['ref'];
  for (const extra of extras) url.searchParams.delete(extra);
  return url.origin + url.pathname + url.search;
}

// What makes a post itself: the places it links to and, unless one of those links names the game, its words.
function describePost(card) {
  const isText = card.matches(PROSE) || isReplySection(card);
  const links = new Set();
  let linkNamesGame = false;
  for (const link of isText ? [] : [card, ...card.getElementsByTagName('a')]) {
    const url = addressOf(link);
    if (!url || !url.protocol.startsWith('http') || leadsToThisPage(url)) continue;
    links.add(linkKey(url));
    linkNamesGame ||= mentionsGame(link);
  }
  // Ages and counters change while the post stays the same.
  const words = linkNamesGame ? '' : (card.textContent.trim() || readParts(card).parts.join(' ')).replace(/\d+/g, '').slice(0, 200);
  return { links, words };
}

// Sites add a link or two when a post is pointed at; more than that is a feed filling up with other posts.
const isSamePost = (known, post) => known.words === post.words
  && post.links.size <= known.links.size + 2
  && [...known.links].every((link) => post.links.has(link));

const isReplySection = (element) => Boolean(rules.replies) && element.matches(rules.replies);

function isRevealed(card) {
  if (revealedPosts.length === 0) return false;
  const post = describePost(card);
  if (revealedPosts.some((known) => isSamePost(known, post))) return true;
  for (let outer = card; outer; outer = outer.parentElement) {
    const known = revealedElements.get(outer);
    if (!known) continue;
    // Only what was there when it was revealed; a reply loaded into it later may hold a new spoiler.
    if (known.text.includes(post.words) && [...post.links].every((link) => known.links.has(link))) return true;
    // A revealed comment section stays open when new comments arrive below.
    if (isReplySection(outer) && describePost(outer).words.startsWith(known.words)) return true;
  }
  return false;
}

// Asked about ever larger parts of the page, so it stops at the first second address and avoids parsing any.
function leadsToOnePlace(element) {
  let target = null;
  const isAnother = (link) => {
    const href = link.hasAttribute(COVER) ? addressOf(link)?.href : link.href;
    if (typeof href !== 'string' || href === '') return false;
    const next = href.split('#')[0];
    const differs = target !== null && next !== target;
    target = next;
    return differs;
  };
  if (element.localName === 'a') isAnother(element);
  for (const link of element.getElementsByTagName('a')) if (isAnother(link)) return false;
  return true;
}

// Some lists give every post a main heading; those link to the post, the page's own heading does not.
function isPageHeading(element) {
  if (element.localName !== 'h1') return false;
  const link = addressOf(element.closest('a') ?? element.querySelector('a'));
  return !link || leadsToThisPage(link);
}

function canCover(element) {
  return !element.matches('html, body, main, [role="main"], nav, header, form, ul, ol, table, tbody')
    && textLengthUpTo(element, LONGEST_CARD) <= LONGEST_CARD
    && !element.querySelector('main, input[type="search"]')
    && ![...element.getElementsByTagName('h1')].some(isPageHeading);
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

function isInlineWithin(element, block) {
  for (let step = element; step !== block; step = step.parentElement) {
    if (getComputedStyle(step).display !== 'inline') return false;
  }
  return true;
}

function mentionedIn(root) {
  const { parts, owners } = readParts(root);
  const elements = new Set();
  for (const [first, last] of findMentions(parts)) {
    let element = owners[first];
    while (!element.contains(owners[last])) element = element.parentElement;
    // Two neighbouring posts can end and begin with halves of a name; that is not a mention.
    const isOneSentence = isInlineWithin(owners[first], element) && isInlineWithin(owners[last], element);
    if (!isOneSentence && !(rules.card && element.closest(rules.card)) && !canCover(element)) continue;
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
    // Left in place, a cover inside this one would take the click meant for it.
    for (const inner of card.querySelectorAll(COVERED)) uncover(inner);
    lengthWhenCovered.set(card, textLengthUpTo(card, LONGEST_CARD));
    const own = {};
    for (const [name, value] of Object.entries(COVER_ATTRIBUTES)) {
      own[name] = card.getAttribute(name);
      setOrRemove(card, name, value);
    }
    card.setAttribute(OWN, JSON.stringify(own));
    card.setAttribute(COVER, placed[index]);
  });
}

function uncover(card) {
  const own = ownAttributes(card);
  for (const [name, value] of Object.entries(COVER_ATTRIBUTES)) {
    // A site that reused the element has already set its own.
    if (name in own && card.getAttribute(name) === value) setOrRemove(card, name, own[name]);
  }
  card.removeAttribute(OWN);
  card.removeAttribute(COVER);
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
    if (card && !card.matches('body, html') && !isPageHeading(card)) cards.add(card);
  }
  if (cards.size) coverAll(cards);
}

function checkTopic() {
  // "Results for Elden Ring" is a list of other people's posts, not a page about the game.
  const isSearch = /[?&](q|s|k|term|query|search\w*)=/i.test(location.search);
  const topics = rules.topic && !isSearch ? [...document.querySelectorAll(rules.topic)] : [];
  const wasGame = topicIsGame;
  // YouTube keeps the last video's page in the background, out of sight, after you leave it.
  topicIsGame = topics.some((topic) => (topic.localName !== 'h1' || isPageHeading(topic)) && topic.checkVisibility() && mentionsGame(topic));
  if (topicIsGame && !wasGame) {
    // The heading can arrive after the text it belongs to, which was covered in the meantime.
    uncoverAll();
    scan(document.documentElement);
  }
  if (!wasGame || topicIsGame) return;
  scan(document.documentElement);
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
  // Closed menus and unopened panels hold covered posts too, but nobody can see those.
  return [...document.querySelectorAll(COVERED)].filter((card) => card.checkVisibility()).length;
}

function changedElements(mutations) {
  const changed = new Set();
  for (const mutation of mutations) {
    if (mutation.type !== 'childList') {
      // The label of a covered post is ours; reacting to our own change would go round forever.
      if (mutation.type === 'attributes' && mutation.target.hasAttribute(COVER)) continue;
      changed.add(mutation.target.nodeType === Node.TEXT_NODE ? mutation.target.parentElement : mutation.target);
      continue;
    }
    for (const node of mutation.addedNodes) {
      // "Elden" may already be there when a site adds the highlighted "Ring".
      const isWhole = node.nodeType === Node.ELEMENT_NODE && !HIGHLIGHT_TAGS.has(node.nodeName);
      changed.add(isWhole ? node : node.parentElement);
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
  const wasShowingAll = showingAll;
  if (location.pathname + location.search !== address) {
    address = location.pathname + location.search;
    showingAll = false;
  }
  if (!findMentions || showingAll) return;
  if (wasShowingAll) {
    scanPage();
    return;
  }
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
});

function reveal(card) {
  uncover(card);
  const post = { ...describePost(card), text: card.textContent.replace(/\d+/g, '') };
  revealedPosts.push(post);
  revealedElements.set(card, post);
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
