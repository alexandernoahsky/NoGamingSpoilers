// SPDX-License-Identifier: MIT
// Large pages, long posts and sites that redraw their posts: the cases that once froze a tab
// or covered a post again right after it was clicked.

const test = require('node:test');
const assert = require('node:assert/strict');
const { startSite } = require('./site.js');

const longPost = `Elden Ring ${'and then we walked on through the fog '.repeat(60)}`;
const post = (n) => `<div class="post"><div><a href="/post/${n}"><img alt=""></a></div><div><h3><a href="/post/${n}">${
  n % 5 ? `Sourdough tips, part ${n}` : `Elden Ring’s secret ending ${n}`}</a></h3><p>${'Some words about it. '.repeat(8)}</p></div></div>`;

const PAGES = {
  'www.ign.com/long': `<div id="long">${longPost}</div>`,
  'www.ign.com/redraw': '<div id="feed"><div id="post"><h3><a href="/story/1?ref=home">Elden Ring ending</a></h3></div><div><a href="/x">Bread</a></div></div>',
  'www.ign.com/links': `<div><svg><a href="/map"><text>Elden Ring map</text></a></svg></div>
    <div><a href="http://[broken">Elden Ring leak</a></div><div id="last"><a href="/ok">Elden Ring ending</a></div>`,
  'www.ign.com/picture': '<div><section><img id="art" alt="Elden Ring" width="200" height="200"></section><p>Bread</p></div>',
  'www.ign.com/late': '<article id="story"><p id="body">Elden Ring is a large game.</p></article>',
  'www.ign.com/large': `<div><div><div><div id="feed">${Array.from({ length: 3000 }, (_, n) => post(n)).join('')}</div></div></div></div>`,
};

let site;
test.before(async () => { site = await startSite(PAGES); });
test.after(() => site?.stop());

const covered = "() => document.querySelectorAll('[data-spoiler-cover]').length";

test('a very long post is covered once and stays covered', async () => {
  await site.open('www.ign.com/long');
  await site.firefox.until("() => document.querySelector('#long').hasAttribute('data-spoiler-cover')");
  const changes = await site.firefox.run(`async () => {
    let changes = 0;
    new MutationObserver((list) => { changes += list.length; })
      .observe(document.body, { subtree: true, attributes: true });
    document.querySelector('#long').append(' More.');
    await new Promise((resolve) => setTimeout(resolve, 500));
    return changes;
  }`);
  assert.ok(changes < 10, `${changes} attribute changes`);
});

test('a post stays revealed when the site redraws it', async () => {
  await site.open('www.ign.com/redraw');
  await site.firefox.until("() => document.querySelector('#post').hasAttribute('data-spoiler-cover')");
  await site.firefox.click('#post');
  await site.firefox.until("() => !document.querySelector('[data-spoiler-cover]')");
  await site.firefox.run("() => { const post = document.querySelector('#post'); post.replaceWith(post.cloneNode(true)); }");
  await new Promise((resolve) => setTimeout(resolve, 200));
  assert.equal(await site.firefox.run(covered), 0);
});

test('odd links do not stop the rest of the page from being covered', async () => {
  await site.open('www.ign.com/links');
  await site.firefox.until("() => document.querySelector('#last').closest('[data-spoiler-cover]') !== null");
});

test('a picture is hidden along with its frame, not marked by itself', async () => {
  await site.open('www.ign.com/picture');
  await site.firefox.until("() => getComputedStyle(document.querySelector('#art')).visibility === 'hidden'");
  assert.equal(await site.firefox.run("() => document.querySelector('#art').hasAttribute('data-spoiler-cover')"), false);
});

test('an article becomes readable when its heading arrives late', async () => {
  await site.open('www.ign.com/late');
  await site.firefox.until("() => document.querySelector('#body').closest('[data-spoiler-cover]') !== null");
  await site.firefox.run("() => document.querySelector('#story').insertAdjacentHTML('afterbegin', '<h1>Elden Ring review</h1>')");
  await site.firefox.until("() => !document.querySelector('[data-spoiler-cover]')");
});

test('a page with 3000 posts is read in well under a second', async () => {
  await site.open('www.ign.com/large');
  await site.firefox.until("() => document.querySelectorAll('[data-spoiler-cover]').length === 600");
  const blocked = await site.firefox.run(`async () => {
    const feed = document.querySelector('#feed');
    const copy = feed.cloneNode(true);
    for (const card of copy.querySelectorAll('[data-spoiler-cover]')) card.removeAttribute('data-spoiler-cover');
    const start = performance.now();
    feed.replaceWith(copy);
    await null;
    await new Promise((resolve) => setTimeout(resolve));
    return Math.round(performance.now() - start);
  }`);
  assert.equal(await site.firefox.run(covered), 600);
  assert.ok(blocked < 1000, `blocked the page for ${blocked} ms`);
});
