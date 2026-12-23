// SPDX-License-Identifier: MIT
// Ways a spoiler could slip past a cover, a click could seem to do nothing, or memory could be kept.

const test = require('node:test');
const assert = require('node:assert/strict');
const { startSite } = require('./site.js');

const filler = 'We talked about the weather and the bus. '.repeat(30);

const PAGES = {
  'www.ign.com/author': `<ul><li id="one"><a href="/ann-lee">Ann Lee</a> Elden Ring: she was the queen</li>
    <li id="two"><a href="/ann-lee">Ann Lee</a> Elden Ring: he was the king</li></ul>`,
  'www.ign.com/hash': `<div id="one"><a href="#">Elden Ring part one</a></div><div id="two"><a href="#">Elden Ring part two</a></div><div><a href="/x">Bread</a></div>`,
  'www.ign.com/threads': `<div id="one"><a href="/showthread.php?t=11">Elden Ring queen</a></div><div id="two"><a href="/showthread.php?t=12">Elden Ring king</a></div>`,
  'www.ign.com/tooltip': `<div style="display:grid"><a id="one" style="display:block" title="Elden Ring: the queen did it" href="/elden-ring-queen-did-it">Elden Ring news</a><a href="/x">Bread</a></div>`,
  'www.ign.com/blog': `<div><div id="one"><h1><a href="/1">Elden Ring ending</a></h1></div><div id="two"><h1><a href="/2">Sourdough</a></h1></div></div>`,
  'www.ign.com/bold': `<div id="one">${filler}Elden <b>Ring</b> ends badly. ${filler}</div>`,
  'www.ign.com/nested': `<article><h1>Bread</h1></article><section id="comments"><p id="inner">Elden Ring is great</p><p>She dies</p></section>`,
  'www.ign.com/typing': `<div id="box"><div id="field" contenteditable="plaintext-only">Hello</div></div>`,
  'www.ign.com/replies': '<main><div id="one">Elden Ring thoughts<div><a href="/1">Bread</a></div></div></main>',
  'www.ign.com/filling': '<main><div id="feed"><article><a href="/1">Elden Ring one</a></article></div></main>',
  'www.youtube.com/watch': `<div id="page"><ytd-watch-metadata><div id="title"><h1>Elden Ring first hour</h1></div></ytd-watch-metadata></div>
    <ytd-comment-view-model id="comment" style="display:block">Nice weather</ytd-comment-view-model>`,
  'www.ign.com/feed': '<div id="feed"></div>',
};

let site;
let firefox;
test.before(async () => { site = await startSite(PAGES); firefox = site.firefox; });
test.after(() => site?.stop());

const hidden = (selector) => `() => document.querySelector('${selector}').closest('[data-spoiler-cover]') !== null`;
const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const listed = "() => browser.storage.local.get('games').then(({ games }) => games)";

for (const [page, why] of [
  ['author', 'by the same author'], ['hash', 'whose link goes nowhere'], ['threads', 'on a forum that numbers its threads with t='],
]) {
  test(`revealing one post does not reveal another ${why}`, async () => {
    await site.open(`www.ign.com/${page}`);
    await firefox.until(hidden('#one'));
    await firefox.until(hidden('#two'));
    await firefox.click('#one');
    await firefox.until("() => !document.querySelector('#one').matches('[data-spoiler-cover], :has([data-spoiler-cover])')");
    // Drawn again by the site, as it would be after scrolling away and back.
    await firefox.run(`() => {
      const copy = document.createRange().createContextualFragment(${JSON.stringify(PAGES[`www.ign.com/${page}`])});
      document.querySelector('#two').replaceWith(copy.querySelector('#two'));
    }`);
    await pause(200);
    assert.equal(await firefox.run("() => !!document.querySelector('#two').matches('[data-spoiler-cover], :has([data-spoiler-cover])')"), true);
  });
}

test('a covered link shows neither its tooltip nor its address, and gets both back', async () => {
  await site.open('www.ign.com/tooltip');
  await firefox.until(hidden('#one'));
  assert.deepEqual(await firefox.run("() => { const a = document.querySelector('#one'); return [a.title, a.href]; }"), ['', '']);
  await firefox.click('#one');
  await pause(200);
  assert.deepEqual(await firefox.run("() => { const a = document.querySelector('#one'); return [a.title, a.getAttribute('href'), a.hasAttribute('data-spoiler-cover')]; }"),
    ['Elden Ring: the queen did it', '/elden-ring-queen-did-it', false]);
});

test('a list that gives every post a main heading is covered', async () => {
  await site.open('www.ign.com/blog');
  await firefox.until("() => document.querySelector('#one').matches('[data-spoiler-cover], :has([data-spoiler-cover])')");
  assert.equal(await firefox.run(hidden('#two')), false);
});

test('a name split by bold text in a long post is found', async () => {
  await site.open('www.ign.com/bold');
  await firefox.until(hidden('#one'));
});

test('one click is enough when covers were nested', async () => {
  await site.open('www.ign.com/nested');
  await firefox.until(hidden('#inner'));
  await firefox.run("() => { document.querySelector('h1').textContent = 'Elden Ring review'; }");
  await firefox.until("() => document.querySelector('#comments').hasAttribute('data-spoiler-cover')");
  await firefox.click('#comments');
  await firefox.run("() => document.querySelector('#comments').append('More')");
  await pause(200);
  assert.equal(await firefox.run("() => document.querySelectorAll('[data-spoiler-cover]').length"), 0);
});

test('a box you type in is never covered', async () => {
  await site.open('www.ign.com/typing');
  await firefox.run("() => { document.querySelector('#field').textContent = 'I love Elden Ring'; }");
  await pause(200);
  assert.equal(await firefox.run(hidden('#field')), false);
});

test('posts loaded into a feed that was revealed early are still covered', async () => {
  await site.open('www.ign.com/filling');
  await firefox.until("() => document.querySelector('[data-spoiler-cover]') !== null");
  await firefox.run("() => document.querySelector('[data-spoiler-cover]').click()");
  await firefox.run(`async () => {
    for (let n = 2; n < 9; n += 1) {
      document.querySelector('#feed').insertAdjacentHTML('beforeend', '<article id="n' + n + '"><a href="/' + n + '">Elden Ring ' + n + '</a></article>');
      await new Promise((resolve) => setTimeout(resolve, 30));
    }
  }`);
  await firefox.until(hidden('#n8'));
});

test('a reply loaded into a revealed post is covered', async () => {
  await site.open('www.ign.com/replies');
  await firefox.until(hidden('#one'));
  await firefox.run("() => document.querySelector('[data-spoiler-cover]').click()");
  await firefox.run("() => document.querySelector('#one').insertAdjacentHTML('beforeend', '<div id=\"reply\"><a href=\"/9\">Elden Ring: she dies</a></div>')");
  await firefox.until("() => document.querySelector('#reply').matches('[data-spoiler-cover], :has([data-spoiler-cover])')");
});

test('comments are left alone once the video about the game is out of sight', async () => {
  await site.open('www.youtube.com/watch');
  await firefox.until(hidden('#comment'));
  await firefox.run("() => { document.querySelector('#page').hidden = true; document.body.append('x'); }");
  await firefox.until("() => !document.querySelector('[data-spoiler-cover]')");
});

test('posts the site has thrown away are not kept in memory', async () => {
  await site.open('www.ign.com/feed');
  await firefox.run(`async () => {
    window.gone = [];
    for (let round = 0; round < 20; round += 1) {
      const feed = document.querySelector('#feed');
      for (let n = 0; n < 50; n += 1) {
        const post = document.createElement('div');
        post.innerHTML = '<a href="/' + round + '-' + n + '">Elden Ring ' + n + '</a>';
        feed.append(post);
        window.gone.push(new WeakRef(post));
      }
      await new Promise((resolve) => setTimeout(resolve, 20));
      if (document.querySelectorAll('[data-spoiler-cover]').length === 0) throw new Error('nothing was covered');
      feed.replaceChildren();
    }
  }`);
  await firefox.collectGarbage();
  await firefox.until('() => window.gone.filter((post) => post.deref()).length < 60');
});

test('games picked in quick succession are all kept', async () => {
  await site.saveSettings({ games: [] });
  await pause(200);
  await firefox.run("() => { for (const name of ['Elden Ring', 'Half-Life 2', 'Portal']) document.querySelector(`[data-name=\"${name}\"]`).click(); }", firefox.library);
  await pause(400);
  assert.equal((await firefox.run(listed, firefox.library)).length, 3);
});

test('editing extra words does not swap the buttons under the pointer', async () => {
  const kept = await firefox.run(`async () => {
    const button = document.querySelector('#playing .move');
    const words = document.querySelector('#playing input');
    words.value = 'Malenia';
    words.dispatchEvent(new Event('change'));
    await new Promise((resolve) => setTimeout(resolve, 300));
    return button.isConnected;
  }`, firefox.library);
  assert.equal(kept, true);
});

test('searching looks past the chosen genre when it has no match', async () => {
  const found = await firefox.run(`() => {
    document.querySelectorAll('#genres button')[5].click();
    const search = document.querySelector('#search');
    search.value = 'Stardew Valley';
    search.dispatchEvent(new Event('input'));
    return [...document.querySelectorAll('.case')].map((game) => game.dataset.name);
  }`, firefox.library);
  assert.deepEqual(found, ['Stardew Valley']);
});

test('the shelf fills up as it is scrolled, and searching thousands of games is quick', async () => {
  // Firefox does not report scrolling in a tab nobody is looking at.
  await firefox.showLibrary();
  const result = await firefox.run(`async () => {
    const search = document.querySelector('#search');
    const type = (words) => { search.value = words; search.dispatchEvent(new Event('input')); };
    document.querySelector('#genres button').click();
    type('');
    await new Promise((resolve) => setTimeout(resolve, 300));
    const before = document.querySelectorAll('.case').length;
    document.querySelector('#shelf-end').scrollIntoView();
    await new Promise((resolve) => setTimeout(resolve, 500));
    const after = document.querySelectorAll('.case').length;
    type('m');
    const start = performance.now();
    type('mario');
    return { before, after, search: performance.now() - start };
  }`, firefox.library);
  assert.ok(result.after > result.before, JSON.stringify(result));
  assert.ok(result.search < 200, JSON.stringify(result));
});
