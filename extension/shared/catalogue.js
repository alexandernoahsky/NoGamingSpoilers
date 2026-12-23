// SPDX-License-Identifier: MIT
// Games offered in the picker. The best known are listed here with the short names people use for them;
// thousands more follow from more-games.js. It all ships with the extension so that browsing it never tells a server what someone is playing.

const HAND_PICKED = Object.entries({
  rpg: [
    ["Baldur's Gate 3"], ['Elden Ring'], ['Elden Ring Nightreign', 'Nightreign'], ['The Witcher 3: Wild Hunt', 'Witcher 3', 'TW3'],
    ['Cyberpunk 2077', 'Cyberpunk', 'Phantom Liberty'], ['Clair Obscur: Expedition 33', 'Expedition 33', 'Clair Obscur'],
    ['Persona 3 Reload', 'Persona 3', 'P3R'], ['Persona 4 Golden', 'Persona 4', 'P4G'], ['Persona 5 Royal', 'Persona 5', 'P5R'],
    ['Metaphor: ReFantazio', 'Metaphor ReFantazio', 'ReFantazio'], ['Final Fantasy VII Remake', 'FF7 Remake', 'FF7R'],
    ['Final Fantasy VII Rebirth', 'FF7 Rebirth'], ['Final Fantasy X', 'FFX'], ['Final Fantasy XIV', 'FFXIV'], ['Final Fantasy XVI', 'FFXVI'],
    ['Dark Souls', 'DS1'], ['Dark Souls III'], ['Bloodborne'], ['Mass Effect'], ['Mass Effect 2'], ['Mass Effect 3'],
    ['Dragon Age: Origins'], ['Dragon Age: The Veilguard', 'Veilguard'], ['The Elder Scrolls V: Skyrim', 'Skyrim'],
    ['The Elder Scrolls IV: Oblivion', 'Oblivion Remastered'], ['Fallout: New Vegas', 'New Vegas', 'FNV'], ['Fallout 4', 'FO4'], ['Starfield'],
    ['Kingdom Come: Deliverance II', 'Kingdom Come Deliverance', 'KCD2'], ['Disco Elysium'], ['Divinity: Original Sin 2', 'Divinity Original Sin', 'DOS2'],
    ['Dragon Quest XI', 'DQ11', 'DQXI'], ['Xenoblade Chronicles 3'], ['NieR: Automata'], ['NieR Replicant'],
    ['Pokémon Scarlet and Violet', 'Pokemon Scarlet', 'Pokemon Violet'], ['Pokémon Legends: Z-A', 'Legends ZA', 'Legends Z-A'],
    ['Kingdom Hearts III', 'Kingdom Hearts'], ['Undertale'], ['Deltarune'], ['Diablo IV'], ['Hogwarts Legacy'], ['Avowed'],
    ['Like a Dragon: Infinite Wealth', 'Infinite Wealth'], ['Yakuza: Like a Dragon'], ["Dragon's Dogma 2"], ['Chrono Trigger'],
    ['Octopath Traveler II', 'Octopath Traveler'], ['Genshin Impact'], ['Honkai: Star Rail', 'Star Rail'], ['Lies of P'],
  ],
  action: [
    ['Grand Theft Auto V', 'GTA Online'], ['Grand Theft Auto VI'], ['Red Dead Redemption'], ['Red Dead Redemption 2'],
    ['God of War'], ['God of War Ragnarök', 'Ragnarok GOW'], ['The Last of Us Part I', 'TLOU'], ['The Last of Us Part II'],
    ['Ghost of Tsushima'], ['Ghost of Yōtei', 'Ghost of Yotei'], ['Horizon Zero Dawn'], ['Horizon Forbidden West'],
    ["Marvel's Spider-Man", 'Insomniac Spider-Man'], ["Marvel's Spider-Man 2", 'Spider-Man 2'], ['Batman: Arkham Knight', 'Arkham Knight'],
    ['Batman: Arkham City', 'Arkham City'], ["Assassin's Creed Shadows", 'AC Shadows'], ["Assassin's Creed Valhalla", 'AC Valhalla'],
    ['Sekiro: Shadows Die Twice', 'Sekiro'], ['Black Myth: Wukong', 'Black Myth Wukong', 'Wukong'], ['Stellar Blade'], ['Hades'], ['Hades II'],
    ['Devil May Cry 5'], ['Metal Gear Solid 3', 'Snake Eater', 'Metal Gear Solid Delta'], ['Metal Gear Solid V', 'Phantom Pain'],
    ['Monster Hunter Wilds'], ['Monster Hunter: World'], ['Death Stranding'], ['Death Stranding 2: On the Beach', 'Death Stranding 2'],
    ['Star Wars Jedi: Survivor', 'Jedi Survivor'], ['Star Wars Outlaws'], ['Khazan: The First Berserker', 'First Berserker'], ['Days Gone'],
  ],
  adventure: [
    ['The Legend of Zelda: Breath of the Wild', 'Breath of the Wild', 'BOTW'], ['The Legend of Zelda: Tears of the Kingdom', 'Tears of the Kingdom', 'TOTK'],
    ['The Legend of Zelda: Echoes of Wisdom', 'Echoes of Wisdom'], ['The Legend of Zelda: Ocarina of Time', 'Ocarina of Time', 'OOT'],
    ["Uncharted 4: A Thief's End", 'Uncharted 4'], ['Shadow of the Tomb Raider', 'Tomb Raider'], ['Indiana Jones and the Great Circle', 'Great Circle'],
    ['Detroit: Become Human'], ['Heavy Rain'], ['Life is Strange'], ['The Walking Dead', 'Telltale Walking Dead'], ['The Wolf Among Us'], ['Dispatch'],
    ['Firewatch'], ['What Remains of Edith Finch', 'Edith Finch'], ['Outer Wilds'], ['Subnautica'], ['Subnautica 2'], ["No Man's Sky"], ['Split Fiction'],
    ['It Takes Two'], ['A Plague Tale: Requiem', 'Plague Tale'], ['Stray'], ['Kena: Bridge of Spirits', 'Bridge of Spirits'], ['Sea of Stars'], ['Stardew Valley'],
    ["Hellblade: Senua's Sacrifice", 'Hellblade'], ["Senua's Saga: Hellblade II", 'Hellblade 2'],
  ],
  shooter: [
    ['Half-Life 2'], ['Half-Life: Alyx'], ['BioShock'], ['BioShock Infinite'], ['Halo: Combat Evolved', 'Halo CE'], ['Halo Infinite'],
    ['Doom Eternal'], ['Doom: The Dark Ages', 'Dark Ages Doom'], ['Borderlands 3'], ['Borderlands 4'], ['Metro Exodus'], ['Far Cry 6'], ['Destiny 2'],
    ['Titanfall 2'], ['Wolfenstein II: The New Colossus', 'New Colossus'], ['Dishonored'], ['Dishonored 2'], ['Deathloop'],
    ['S.T.A.L.K.E.R. 2: Heart of Chornobyl', 'Stalker 2', 'Heart of Chornobyl'], ['Helldivers 2'], ['Gears of War'], ['Max Payne 3'],
    ['Call of Duty: Black Ops 6', 'Black Ops 6'], ['Call of Duty: Black Ops 7', 'Black Ops 7'], ['Metroid Prime 4: Beyond', 'Metroid Prime 4'],
  ],
  horror: [
    ['Resident Evil 2'], ['Resident Evil 4'], ['Resident Evil Village', 'RE8', 'Resident Evil 8'], ['Resident Evil Requiem', 'RE9', 'Resident Evil 9'],
    ['Silent Hill 2'], ['Silent Hill f'], ['Alan Wake'], ['Alan Wake 2'], ['Dead Space'], ['Alien: Isolation'], ['Until Dawn'], ['The Quarry'], ['SOMA'],
    ['Amnesia: The Dark Descent', 'Dark Descent'], ['Outlast'], ['The Evil Within 2', 'Evil Within'], ['Signalis'], ['Mouthwashing'], ['Little Nightmares II', 'Little Nightmares'],
    ["Five Nights at Freddy's", 'FNAF'], ['Poppy Playtime'], ['Doki Doki Literature Club', 'DDLC'],
  ],
  platformer: [
    ['Hollow Knight'], ['Hollow Knight: Silksong', 'Silksong'], ['Celeste'], ['Ori and the Will of the Wisps', 'Will of the Wisps'],
    ['Super Mario Odyssey', 'Mario Odyssey'], ['Donkey Kong Bananza'], ['Astro Bot'], ['Metroid Dread'], ['Cuphead'], ['Blasphemous 2', 'Blasphemous'],
    ['Prince of Persia: The Lost Crown', 'Lost Crown'], ['Little Big Planet', 'LittleBigPlanet'], ['Psychonauts 2'], ['Sonic Frontiers'], ['Inside', 'Playdead Inside'], ['Limbo'],
  ],
  puzzle: [
    ['Portal'], ['Portal 2'], ['Blue Prince'], ['Return of the Obra Dinn', 'Obra Dinn'], ['The Case of the Golden Idol', 'Golden Idol'], ['Tunic'], ['Animal Well'],
    ['The Witness'], ['The Talos Principle 2', 'Talos Principle'], ['Inscryption'], ["Danganronpa: Trigger Happy Havoc", 'Danganronpa'],
    ['Danganronpa V3'], ['Phoenix Wright: Ace Attorney', 'Ace Attorney'], ['Zero Escape', '999 Zero Escape', "Virtue's Last Reward"], ['The Stanley Parable', 'Stanley Parable'],
    ['Balatro'],
  ],
  strategy: [
    ['Fire Emblem: Three Houses', 'Three Houses'], ['Fire Emblem Engage'], ['XCOM 2'], ['StarCraft II'], ['Warcraft III'], ['World of Warcraft'],
    ['Triangle Strategy'], ['Final Fantasy Tactics'], ['Frostpunk 2', 'Frostpunk'], ['RimWorld'], ['Slay the Spire 2', 'Slay the Spire'], ['Arknights'], ['Into the Breach'],
    ['League of Legends'], ['Civilization VII', 'Civ 7'],
  ],
}).flatMap(([genre, games]) => games.map(([name, ...shortNames], place) => ({ name, genre, shortNames, place })))
  // One from each genre in turn, so the shelf does not open on fifty role-playing games.
  .sort((a, b) => a.place - b.place);

const CATALOGUE = HAND_PICKED.concat(MORE_GAMES.trim().split('\n').map((line) => {
  const [genre, name] = line.split('|');
  return { name, genre, shortNames: [] };
}));

const GENRES = [...new Set(HAND_PICKED.map((game) => game.genre)), 'fighting', 'simulation', 'sport'];

// Worked out on the first search and kept: doing it for thousands of names on every key press is slow.
let searchable = null;
function searchableGames() {
  searchable ??= CATALOGUE.map((game) => {
    const shortForm = shortFormPattern(normalise(game.name));
    return {
      game,
      name: squash(game.name),
      shortNames: game.shortNames.map(squash),
      shortForm: shortForm && new RegExp(`^(?:${shortForm})$`, 'u'),
    };
  });
  return searchable;
}

// "TOTK" is as good as the full title.
function findInCatalogue(typed) {
  const wanted = squash(typed);
  const entries = searchableGames();
  const found = entries.find(({ name }) => name === wanted) ?? entries.find((entry) => searchPlace(entry, wanted) === 1);
  return found?.game;
}

// Whether a title or short name begins with what was typed, rather than merely containing it.
const isLikelyMeant = (game, typed) => searchPlace(searchableGames().find((entry) => entry.game === game), squash(typed)) < 4;

function squash(text) {
  return normalise(text).replaceAll(' ', '');
}

function searchCatalogue(query, genre = '') {
  const wanted = squash(query);
  if (!wanted) return CATALOGUE.filter((game) => !genre || game.genre === genre);
  return searchableGames()
    .filter(({ game }) => !genre || game.genre === genre)
    .map((entry) => ({ game: entry.game, place: searchPlace(entry, wanted) }))
    .filter(({ place }) => place >= 0)
    .sort((a, b) => a.place - b.place)
    .map(({ game }) => game);
}

// The exact title comes first, then titles that start with what was typed, short names such as BG3, and the rest.
function searchPlace({ name, shortNames, shortForm }, wanted) {
  if (name === wanted) return 0;
  if (shortNames.includes(wanted) || shortForm?.test(wanted)) return 1;
  if (name.startsWith(wanted)) return 2;
  if (shortNames.some((short) => short.startsWith(wanted))) return 3;
  return name.includes(wanted) ? 4 : -1;
}
