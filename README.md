# NoGamingSpoilers

A Firefox extension that hides spoilers for the games you are still playing. Pick your games, and posts, videos, search results and comments about them stay covered until you click one or mark the game as finished.

![A forum page with four posts covered](docs/covered-page.png)

## Picking games

![The library page, with games as cases on a shelf](docs/library.png)

- Over 8,000 games to pick from, or type any other game.
- Short names are understood: "BG3", "GTA 6", "FF7" and "#EldenRing" all count.
- Add your own words to a game, such as character or boss names.
- "Finished it" stops hiding a game and keeps it on your list.

The toolbar button shows how many posts are hidden on the page, and lets you pause, add a game or show everything.

## Where it works

YouTube, Reddit, Twitch, X, TikTok, Bluesky, Tumblr, Steam, Google, Bing, DuckDuckGo, Fandom and gaming sites such as IGN, GameSpot, Polygon, Kotaku and PC Gamer. The full list is in [manifest.json](extension/manifest.json). "Protect every website" on the library page covers the rest, and asks Firefox for permission first.

When you open a page about one of your games, its own text stays readable, because you chose to open it. Its comments are covered, even the ones that never name the game.

## Privacy

- No network requests. The list of games ships with the extension, and its own pages are blocked from connecting anywhere.
- Your list stays in this browser. It is not synced.
- Covered posts never say which game they matched, because websites can read that text. A website that set out to could still work it out from which of its own posts are covered.

More in [PRIVACY.md](PRIVACY.md).

## Limits

- It reads text. A spoiler that is only in a picture, or in a post that never mentions the game or your words, is not caught.
- One-word names such as "Portal" or "Control" also hide unrelated posts.
- Search suggestions and browser tab titles are not covered.

## Working on it

There is nothing to compile and no packages to install. You need Firefox 142 or later, Node 22 or later and OpenSSL.

```
npm test        # unit tests, then the extension in a real Firefox with a throwaway profile
npm run lint    # Mozilla's checks
npm run build   # writes the package to dist/
```

`python3 tools/build-games.py` refreshes the long list of games from Wikidata, whose data is public domain. Only this script goes online, never the extension.

To try it, open `about:debugging#/runtime/this-firefox`, choose "Load Temporary Add-on" and pick `extension/manifest.json`.

Not affiliated with any game publisher. Game names belong to their owners. MIT licence.
