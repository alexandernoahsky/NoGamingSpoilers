# SPDX-License-Identifier: MIT
# Rebuilds extension/shared/more-games.js from Wikidata, whose data is public domain (CC0).
# Run by hand when the list should be refreshed; the extension itself never contacts Wikidata.

import json
import re
import sys
import unicodedata
import urllib.parse
import urllib.request
from pathlib import Path

SHARED = Path(__file__).parent.parent / "extension" / "shared"
KINDS = ["wd:Q7889", "wd:Q209163"]  # video game, expansion pack
TIMEOUT_S = 60
MOST_BYTES = 50_000_000

# The number of Wikipedia languages stands in for how well known a game is. New games have had less time to collect them.
QUERIES = {
    "known": "FILTER(?links >= 8)",
    "recent": "FILTER(?links >= 2 && ?links < 8) ?game wdt:P577 ?when. FILTER(YEAR(?when) >= 2021)",
}

ADULT = re.compile(r"eroge|porn|hentai|erotic|nukige|sex", re.I)

# The first match wins: a horror shooter is shelved under horror.
SHELVES = [
    ("horror", r"horror"),
    ("rpg", r"role-playing|dungeon crawl|gacha"),
    ("action", r"action-adventure|stealth"),
    ("sport", r"racing|sport|football|basketball|hockey|wrestling|tennis|boxing|golf|baseball|cricket|vehicular"),
    ("fighting", r"fighting|beat 'em up"),
    ("strategy", r"strategy|tactics|wargame|tower defense|4X|battle arena|god game|card video game"),
    ("shooter", r"shoot|battle royale|bullet hell|run and gun"),
    ("platformer", r"platform|metroidvania|endless runner"),
    ("puzzle", r"puzzle|maze|hidden object"),
    ("simulation", r"simulat|city-building|sandbox|survival game|sim racing|dating sim"),
    ("adventure", r"(?<!action-)adventure|visual novel|interactive|point-and-click|walking"),
    ("action", r"action|hack and slash|stealth|roguelike"),
]


def ask(condition, kind):
    query = f"""SELECT ?game ?name ?links (GROUP_CONCAT(DISTINCT ?genre; separator="|") AS ?genres) WHERE {{
      ?game wdt:P31 {kind}; wikibase:sitelinks ?links. {condition}
      ?game rdfs:label ?name. FILTER(LANG(?name) = "en")
      OPTIONAL {{ ?game wdt:P136/rdfs:label ?genre. FILTER(LANG(?genre) = "en") }}
    }} GROUP BY ?game ?name ?links"""
    address = "https://query.wikidata.org/sparql?" + urllib.parse.urlencode({"query": query})
    request = urllib.request.Request(address, headers={
        "Accept": "application/sparql-results+json", "User-Agent": "game-list-builder/1.0"})
    with urllib.request.urlopen(request, timeout=TIMEOUT_S) as answer:
        rows = json.loads(answer.read(MOST_BYTES))["results"]["bindings"]
    return [{key: cell["value"] for key, cell in row.items()} for row in rows]


def plain(name):
    letters = "".join(c for c in unicodedata.normalize("NFKD", name) if not "\u0300" <= c <= "\u036f")
    letters = re.sub(r"['’‘`]", "", unicodedata.normalize("NFC", letters).lower())
    return re.sub(r"[\W_]+", " ", letters).strip()


def shelf(genres):
    return next((name for name, pattern in SHELVES if re.search(pattern, genres, re.I)), "other")


def hand_picked():
    source = (SHARED / "catalogue.js").read_text(encoding="utf-8").split("}).flatMap")[0]
    names = re.findall(r"'([^'\n]+)'|\"([^\"\n]+)\"", source)
    return {plain(single or double) for single, double in names}


def main():
    games = [game for condition in QUERIES.values() for kind in KINDS for game in ask(condition, kind)]
    games.sort(key=lambda game: (-int(game["links"]), game["name"]))
    seen = hand_picked()
    lines = []
    for game in games:
        name = " ".join(game["name"].split())
        genres = game.get("genres", "")
        key = plain(name)
        if len(key) < 2 or key in seen or len(name) > 80 or ADULT.search(genres) or re.search(r"[`\\$]", name):
            continue
        seen.add(key)
        lines.append(f"{shelf(genres)}|{name}")
    if len(lines) < 5000:
        sys.exit(f"Only {len(lines)} games came back; keeping the old list.")
    (SHARED / "more-games.js").write_text(
        "// SPDX-License-Identifier: CC0-1.0\n"
        "// Games from Wikidata, best known first, as genre|name. Written by tools/build-games.py.\n\n"
        "const MORE_GAMES = `\n" + "\n".join(lines) + "\n`;\n", encoding="utf-8")
    print(len(lines), "games")


main()
