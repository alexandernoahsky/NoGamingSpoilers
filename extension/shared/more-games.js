// SPDX-License-Identifier: CC0-1.0
// Games from Wikidata, best known first, as genre|name. Written by tools/build-games.py.

const MORE_GAMES = `
action|Minecraft
action|Grand Theft Auto: San Andreas
action|Grand Theft Auto IV
action|Grand Theft Auto: Vice City
platformer|Super Mario Bros.
action|Grand Theft Auto III
other|Pokémon Go
puzzle|Pac-Man
shooter|Fortnite
shooter|Half-Life
shooter|Team Fortress 2
strategy|Clash of Clans
shooter|Call of Duty 4: Modern Warfare
strategy|Dota 2
sport|Pong
simulation|The Sims
action|Assassin's Creed
action|Grand Theft Auto
simulation|The Sims 3
strategy|Age of Empires II: The Age of Kings
shooter|Call of Duty: Modern Warfare 2
simulation|The Sims 2
strategy|Travian
shooter|Call of Duty: World at War
action|Far Cry 3
action|Grand Theft Auto 2
shooter|Space Invaders
simulation|The Sims 4
platformer|Super Mario 64
shooter|Valorant
strategy|Warcraft III: Reign of Chaos
shooter|Max Payne
rpg|Spore
rpg|Terraria
strategy|Age of Empires
shooter|Call of Duty: Modern Warfare 3
rpg|Final Fantasy VII
action|Metal Gear Solid
platformer|Subway Surfers
action|Agar.io
puzzle|Candy Crush Saga
sport|Need for Speed: Most Wanted
shooter|Far Cry
action|Grand Theft Auto: Vice City Stories
action|Mafia II
platformer|Super Mario Bros. 3
other|Tamagotchi
simulation|War Thunder
simulation|World of Tanks
action|Assassin's Creed II
action|Assassin's Creed IV: Black Flag
shooter|Call of Duty 2
action|Far Cry 4
action|Far Cry 5
rpg|RuneScape
horror|S.T.A.L.K.E.R.: Shadow of Chernobyl
sport|Wii Sports
strategy|Age of Mythology
shooter|Apex Legends
shooter|Call of Duty 3
shooter|Call of Duty: Black Ops II
sport|Need for Speed: Carbon
shooter|Quake
horror|Resident Evil
strategy|Age of Empires III
action|Assassin's Creed: Brotherhood
shooter|Battlefield 3
shooter|Call of Duty: Advanced Warfare
strategy|Civilization
rpg|Diablo
rpg|Final Fantasy VIII
sport|Mario Kart Wii
rpg|The Witcher
action|Bully
shooter|Crysis
horror|Left 4 Dead 2
sport|Mario Kart 8
puzzle|Myst
shooter|Spacewar!
strategy|The Battle for Wesnoth
action|Assassin's Creed: Revelations
shooter|Far Cry 2
rpg|Final Fantasy
action|Grand Theft Auto Advance
strategy|Hearthstone
sport|Need for Speed: Underground
horror|Resident Evil 3: Nemesis
strategy|Rome: Total War
platformer|Sonic the Hedgehog
platformer|Super Mario Bros. 2
shooter|Battlefield 4
strategy|Civilization VI
strategy|Europa Universalis IV
rpg|Final Fantasy XII
action|Grand Theft Auto: Chinatown Wars
puzzle|Minesweeper
action|Assassin's Creed III
strategy|Battlefield 1
horror|Doom 3
action|Flappy Bird
platformer|Geometry Dash
shooter|Halo 3
sport|Mario Kart 64
sport|Need for Speed: Underground 2
horror|Silent Hill
platformer|Super Mario Galaxy
shooter|Tom Clancy's Rainbow Six Siege
action|Assassin's Creed Unity
platformer|Batman: Arkham Asylum
sport|FIFA 18
shooter|Garry's Mod
other|GeoGuessr
action|God of War II
strategy|Hay Day
sport|Mario Kart DS
strategy|Medieval II: Total War
rpg|Mount & Blade
simulation|Papers, Please
sport|Rocket League
action|Spider-Man
rpg|Star Wars: Knights of the Old Republic
fighting|Tekken 3
rpg|The Legend of Zelda: A Link to the Past
action|The Legend of Zelda: Majora's Mask
strategy|Warcraft: Orcs & Humans
action|Watch Dogs
shooter|Call of Duty: WWII
strategy|Crusader Kings II
horror|Dead by Daylight
rpg|Final Fantasy IV
rpg|Final Fantasy VI
rpg|Final Fantasy XIII
action|God of War III
shooter|Half-Life 2: Episode One
action|Harry Potter and the Philosopher's Stone
sport|Hattrick
sport|Need for Speed: ProStreet
rpg|Pokémon Yellow
platformer|Super Mario Bros.: The Lost Levels
platformer|Super Smash Bros. Ultimate
action|The Legend of Zelda: Twilight Princess
adventure|The Walking Dead: Season One
shooter|Wolfenstein 3D
horror|Alice: Madness Returns
platformer|Crash Bandicoot
rpg|EVE Online
strategy|Factorio
shooter|Fall Guys
rpg|Final Fantasy II
sport|Gran Turismo 4
platformer|Mario Bros.
action|Metal Gear Solid 3: Snake Eater
fighting|Mortal Kombat 11
sport|Need for Speed: The Run
platformer|Super Mario 3D World
sport|Super Mario Kart
platformer|Super Mario Land
rpg|The Witcher 2: Assassins of Kings
rpg|Zelda II: The Adventure of Link
shooter|45
simulation|Animal Crossing: New Horizons
rpg|Baldur's Gate
adventure|Clannad
other|Club Penguin
strategy|Command & Conquer: Red Alert 2
rpg|Deus Ex
rpg|Dragon Age: Inquisition
strategy|Empire Earth
sport|FIFA 08
horror|Five Nights at Freddy's 4
action|God of War: Chains of Olympus
shooter|Half-Life: Blue Shift
rpg|Kingdom Hearts II
action|Mafia III
sport|Mario Kart 7
shooter|Max Payne 2: The Fall of Max Payne
shooter|Metal Gear Solid V: The Phantom Pain
horror|Metro: Last Light
rpg|Minecraft Dungeons
fighting|Mortal Kombat X
sport|Need for Speed: Undercover
action|Star Wars Jedi: Fallen Order
platformer|Super Smash Bros. Brawl
strategy|0 A.D.
shooter|Asteroids
shooter|Battlefield V
strategy|Boom Beach
shooter|Call of Duty: Black Ops III
strategy|Civilization II
strategy|Company of Heroes
sport|FIFA 09
sport|FIFA 16
action|Far Cry Primal
rpg|FarmVille
rpg|Final Fantasy XV
horror|Five Nights at Freddy's 2
action|God of War: Ascension
shooter|Half-Life 2: Episode Two
shooter|Half-Life: Opposing Force
shooter|Halo: Reach
strategy|Hearts of Iron
sport|Need for Speed: Shift
platformer|New Super Mario Bros. Wii
strategy|OGame
rpg|Pokémon Emerald
shooter|Postal 2
action|Prototype
rpg|Ragnarok Online
strategy|Rise of Nations
puzzle|Sokoban
platformer|Sonic Adventure
adventure|Steins;Gate
platformer|Super Mario Maker
platformer|Super Mario Sunshine
sport|Tennis for Two
action|The Legend of Zelda: Skyward Sword
action|Tomb Raider II
other|osu!
action|Assassin's Creed Rogue
action|Batman: Arkham Origins
action|Beyond: Two Souls
shooter|BioShock 2
strategy|Command & Conquer: Red Alert
shooter|Contra
shooter|Duke Nukem 3D
sport|FIFA 13
sport|FIFA 17
rpg|Fable
rpg|Final Fantasy III
horror|Five Nights at Freddy's 3
shooter|Galaga
adventure|Grim Fandango
simulation|Kerbal Space Program
sport|Mario Kart: Double Dash
action|Metal Gear Solid 4: Guns of the Patriots
platformer|New Super Mario Bros.
other|Nintendogs
action|Prince of Persia: Warrior Within
action|Shadow of the Colossus
platformer|Sonic the Hedgehog 2
shooter|Splatoon
platformer|Spyro the Dragon
platformer|Super Mario 3D Land
platformer|Super Mario Galaxy 2
platformer|Super Smash Bros. Melee
sport|The Need for Speed
rpg|Tom Clancy's The Division
strategy|Warcraft II: Tides of Darkness
action|Watch Dogs 2
other|Wii Fit
simulation|American Truck Simulator
action|Assassin's Creed Syndicate
shooter|Battlefield Hardline
action|Bayonetta
shooter|Call of Duty: Modern Warfare
strategy|Command & Conquer
sport|Crash Team Racing
rpg|Deus Ex: Human Revolution
sport|FIFA 14
sport|FIFA 19
rpg|Fallout 76
rpg|Final Fantasy X-2
rpg|Final Fantasy XI
action|Hitman: Blood Money
strategy|Ikariam
action|Luigi's Mansion
action|Metal Gear Rising: Revengeance
action|Metal Gear Solid 2: Sons of Liberty
adventure|Minecraft: Story Mode
fighting|Mortal Kombat
sport|Need for Speed Payback
sport|Need for Speed: Hot Pursuit 2
sport|Need for Speed: Porsche Unleashed
rpg|Pokémon Crystal
rpg|Pokémon Legends: Arceus
action|Prince of Persia: The Two Thrones
sport|Pro Evolution Soccer 2011
shooter|Quake II
shooter|Quake III Arena
horror|Silent Hill 4: The Room
rpg|Star Wars: The Old Republic
platformer|Super Smash Bros.
fighting|Tekken 7
shooter|Unreal Tournament
action|Ōkami
other|Akinator
other|Arkanoid
rpg|Baldur's Gate II: Shadows of Amn
shooter|Call of Duty: Black Ops 4
platformer|Crash Bandicoot: Warped
action|Crysis 3
action|Devil May Cry
action|Devil May Cry 4
platformer|Donkey Kong 64
strategy|Europa Universalis III
sport|FIFA 07
sport|FIFA 10
rpg|Final Fantasy V
other|Friday Night Funkin'
action|Frogger
other|Fruit Ninja
action|God of War: Ghost of Sparta
sport|Gran Turismo 5
other|Guitar Hero
other|Habbo
platformer|Happy Wheels
action|Harry Potter and the Chamber of Secrets
strategy|Hearts of Iron III
horror|Hello Neighbor
action|Hitman 2: Silent Assassin
rpg|Lineage II
horror|Manhunt
rpg|MapleStory
shooter|Medal of Honor: Allied Assault
action|Metal Gear
sport|Need for Speed Heat
sport|Need for Speed II
sport|Need for Speed Rivals
sport|Need for Speed: Hot Pursuit
rpg|Paper Mario
rpg|Pokémon Platinum
action|Rust
rpg|S.T.A.L.K.E.R.: Clear Sky
horror|Silent Hill 3
simulation|SimCity 2000
fighting|Street Fighter II
platformer|Super Smash Bros. for Nintendo 3DS and Wii U
shooter|Team Fortress Classic
rpg|The Elder Scrolls Online
sport|Tux Racer
strategy|Victoria 3
strategy|Victoria II
shooter|Warframe
action|Wolfenstein: The New Order
strategy|Age of Empires II: The Conquerors
puzzle|Bad Piggies
shooter|Battlefield 1942
shooter|Battlefield 2042
shooter|Battlefield 2142
platformer|Bubble Bobble
shooter|Call of Duty: Warzone
strategy|Command & Conquer 3: Tiberium Wars
strategy|Command & Conquer: Red Alert 3
platformer|Crash Bandicoot 2: Cortex Strikes Back
rpg|Crusader Kings III
shooter|Crysis 2
rpg|Dark Souls II
horror|Dead Rising
platformer|Dinosaur Game
platformer|Donkey Kong Country
platformer|Donkey Kong Jr.
action|E.T. the Extra-Terrestrial
sport|EA SPORTS FC 24
horror|Fahrenheit
shooter|Gears of War 2
rpg|Guild Wars 2
rpg|Planescape: Torment
horror|Resident Evil – Code: Veronica
action|Rise of the Tomb Raider
horror|S.T.A.L.K.E.R.: Call of Pripyat
sport|Shift 2 Unleashed
strategy|Smite
platformer|Sonic the Hedgehog 3
platformer|Super Mario Land 2: 6 Golden Coins
rpg|Super Mario RPG
action|Super Metroid
adventure|Syberia
fighting|Tekken 6
horror|The Evil Within
action|The Legend of Zelda: Link's Awakening
rpg|The Legend of Zelda: The Minish Cap
adventure|The Secret of Monkey Island
action|Tomb Raider III
strategy|Total War: Shogun 2
sport|Wii Sports Resort
action|Yandere Simulator
other|eRepublik
action|slither.io
horror|American McGee's Alice
shooter|Battlefield: Bad Company
shooter|Borderlands
rpg|Borderlands 2
adventure|Colossal Cave Adventure
strategy|Cossacks: European Wars
sport|Crazy Taxi
strategy|Empire: Total War
horror|F.E.A.R.
sport|FIFA 11
sport|FIFA 12
sport|FIFA 15
action|For Honor
action|Harry Potter and the Order of the Phoenix
action|Hitman 3
action|Hitman: Absolution
rpg|Hytale
platformer|Metroid
shooter|Metroid Prime
rpg|Middle-earth: Shadow of Mordor
strategy|Napoleon: Total War
strategy|Neighbours from Hell
rpg|Neverwinter Nights
strategy|Plague Inc.
sport|Pro Evolution Soccer 2009
sport|Pro Evolution Soccer 2013
platformer|Rayman Legends
horror|Silent Hill: Origins
platformer|Sonic Adventure 2
platformer|Sonic the Hedgehog CD
platformer|Spyro 2: Ripto's Rage!
platformer|Super Mario World 2: Yoshi's Island
action|System Shock
rpg|The Elder Scrolls: Arena
horror|The Forest
action|The Legend of Zelda: Phantom Hourglass
action|The Simpsons: Hit & Run
action|Tom Clancy's Splinter Cell
action|Tom Clancy's Splinter Cell: Chaos Theory
action|Tomb Raider: Legend
strategy|Tribal Wars
other|1080° Snowboarding
sport|ARMA 3
simulation|Animal Crossing: Wild World
shooter|Battlefield Vietnam
shooter|Black Mesa
puzzle|Captain Toad: Treasure Tracker
rpg|Crisis Core: Final Fantasy VII
rpg|Demon's Souls
action|Devil May Cry 3: Dante's Awakening
horror|Dying Light
strategy|Europa Universalis
sport|Excitebike
shooter|Galaxian
shooter|Gears of War 3
rpg|Gothic
sport|Gran Turismo 2
shooter|Half-Life 2: Lost Coast
strategy|Halo Wars
action|Harry Potter and the Goblet of Fire
action|Hotline Miami
platformer|Ice Climber
action|Journey
shooter|Killzone
adventure|Life Is Strange: Before the Storm
rpg|Lineage
sport|Mario Kart: Super Circuit
other|Mario Party 10
simulation|Minecraft Earth
strategy|Mobile Legends: Bang Bang
rpg|Mount & Blade II: Bannerlord
platformer|New Super Mario Bros. 2
platformer|New Super Mario Bros. U
puzzle|OXO
action|Payday 2
sport|Pro Evolution Soccer 2010
sport|Pro Evolution Soccer 2012
sport|Pro Evolution Soccer 6
platformer|Rayman 2: The Great Escape
platformer|Rayman Origins
shooter|Resistance: Fall of Man
action|Sea of Thieves
simulation|SimCity
platformer|Sonic & Knuckles
action|Sonic Forces
platformer|Sonic Heroes
platformer|Sonic Mania
action|Spider-Man: Miles Morales
shooter|Star Wars Battlefront II
action|Star Wars: The Force Unleashed
other|Super Mario Party
fighting|Tekken 8
action|Tomb Raider: The Last Revelation
action|Untitled Goose Game
strategy|ARMA 2
strategy|Age of Empires IV
strategy|Age of Empires: The Rise of Rome
platformer|Alex Kidd in Miracle World
simulation|Animal Crossing
action|Another World
action|Assassin's Creed III: Liberation
action|Bayonetta 2
shooter|Brothers in Arms: Road to Hill 30
horror|Catherine
rpg|Chrono Cross
rpg|Destiny
rpg|Dirge of Cerberus: Final Fantasy VII
platformer|Doodle Jump
puzzle|Dr. Mario
strategy|Dune II
sport|Forza Motorsport 3
shooter|Halo 3: ODST
action|Harry Potter and the Prisoner of Azkaban
strategy|Kantai Collection
action|Lego City Undercover
puzzle|Machinarium
other|Mario Party
other|Mario Party 4
strategy|Medieval: Total War
platformer|Mega Man
rpg|Mount & Blade: Warband
puzzle|Ms. Pac-Man
sport|Need for Speed: High Stakes
sport|Need for Speed: No Limits
other|Nintendo Land
horror|Omori
action|Prototype 2
shooter|Ratchet & Clank
horror|Resident Evil Zero
action|Saints Row: The Third
shooter|Shadow the Hedgehog
strategy|Sid Meier's Alpha Centauri
platformer|Sonic Generations
platformer|Spyro: Year of the Dragon
shooter|Star Fox 64
strategy|Stronghold: Crusader
platformer|Super Mario All-Stars
platformer|Super Mario Maker 2
rpg|Super Paper Mario
platformer|Super Princess Peach
fighting|Tekken
fighting|Tekken 2
fighting|Tekken 5
adventure|The Curse of Monkey Island
simulation|The Sims 2: Bon Voyage
simulation|The Sims 2: Nightlife
simulation|The Sims 2: University
action|Thief II
action|Tomb Raider: Anniversary
action|Tomb Raider: The Angel of Darkness
action|Tomb Raider: Underworld
action|Watch Dogs: Legion
other|Wii Play
puzzle|World of Goo
rpg|World of Warcraft: The Burning Crusade
other|World of Warships
sport|2010 FIFA World Cup South Africa
simulation|Animal Crossing: New Leaf
action|Assassin's Creed: Altaïr's Chronicles
horror|Baldi's Basics in Education and Learning
platformer|Banjo-Kazooie
shooter|Battlefield 2: Modern Combat
sport|Big Rigs: Over the Road Racing
shooter|Counter-Strike Online
platformer|Crash Bandicoot 4: It's About Time
strategy|Crusader Kings
puzzle|Cut the Rope
action|Dig Dug
platformer|Donkey Kong Country 2: Diddy's Kong Quest
shooter|Duke Nukem Forever
simulation|Dwarf Fortress
horror|Dying Light 2 Stay Human
strategy|Europa Universalis II
rpg|EverQuest
rpg|Fable II
sport|Gran Turismo 3: A-Spec
sport|Gran Turismo Sport
action|Harry Potter and the Half-Blood Prince
strategy|Hearts of Iron II
strategy|Heroes of Newerth
fighting|Injustice: Gods Among Us
shooter|Just Cause 2
shooter|Killzone 3
action|Life Is Strange 2
rpg|Mario & Luigi: Partners in Time
rpg|Mario & Luigi: Superstar Saga
shooter|Medal of Honor
shooter|Medal of Honor: Airborne
simulation|Microsoft Flight Simulator
fighting|Mortal Kombat: Deception
simulation|MySims
horror|Outlast 2
shooter|Paladins: Champions of the Realm
action|Palworld
rpg|Paper Mario: The Thousand-Year Door
sport|Pro Evolution Soccer 2014
platformer|Psychonauts
sport|Rage
platformer|Rayman
platformer|Rayman 3: Hoodlum Havoc
shooter|Resident Evil: The Umbrella Chronicles
action|Saints Row
strategy|Shogun: Total War
horror|Silent Hill: Downpour
horror|Silent Hill: Homecoming
horror|Silent Hill: Shattered Memories
rpg|Silkroad Online
shooter|Splatoon 2
shooter|Star Wars Jedi Knight: Jedi Academy
fighting|Street Fighter
fighting|Street Fighter IV
adventure|Syberia II
fighting|Tekken Tag Tournament 2
action|The Legend of Zelda: Spirit Tracks
rpg|The Lord of the Rings Online
action|The Simpsons Game
rpg|The World Ends with You
rpg|Titan Quest
rpg|To the Moon
rpg|Ultima Online
shooter|Unreal
platformer|VVVVVV
strategy|Victoria: An Empire Under the Sun
rpg|World of Warplanes
simulation|X-Plane
action|A Plague Tale: Innocence
action|Assassin's Creed: Bloodlines
shooter|Battle City
sport|BeamNG.drive
action|Breakout
shooter|Brothers in Arms: Hell's Highway
shooter|Bulletstorm
sport|Burnout Paradise
shooter|Call of Duty: Finest Hour
shooter|Cave Story
strategy|Command & Conquer: Tiberian Sun
shooter|Computer Space
platformer|Conker's Bad Fur Day
platformer|Crash Twinsanity
adventure|Day of the Tentacle
horror|Dead Rising 2
horror|Dead Space 2
rpg|Deus Ex: Mankind Divided
rpg|Dragon Age II
shooter|Driver 3
rpg|Escape from Tarkov
sport|FIFA 06
sport|FIFA 97
sport|FIFA: Road to World Cup 98
rpg|Fable III
simulation|Fallout Shelter
shooter|Far Cry New Dawn
rpg|Final Fantasy Type-0
horror|Five Nights at Freddy's: Sister Location
sport|Forza Motorsport
other|Guitar Hero III: Legends of Rock
strategy|Heroes of the Storm
rpg|Icewind Dale
action|Ico
adventure|Indiana Jones and the Fate of Atlantis
rpg|Jade Empire
shooter|Killzone 2
rpg|Kingdom Hearts: Chain of Memories
platformer|Kirby's Adventure
strategy|League of Legends: Wild Rift
action|Luigi's Mansion 3
action|Luigi's Mansion: Dark Moon
rpg|Mario & Luigi: Bowser's Inside Story
sport|Mario Kart World
other|Mario Party 3
other|Mario Party 8
action|Mega Man 2
strategy|Minecraft Legends
adventure|Monkey Island 2: LeChuck's Revenge
fighting|Mortal Kombat 3
fighting|Mortal Kombat 4
shooter|Payday: The Heist
shooter|Pokémon Snap
strategy|Pokémon Stadium
sport|Pro Evolution Soccer 2015
sport|Pro Evolution Soccer 2016
shooter|Quake 4
simulation|RollerCoaster Tycoon
shooter|Scarface: The World Is Yours
simulation|SimCity BuildIt
shooter|Sniper Elite V2
shooter|Star Citizen
rpg|Star Wars Knights of the Old Republic II: The Sith Lords
fighting|Street Fighter V
platformer|Super Mario Bros. Wonder
fighting|Tekken 4
sport|The Crew
rpg|The Outer Worlds
simulation|The Sims 2: Open for Business
simulation|The Sims 2: Pets
simulation|The Sims 2: Seasons
simulation|The Sims 3: World Adventures
action|Thief
action|Thief: The Dark Project
action|Tom Clancy's Splinter Cell: Blacklist
action|Tom Clancy's Splinter Cell: Conviction
action|Tom Clancy's Splinter Cell: Pandora Tomorrow
action|Tomb Raider: Chronicles
strategy|Total War: Rome II
strategy|Tropico
shooter|Wolfenstein: Enemy Territory
rpg|Wuthering Waves
rpg|Xenoblade Chronicles
simulation|Zoo Tycoon 2
puzzle|Zuma
other|1-2-Switch
shooter|Alien Swarm
puzzle|Angry Birds 2
action|Ark: Survival Evolved
action|Assassin's Creed II: Discovery
shooter|Battlefield 1943
action|Braid
shooter|Call of Duty: Modern Warfare III
action|Castlevania
platformer|Crash Bandicoot: The Wrath of Cortex
shooter|Dead Space 3
platformer|Donkey Kong Country 3: Dixie Kong's Double Trouble!
rpg|Dragon Quest
action|Driver: San Francisco
sport|FIFA Soccer 95
sport|FIFA Soccer 96
action|Far Cry 3: Blood Dragon
rpg|Final Fantasy XIII-2
fighting|Final Fight
action|Flower
sport|Forza Horizon 5
sport|Forza Motorsport 4
shooter|Freedom Fighters
rpg|Gothic 3
shooter|Half-Life: Decay
shooter|Halo 5: Guardians
strategy|Heroes of Might and Magic IV
shooter|Homefront
shooter|Kane & Lynch: Dead Men
rpg|Kingdom Hearts 3D: Dream Drop Distance
rpg|Kingdom Hearts: Birth by Sleep
platformer|Kirby's Dream Land
action|Lego Marvel Super Heroes
adventure|Life Is Strange: True Colors
platformer|LittleBigPlanet 2
action|Mafia: Definitive Edition
adventure|Maniac Mansion
sport|Mario & Sonic at the Olympic Games
rpg|Mass Effect: Andromeda
shooter|Medal of Honor: Frontline
shooter|Medal of Honor: Pacific Assault
rpg|Middle-earth: Shadow of War
sport|Need for Speed: Nitro
other|Neopets
rpg|NieR
platformer|Oddworld: Abe's Oddysee
simulation|Planet Coaster
simulation|Planet Zoo
fighting|Pokkén Tournament
rpg|Pokémon Colosseum
platformer|Prince of Persia 2: The Shadow and the Flame
simulation|Prison Architect
sport|Pro Evolution Soccer 2008
sport|Pro Evolution Soccer 2017
sport|Re-Volt
simulation|RollerCoaster Tycoon 3
horror|SCP - Containment Breach
action|Saints Row IV
strategy|Sid Meier's Colonization
platformer|Sonic 3D Blast
platformer|Sonic Advance
platformer|Sonic Unleashed
shooter|Spec Ops: The Line
action|The Godfather
action|The Legend of Zelda: A Link Between Worlds
strategy|The Lord of the Rings: The Battle for Middle-earth II
rpg|The Sims Medieval
strategy|Tom Clancy's EndWar
strategy|Total War: Three Kingdoms
action|Uncharted: The Lost Legacy
shooter|Unreal Tournament 3
shooter|Wolfenstein: The Old Blood
strategy|World in Conflict
rpg|Xenogears
shooter|007: Quantum of Solace
shooter|24: The Game
strategy|Age of Empires III: The WarChiefs
horror|Alone in the Dark
rpg|Angry Birds Epic
simulation|Animal Crossing: City Folk
rpg|Arcanum: Of Steamworks and Magick Obscura
platformer|Balloon Fight
shooter|Battlefield Play4Free
horror|Bendy and the Ink Machine
action|Beyond Good & Evil
rpg|Black Desert
puzzle|Brain Age: Train Your Brain in Minutes a Day!
simulation|City Life
sport|Command & Conquer: Renegade
shooter|Crossfire
shooter|Crysis Warhead
shooter|Daikatana
rpg|Darkest Dungeon
action|Darksiders
rpg|Diablo II: Lord of Destruction
sport|Diddy Kong Racing
platformer|Duke Nukem
rpg|Dungeon Siege
strategy|Empire Earth II
sport|FIFA Football 2004
platformer|Fez
sport|Forza Horizon 3
sport|Forza Motorsport 7
adventure|Full Throttle
simulation|Game Dev Tycoon
shooter|Gears of War 4
sport|Gran Turismo 6
horror|Granny
strategy|Halo Wars 2
action|Hyrule Warriors
action|InFamous 2
fighting|Injustice 2
platformer|Jak and Daxter: The Precursor Legacy
rpg|Kingdom Hearts 358/2 Days
action|Lego Star Wars: The Video Game
platformer|LocoRoco
sport|Mario & Sonic at the Olympic Winter Games
rpg|Mario + Rabbids Kingdom Battle
other|Mario Party 2
other|Mario Party 9
shooter|Medal of Honor: Rising Sun
shooter|Medal of Honor: Underground
shooter|Medal of Honor: Vanguard
action|Metal Gear Solid: Peace Walker
simulation|Microsoft Flight Simulator X
fighting|Mortal Kombat vs. DC Universe
rpg|Mother 3
rpg|Neverwinter Nights 2
shooter|PUBG Mobile
rpg|Paper Mario: Color Splash
strategy|Pharaoh
adventure|Phoenix Wright: Ace Attorney – Justice for All
strategy|Pikmin
action|Quantum Break
platformer|Ratchet & Clank Future: Tools of Destruction
shooter|Ratchet & Clank: Up Your Arsenal
action|Remember Me
horror|Resident Evil: Revelations
horror|Resident Evil: Revelations 2
shooter|Resident Evil: The Darkside Chronicles
adventure|Riven
simulation|RollerCoaster Tycoon 2
rpg|Shenmue
simulation|SimCity Societies
simulation|SimEarth
horror|Slender: The Eight Pages
shooter|Soldier of Fortune
strategy|Solitaire
sport|Sonic & Sega All-Stars Racing
sport|Sonic Riders
shooter|Star Wars Jedi Knight II: Jedi Outcast
fighting|Street Fighter X Tekken
action|Suicide Squad: Kill The Justice League
horror|System Shock 2
rpg|Tales of Symphonia
shooter|Tanki Online
action|The Last Guardian
adventure|The Longest Journey
shooter|The Operative: No One Lives Forever
action|The Order: 1886
strategy|The Sims 2: FreeTime
simulation|The Sims 3: Late Night
strategy|Total War: Attila
simulation|Tropico 3
simulation|Tropico 4
simulation|Tropico 5
horror|Ultimate Custom Night
shooter|Unreal Tournament 2004
rpg|Vampyr
strategy|Warhammer 40,000: Dawn of War
strategy|Warzone 2100
puzzle|Wrecking Crew
rpg|Xenoblade Chronicles X
sport|eFootball
sport|2006 FIFA World Cup
simulation|Ace Combat 3
simulation|Ace Combat 7: Skies Unknown
strategy|Age of Empires Online
strategy|Age of Mythology: The Titans
rpg|Aion
puzzle|Angry Birds Space
strategy|Anno 2070
rpg|Anthem
action|Avatar: The Last Airbender
puzzle|Baba Is You
rpg|Back to the Future: The Game
puzzle|Bejeweled
rpg|Blue Archive
shooter|Brink
other|Chess Titans
strategy|Command & Conquer 4: Tiberian Twilight
strategy|Command & Conquer: Yuri's Revenge
action|Control
other|Crash Bash
action|Devil May Cry 2
horror|Dino Crisis
strategy|Dinosaur King
platformer|Donkey Kong Country Returns
platformer|Donkey Kong Country: Tropical Freeze
shooter|Doom 64
fighting|Double Dragon
strategy|Empire Earth III
sport|F1 2010
rpg|FNaF World
horror|Five Nights at Freddy's: Security Breach
sport|Forza Motorsport 2
horror|Freddy Fazbear's Pizzeria Simulator
other|FreeCell
strategy|FreeCol
shooter|Gears of War: Judgment
platformer|Getting Over It with Bennett Foddy
shooter|Half-Life 2: Deathmatch
simulation|Harvest Moon
simulation|Harvest Moon: Back to Nature
action|Heavenly Sword
shooter|Hexen: Beyond Heretic
action|Infamous: Second Son
horror|Killing Floor
shooter|Killzone: Shadow Fall
action|Legacy of Kain: Soul Reaver
action|Lego Batman: The Videogame
action|Little Big Adventure
platformer|Lode Runner
sport|Mario & Sonic at the Sochi 2014 Olympic Winter Games
other|Mario Party 5
other|Mario Party 7
shooter|Marvel Rivals
shooter|Medal of Honor: European Assault
action|MediEvil
platformer|Mega Man 3
action|Metal Gear Solid V: Ground Zeroes
shooter|Metroid Prime 3: Corruption
sport|Midtown Madness
fighting|Mortal Kombat: Armageddon
fighting|Mortal Kombat: Deadly Alliance
sport|MotorStorm
simulation|NationStates
action|Ori and the Blind Forest
adventure|Phoenix Wright: Ace Attorney – Trials and Tribulations
other|PlayStation Home
strategy|Pokémon Stadium 2
other|Pou
sport|Pro Evolution Soccer
sport|Pro Evolution Soccer 2018
sport|Pro Evolution Soccer 5
shooter|Ratchet & Clank: Going Commando
platformer|Ratchet & Clank: Size Matters
action|Resident Evil Outbreak
action|Ryse: Son of Rome
action|Saints Row 2
rpg|Secret of Mana
horror|Siren
action|Sniper Elite 4
platformer|Sonic Colors
sport|Sonic Riders: Zero Gravity
fighting|Streets of Rage
fighting|Streets of Rage 2
action|The Legend of Zelda: Four Swords Adventures
action|The Lord of the Rings: The Return of the King
platformer|The Lost Vikings
horror|The Outlast Trials
simulation|The Sims 3: Ambitions
shooter|Tom Clancy's Ghost Recon Advanced Warfighter
shooter|Tom Clancy's Ghost Recon Wildlands
simulation|Tom Clancy's H.A.W.X
simulation|Tomodachi Life
other|Tony Hawk's Pro Skater 2
platformer|Transformice
platformer|Unravel
adventure|Valiant Hearts: The Great War
platformer|Wario Land: Super Mario Land 3
other|Wii Music
rpg|Xenoblade Chronicles 2
rpg|Yakuza 0
rpg|Zenless Zone Zero
shooter|ZombiU
simulation|Zoo Tycoon
sport|eFootball PES 2020
sport|2014 FIFA World Cup Brazil
shooter|ARMA: Armed Assault
action|Adventure
strategy|Age of Empires III: The Asian Dynasties
simulation|Air Combat
strategy|Anno 1404
strategy|Banished
platformer|Battletoads
other|Beat Saber
shooter|Blood
platformer|Boulder Dash
rpg|Cabal Online
shooter|Call of Duty 2: Big Red One
sport|Carmageddon
action|Castle Wolfenstein
platformer|Castlevania: Aria of Sorrow
shooter|Centipede
simulation|Cities XL
strategy|Civilization IV: Beyond the Sword
strategy|Civilization IV: Warlords
strategy|Cossacks II: Napoleonic Wars
platformer|Croc: Legend of the Gobbos
action|Darksiders II
shooter|Defender
adventure|Detective Pikachu
action|Don't Starve
shooter|Donkey Kong 3
platformer|Donkey Kong Jungle Beat
rpg|Dragon Quest VIII
other|Driver
sport|Driver: Parallel Lines
strategy|Dungeon Keeper
horror|F.E.A.R. 2: Project Origin
sport|FIFA 99
sport|FIFA Football 2003
sport|FIFA Football 2005
platformer|Flashback
sport|Forza Motorsport 6
other|Guitar Hero World Tour
strategy|Gwent: The Witcher Card Game
shooter|Harry Potter and the Deathly Hallows – Part 1
rpg|Harry Potter: Wizards Unite
simulation|Harvest Moon 64
rpg|Hatsune Miku: Colorful Stage!
shooter|Hong Kong 97
strategy|Honor of Kings
action|InFamous
shooter|Just Cause
action|Kid Icarus
adventure|Kinect Adventures!
platformer|Kirby 64: The Crystal Shards
other|Klondike
action|Lara Croft and the Guardian of Light
action|Lego Batman 2: DC Super Heroes
action|Lego Harry Potter: Years 1–4
sport|Live for Speed
fighting|M.U.G.E.N
sport|Mario & Sonic at the London 2012 Olympic Games
rpg|Mario Kart Tour
other|Mario Party 6
sport|Mario Power Tennis
action|Mega Man 4
platformer|Metroid II: Return of Samus
action|Metroid Prime 2: Echoes
other|Michael Jackson: The Experience
sport|Midnight Club 3: DUB Edition
shooter|Missile Command
shooter|Naraka: Bladepoint
action|Oni
shooter|Operation Flashpoint: Cold War Crisis
simulation|Orbiter
simulation|Overcooked
rpg|Paper Mario: The Origami King
platformer|Pepsiman
horror|Phantasmagoria
strategy|Pikmin 3
rpg|Pillars of Eternity
other|Pokémon Pinball
rpg|Pokémon XD: Gale of Darkness
platformer|Popeye
strategy|Populous: The Beginning
shooter|Postal
action|Prince of Persia: The Forgotten Sands
sport|Pro Evolution Soccer 2
sport|Pro Evolution Soccer 3
sport|Pro Evolution Soccer 4
sport|Project CARS
shooter|Project I.G.I.
platformer|Q*bert
strategy|R.U.S.E.
platformer|Ratchet & Clank Future: A Crack in Time
action|Ratchet & Clank: Rift Apart
other|Rayman Raving Rabbids
rpg|Revelations: Persona
action|Rogue
adventure|Sky: Children of the Light
action|Snake
action|Sniper Elite III
platformer|Sonic Advance 2
fighting|Sonic Battle
action|Sonic Lost World
sport|Sonic R
action|Sonic Rivals 2
action|Sonic and the Black Knight
action|Sonic the Hedgehog Spinball
action|Spartan: Total Warrior
shooter|Star Fox
strategy|StarCraft II: Heart of the Swarm
sport|Steep
other|StepMania
shooter|Super Contra
strategy|Surviving Mars
adventure|Tales of Monkey Island
fighting|Tekken Tag Tournament
platformer|Temple Run 2
strategy|The Lord of the Rings: The Battle for Middle-earth
simulation|The Sims 3: Pets
adventure|The Walking Dead: Season Two
rpg|Torchlight
strategy|Total Annihilation
platformer|Toy Story 2: Buzz Lightyear to the Rescue
shooter|Tremulous
fighting|Ultimate Mortal Kombat 3
shooter|Urban Terror
rpg|Vagrant Story
rpg|Vampire: The Masquerade – Bloodlines
sport|WWE '12
other|WarioWare: Smooth Moves
strategy|Worms
action|Yakuza
platformer|Yoshi's Story
platformer|Yoshi's Woolly World
sport|10-Yard Fight
shooter|1943: The Battle of Midway
action|A Hat in Time
simulation|Ace Combat 6: Fires of Liberation
simulation|Ace Combat Zero: The Belkan War
strategy|Age of Empires II: Definitive Edition
rpg|Alpha Protocol
strategy|Anno 1800
adventure|Apollo Justice: Ace Attorney
fighting|Arms
rpg|Arx Fatalis
platformer|Astro's Playroom
action|Avatar: The Last Airbender – The Burning Earth
rpg|Azur Lane
rpg|Bastion
strategy|Black & White
rpg|Blue Dragon
fighting|Brawlhalla
action|Brütal Legend
sport|Burnout 3: Takedown
shooter|Call of Duty: World at War – Final Fronts
platformer|Castlevania: Dawn of Sorrow
simulation|Cities in Motion
strategy|Civilization IV: Colonization
strategy|Civilization V: Brave New World
puzzle|Cloud
rpg|Cookie Run: Kingdom
sport|Crash Nitro Kart
sport|Crash Tag Team Racing
platformer|Crash of the Titans
sport|Daytona USA
horror|Dead Island 2
rpg|Dead Island: Riptide
shooter|Deadpool
rpg|Diablo: Hellfire
action|Disney Infinity
other|Dofus
strategy|Dune 2000
platformer|Earthworm Jim
action|Enter the Matrix
adventure|Escape from Monkey Island
rpg|Eternal Sonata
horror|F.E.A.R. 3
horror|Fatal Frame
horror|Fatal Frame II: Crimson Butterfly
rpg|Fire Emblem: Shadow Dragon and the Blade of Light
horror|Five Nights at Freddy's: Help Wanted
shooter|Gears 5
other|Guitar Hero II
puzzle|Helltaker
action|I Am Alive
rpg|Icewind Dale II
rpg|Inazuma Eleven
action|Iron Man
sport|Jak X: Combat Racing
action|James Cameron's Avatar: The Game
platformer|Jazz Jackrabbit 2
platformer|Joust
rpg|King's Bounty
puzzle|Kingdom Hearts Coded
platformer|Kirby's Dream Land 2
platformer|Kirby's Dream Land 3
strategy|Knights of Honor
other|Magicka
sport|Marble Madness
other|Mario Party DS
other|Mario Party: Island Tour
sport|Mario Strikers Charged
strategy|Master of Orion
action|Mega Man 5
action|Mega Man 6
action|Mega Man 9
platformer|Mega Man X
action|Metal Gear Survive
platformer|Metroid Fusion
action|Metroid: Other M
sport|Midnight Club: Los Angeles
rpg|Monster Strike
puzzle|Monument Valley
action|Mortal Kombat Mythologies: Sub-Zero
fighting|Mortal Kombat Trilogy
action|Mortal Kombat: Shaolin Monks
horror|Murdered: Soul Suspect
adventure|Myst V: End of Ages
adventure|Mystery House
simulation|Night in the Woods
action|Overlord
rpg|Paper Mario: Sticker Star
action|Paperboy
rpg|Phantasy Star
rpg|Phantasy Star Online
strategy|Plants vs. Zombies: Garden Warfare
fighting|PlayStation All-Stars Battle Royale
rpg|Pokémon Battle Revolution
strategy|Populous
action|Prince of Persia 3D
puzzle|Purble Place
action|Qix
sport|R4: Ridge Racer Type 4
platformer|Ratchet & Clank Future: Quest for Booty
shooter|Ratchet: Deadlocked
shooter|Resident Evil: Operation Raccoon City
shooter|Resistance 2
sport|Rockstar Games presents Table Tennis
adventure|Sam & Max Hit the Road
horror|Scorn
simulation|SimTower
horror|Slender: The Arrival
action|Slime Rancher
adventure|Snatcher
shooter|Soldat
sport|Sonic Rivals
platformer|Sonic Rush
action|Sonic and the Secret Rings
platformer|Sonic the Hedgehog 4: Episode I
fighting|Soulcalibur II
fighting|Soulcalibur III
fighting|Soulcalibur IV
strategy|Star Wars: Empire at War
action|Star Wars: The Force Unleashed II
fighting|Street Fighter Alpha
strategy|Teamfight Tactics
adventure|The Awesome Adventures of Captain Spirit
adventure|The Dig
action|The Godfather II
action|The Legend of Zelda: Tri Force Heroes
action|The Lord of the Rings: Gollum
simulation|The Movies
adventure|The Neverhood
simulation|The Oregon Trail
action|The Saboteur
strategy|The Settlers II
simulation|The Sims 3: Generations
simulation|The Sims: Hot Date
action|The Warriors
action|Tom Clancy's Splinter Cell: Double Agent
sport|Tony Hawk's Pro Skater
simulation|Tropico 6
action|Uncharted: Golden Abyss
simulation|Valheim
rpg|Valkyria Chronicles
shooter|Vietcong
simulation|Viva Piñata
rpg|War Rock
platformer|Wario Land 4
platformer|Wario Land II
puzzle|Where's My Water?
other|Wii Party
action|Wolfenstein: Youngblood
action|Wolverine
strategy|Worms Armageddon
strategy|Worms World Party
strategy|XCOM: Enemy Unknown
fighting|Yie Ar Kung-Fu
action|Yooka-Laylee
shooter|007 Legends
simulation|Ace Combat 2
strategy|Advance Wars
other|Age of Conan
shooter|Army of Two
simulation|Astroneer
action|Avengers
horror|Back 4 Blood
action|Banjo-Kazooie: Nuts & Bolts
action|Banjo-Tooie
action|Bayonetta 3
adventure|Beneath a Steel Sky
other|Bertie the Brain
action|Blackthorne
sport|Blur
rpg|Borderlands: The Pre-Sequel
shooter|Brothers in Arms: Earned in Blood
shooter|Call of Duty: Modern Warfare Remastered
platformer|Chip 'n Dale Rescue Rangers
platformer|Circus Charlie
strategy|Civilization Revolution
horror|Clock Tower
shooter|Combat Arms
fighting|Comix Zone
strategy|Company of Heroes 2
action|Crossy Road
horror|Dead Rising 3
fighting|Dead or Alive
strategy|Desperados: Wanted Dead or Alive
rpg|Deus Ex: Invisible War
rpg|Dissidia Final Fantasy
rpg|Dragon Quest III
rpg|Dragon Quest IX
rpg|Dragon Quest VI
rpg|Dragon Quest VII
adventure|Dreamfall: The Longest Journey
sport|Driveclub
other|Driver 2
platformer|DuckTales
simulation|Elite Dangerous
sport|F-Zero
sport|F1 2020
sport|FIFA 2000
rpg|Fallout Tactics: Brotherhood of Steel
shooter|Far Cry Instincts
rpg|Final Fantasy Crystal Chronicles
rpg|Final Fantasy XIV: A Realm Reborn
sport|FlatOut 2
other|Flyff
action|GhostWire: Tokyo
platformer|Ghosts 'n Goblins
rpg|Grandia
simulation|Grounded
other|Guitar Hero: Metallica
horror|Haunting Ground
action|Hi-Fi Rush
sport|Hill Climb Racing
simulation|InZOI
action|Indiana Jones and the Emperor's Tomb
adventure|Indiana Jones and the Last Crusade: The Graphic Adventure
shooter|James Bond 007: Nightfire
platformer|Jazz Jackrabbit
rpg|Jump Force
strategy|Jurassic Park: Operation Genesis
other|Just Dance 2018
puzzle|Katamari Damacy
shooter|Killer7
platformer|Kirby Super Star
action|Lego Indiana Jones: The Original Adventures
action|Lego Pirates of the Caribbean
action|Lego Star Wars: The Complete Saga
shooter|Lost Planet: Extreme Condition
sport|Mario Kart Live: Home Circuit
action|Mega Man 8
shooter|Metal Slug
rpg|Metin2
fighting|Michael Jackson's Moonwalker
sport|Midnight Club II
rpg|Might and Magic Book One: The Secret of the Inner Sanctum
rpg|Might and Magic VI: The Mandate of Heaven
platformer|Nights into Dreams
other|Nimrod
sport|Nintendo World Cup
rpg|Nioh
action|No More Heroes
shooter|OpenArena
sport|Out Run
other|PaRappa the Rapper
strategy|Pikmin 2
strategy|Pokémon Unite
shooter|Postal III
shooter|Prey
sport|Pro Evolution Soccer 2019
puzzle|Professor Layton and the Curious Village
puzzle|Puzzle Bobble
shooter|R-Type
action|Resident Evil Outbreak: File 2
shooter|Resident Evil: The Mercenaries 3D
platformer|Rush'n Attack
shooter|SWAT 4
simulation|Sid Meier's Railroads!
shooter|Singularity
rpg|Skull and Bones
platformer|Sly 3: Honor Among Thieves
shooter|Sniper: Ghost Warrior
sport|Sonic & All-Stars Racing Transformed
platformer|Sonic Advance 3
platformer|Sonic Chaos
sport|Sonic Drift
fighting|Soul Edge
platformer|Spider-Man: Shattered Dimensions
shooter|Splatoon 3
rpg|Star Trek Online
fighting|Street Fighter 6
strategy|Stronghold 2
puzzle|Super Bomberman R
sport|Super Mario Strikers
platformer|Tails Adventure
horror|The Callisto Protocol
sport|The Crew 2
shooter|The House of the Dead 2
action|The Legend of Spyro: Dawn of the Dragon
simulation|The Sims 2: Apartment Life
simulation|The Sims FreePlay
simulation|The Sims: Livin' Large
shooter|Tom Clancy's Ghost Recon Breakpoint
shooter|Tom Clancy's Rainbow Six: Vegas 2
action|Tom Clancy's The Division 2
sport|Tony Hawk's Pro Skater 3
strategy|Total War: Warhammer
horror|Unturned
sport|V-Rally
platformer|Vampire Killer
sport|WWE 2K16
platformer|Wario Land 3
other|WarioWare, Inc.: Mega Microgames!
action|WarioWare: Touched!
shooter|Warsow
other|Wii Chess
other|Wplace
shooter|Xevious
shooter|Zero Wing
simulation|Ace Combat 5: The Unsung War
rpg|ActRaiser
horror|Alan Wake's American Nightmare
horror|Alone in the Dark 2
horror|Alone in the Dark: The New Nightmare
fighting|Altered Beast
other|Amagami
sport|Angry Birds Go!
rpg|Animal Crossing: Pocket Camp
sport|Antarctic Adventure
platformer|Aquaria
other|Arena of Valor
action|Batman Begins
rpg|Before Crisis: Final Fantasy VII
action|Ben 10: Protector of Earth
shooter|Broforce
platformer|Bugs Bunny: Lost in Time
sport|Burnout
shooter|Call of Juarez
shooter|Call of Juarez: Bound in Blood
sport|Cars 2
fighting|Castle Crashers
action|Castlevania: Lords of Shadow 2
simulation|Cathode ray tube amusement device
rpg|Child of Light
simulation|CivCity: Rome
platformer|Claw
strategy|Command & Conquer 3: Kane's Wrath
action|Crackdown
platformer|Crash: Mind over Mutant
sport|Crazyracing Kartrider
strategy|DEFCON
action|Dante's Inferno
platformer|Daxter
fighting|Dead or Alive 4
shooter|Deep Rock Galactic
shooter|Descent
horror|Detention
simulation|Digital Combat Simulator
action|Dino Crisis 2
rpg|Dragon Quest II
rpg|Dragon Quest V
action|Enslaved: Odyssey to the West
rpg|EverQuest II
sport|Everybody's Golf 5
sport|FIFA 2001
strategy|FTL: Faster Than Light
rpg|Final Fantasy Mystic Quest
rpg|Final Fantasy Tactics Advance
puzzle|Foldit
strategy|Forge of Empires
shooter|Fortnite Save the World
simulation|Freelancer
other|Frets on Fire
shooter|From Russia with Love
puzzle|Ghost Trick: Phantom Detective
action|God Hand
action|God of War: Betrayal
simulation|Gone Home
rpg|Gotham Knights
shooter|Gradius
action|Gravity Rush
sport|Hang-On
simulation|Harvest Moon: Friends of Mineral Town
shooter|Heroes & Generals
rpg|Honkai Impact 3rd
adventure|Hotel Dusk: Room 215
puzzle|Hotel Mario
action|Hotline Miami 2: Wrong Number
shooter|Ikaruga
simulation|Immortal Cities: Children of the Nile
strategy|Imperator: Rome
action|Indiana Jones and the Infernal Machine
platformer|Jak 3
platformer|Jak II
shooter|James Bond 007: Everything or Nothing
platformer|Jetpack Joyride
other|Just Dance 4
shooter|Kane & Lynch 2: Dog Days
puzzle|Keep Talking and Nobody Explodes
platformer|Kirby & the Amazing Mirror
action|Kirby Star Allies
platformer|Kirby and the Forgotten Land
platformer|Kirby's Epic Yarn
platformer|Kirby's Return to Dream Land
fighting|Kung-Fu Master
rpg|Legend of Mana
action|Lego Star Wars: The Force Awakens
action|Lego Star Wars: The Skywalker Saga
rpg|Lightning Returns: Final Fantasy XIII
platformer|LittleBigPlanet 3
rpg|Lost Odyssey
action|Lost: Via Domus
action|Madagascar
rpg|Mario & Luigi: Dream Team
sport|Mario Tennis Aces
fighting|Marvel vs. Capcom 3: Fate of Two Worlds
shooter|Medal of Honor: Infiltrator
action|Mega Man 10
platformer|Mega Man 7
action|Mega Man X4
action|Metal Gear Solid: Portable Ops
shooter|Metroid Prime Hunters
platformer|Metroid: Zero Mission
strategy|Might & Magic Heroes VI
shooter|Modern Combat 5: Blackout
action|Mortal Kombat: Special Forces
rpg|Mu Online
strategy|Neighbours from Hell 2: On Vacation
platformer|Ninja Gaiden
other|Nintendo Labo
puzzle|Peggle
shooter|Perfect Dark
rpg|Phantasy Star II
rpg|Pokémon Ranger
rpg|Pokémon Ranger: Shadows of Almia
sport|Pole Position
action|Pooyan
shooter|Quake Live
simulation|Raft
action|Rage 2
rpg|Raid: Shadow Legends
platformer|Rain World
shooter|Red Orchestra: Ostfront 41–45
shooter|Red Steel
shooter|Resistance 3
sport|Ridge Racer
rpg|Risen
sport|Road Fighter
strategy|Robin Hood: The Legend of Sherwood
fighting|Samurai Shodown
platformer|Secret Agent Clank
platformer|Shinobi
simulation|Simutrans
rpg|Skylanders: Spyro's Adventure
action|Sly Cooper and the Thievius Raccoonus
shooter|Sniper Elite
rpg|Sonic Chronicles: The Dark Brotherhood
sport|Sonic Free Riders
fighting|Sonic the Fighters
horror|Sons of the Forest
fighting|Soulcalibur VI
fighting|Spider-Man 2: Enter: Electro
action|Spider-Man 3
action|Spider-Man: Friend or Foe
platformer|Spider-Man: Web of Shadows
platformer|Spyro Reignited Trilogy
other|Squad Busters
strategy|Star Trek
sport|Star Wars Episode I: Racer
shooter|Star Wars: Dark Forces
fighting|Street Fighter III
fighting|Streets of Rage 3
fighting|Streets of Rage 4
shooter|Sunset Riders
fighting|Super Street Fighter II: The New Challengers
shooter|Superhot
horror|Sweet Home
rpg|TERA
rpg|Tales of the Abyss
fighting|Teenage Mutant Ninja Turtles
shooter|Teeworlds
fighting|Tekken 5: Dark Resurrection
sport|Tennis
shooter|The Chronicles of Riddick: Escape from Butcher Bay
rpg|The Elder Scrolls IV: Shivering Isles
strategy|The Escapists
rpg|The Nomad Soul
simulation|The Sims 3: Seasons
simulation|The Sims 3: Showtime
other|The Sims Online
simulation|The Sims: Unleashed
puzzle|The Talos Principle
shooter|The Thing
rpg|Tibia
shooter|Tom Clancy's Ghost Recon: Future Soldier
shooter|Tom Clancy's Rainbow Six Extraction
simulation|Tomodachi Life: Living the Dream
rpg|Top Eleven Football Manager
shooter|Total Overdose
simulation|Tropico 2: Pirate Cove
rpg|Ultima I: The First Age of Darkness
action|Ultimate Spider-Man
shooter|Umbrella Corps
shooter|Unreal II: The Awakening
strategy|Vainglory
shooter|Vanquish
shooter|Virtua Cop
sport|WWE '13
sport|WWE 2K17
fighting|WWE SmackDown vs. Raw 2008
sport|WWE SmackDown vs. Raw 2011
platformer|Wario Land: Shake It!
rpg|Wasteland
other|Wii Fit Plus
shooter|XIII
action|Yakuza 3
puzzle|Yoshi's Cookie
platformer|Yoshi's Island DS
platformer|Yoshi’s Crafted World
simulation|Zeus: Master of Olympus
strategy|diep.io
sport|18 Wheeler: American Pro Trucker
sport|2002 FIFA World Cup
other|60 Seconds!
simulation|Abzû
adventure|Ace Attorney Investigations: Miles Edgeworth
simulation|Ace Combat 04: Shattered Skies
platformer|Adventure Island II
shooter|After Burner
rpg|Akalabeth: World of Doom
action|Alundra
horror|Among the Sleep
puzzle|Angry Birds Star Wars II
simulation|Animal Crossing: Happy Home Designer
strategy|Anno 1602
fighting|Archon: The Light and the Dark
sport|Baseball
shooter|Battlefield Online
sport|Battlezone
puzzle|Bejeweled 2
rpg|Biomutant
rpg|Bravely Default
adventure|Broken Sword: The Shadow of the Templars
sport|Burnout Legends
horror|Call of Cthulhu: Dark Corners of the Earth
platformer|Castlevania: Portrait of Ruin
puzzle|Clu Clu Land
horror|Condemned: Criminal Origins
action|Contra III: The Alien Wars
other|Cookie Clicker
strategy|Cossacks 3
platformer|Crash Bandicoot Purple: Ripto's Rampage and Spyro Orange: The Cortex Conspiracy
sport|Crash Team Racing Nitro-Fueled
rpg|Cult of the Lamb
shooter|Dark Sector
fighting|Dead or Alive 3
rpg|Diablo III: Reaper of Souls
action|Dino Crisis 3
rpg|Disgaea: Hour of Darkness
puzzle|Dr. Robotnik's Mean Bean Machine
rpg|Dragon Quest IV
rpg|Dragon Quest X
adventure|Dune
puzzle|Elasto Mania
strategy|Enemy Territory: Quake Wars
shooter|Enlisted
horror|Eternal Darkness: Sanity's Requiem
shooter|Evolve
sport|F1 2009
sport|F1 2011
sport|F1 2012
sport|F1 2013
sport|F1 2021
sport|F1 22
sport|FIFA Football 2002
shooter|Far Cry Vengeance
rpg|Fate/Grand Order
action|Feeding Frenzy
fighting|Fighting Force
rpg|Final Fantasy Adventure
horror|Forbidden Siren 2
action|Freshly-Picked Tingle's Rosy Rupeeland
horror|Friday the 13th: The Game
rpg|Gauntlet
action|Ghostbusters: The Video Game
rpg|Golden Sun
other|Google Santa Tracker
sport|Gran Turismo
sport|Gran Turismo Concept
sport|Grid Autosport
action|Guardians of the Galaxy
rpg|Guild Wars
simulation|Harvest Moon DS
rpg|Harvest Moon: Save the Homeland
shooter|Hatred
strategy|Homeworld
action|Hyrule Warriors: Age of Calamity
strategy|Impossible Creatures
shooter|Jackal
sport|Juiced
other|Just Dance
other|Just Dance 2017
other|Just Dance 2019
other|Just Dance 2021
horror|Killing Floor 2
shooter|Killzone: Mercenary
sport|Kinect Sports
sport|Kirby Air Riders
platformer|Kirby: Squeak Squad
platformer|Knack
platformer|Knuckles' Chaotix
action|LSD
action|Lego Harry Potter: Years 5–7
action|Lego Marvel's Avengers
sport|Lego Racers
action|Lego Star Wars II: The Original Trilogy
adventure|Leisure Suit Larry in the Land of the Lounge Lizards
action|Lollipop Chainsaw
strategy|M.U.L.E.
strategy|Manor Lords
platformer|Mappy
sport|Mario & Sonic at the Rio 2016 Olympic Games
sport|Mario Golf
other|Mario Paint
other|Mario Party Superstars
other|Mario Party: Star Rush
shooter|Medal of Honor: Heroes
shooter|Medal of Honor: Heroes 2
action|Mega Man 11
action|Mega Man X2
action|Mega Man ZX
action|Mega Man Zero
action|Metal Gear Acid
action|Metal Gear Solid: The Twin Snakes
platformer|Metroid: Samus Returns
rpg|Monster Hunter 3
sport|MotorStorm: Pacific Rift
other|My Pokémon Ranch
adventure|Myst III: Exile
sport|NBA 2K14
sport|NES Open Tournament Golf
rpg|New World
platformer|Ninja Gaiden II: The Dark Sword of Chaos
adventure|Oxenfree
action|Peter Jackson's King Kong
shooter|Phoenix
other|Pinball
shooter|PlanetSide 2
action|PokéPark Wii: Pikachu's Adventure
rpg|Pokémon Conquest
rpg|Pokémon Mystery Dungeon: Gates to Infinity
puzzle|Professor Layton and the Diabolical Box
adventure|Professor Layton vs. Ace Attorney
shooter|Quake Champions
sport|Race Driver: Grid
adventure|Radical Dreamers
simulation|Rail Simulator
action|Ratchet & Clank: All 4 One
shooter|Ratchet & Clank: Into the Nexus
sport|Real Racing 3
action|Resident Evil Gaiden
shooter|Resident Evil Survivor
shooter|Resident Evil: Dead Aim
strategy|Rise of Nations: Rise of Legends
adventure|Robotics;Notes
shooter|Robotron: 2084
strategy|Rome: Total War: Barbarian Invasion
horror|Rule of Rose
rpg|Runes of Magic
action|Samurai Warriors
shooter|Serious Sam: The First Encounter
strategy|Sid Meier's Pirates!
action|Sifu
simulation|SimCity Creator
simulation|SimFarm
horror|Siren: Blood Curse
platformer|Sly 2: Band of Thieves
action|Sly Cooper: Thieves in Time
platformer|Sonic Blast
sport|Sonic Drift 2
action|Star Fox Adventures
shooter|Star Fox Zero
shooter|Star Wars: Republic Commando
rpg|Starbound
adventure|Steins;Gate 0
strategy|Stronghold Legends
adventure|Syberia III
platformer|Tails' Skypatrol
adventure|Tajemnica Statuetki
rpg|Tales of Arise
rpg|Tales of Vesperia
rpg|Tales of Zestiria
other|The Beatles: Rock Band
shooter|The House of the Dead
fighting|The King of Fighters '94
action|The Legend of Zelda: A Link to the Past and Four Swords
action|The Lord of the Rings: Conquest
puzzle|The Password Game
simulation|The Simpsons: Tapped Out
strategy|The Sims Life Stories
simulation|The Urbz: Sims in the City
rpg|The Witcher IV
simulation|Theme Park
strategy|This Is the Police
shooter|Tom Clancy's Ghost Recon Advanced Warfighter 2
shooter|Tom Clancy's Rainbow Six
shooter|Tom Clancy's Rainbow Six: Vegas
shooter|Touhou Koumakyou ~ The Embodiment of Scarlet Devil
other|Track & Field
shooter|Transformers: War for Cybertron
adventure|Twelve Minutes
sport|Twisted Metal 2
sport|UEFA Euro 2008
rpg|Ultima Underworld: The Stygian Abyss
simulation|Uplink
sport|WWE 2K14
sport|WWE 2K15
sport|WWE SmackDown vs. Raw 2007
sport|WWE SmackDown vs. Raw 2009
sport|WWE SmackDown vs. Raw 2010
rpg|Warhammer Online: Age of Reckoning
action|Warriors Orochi
rpg|Wasteland 3
sport|World Cup 98
horror|World War Z
strategy|Worms 4: Mayhem
fighting|X-Men vs. Street Fighter
action|Yakuza 4
puzzle|Yoshi
simulation|flOw
shooter|.kkrieger
horror|7 Days to Die
adventure|A Short Hike
simulation|AaaaaAAaaaAAAaaAAAAaAAAAA!!! – A Reckless Disregard for Gravity
strategy|Act of War: Direct Action
strategy|Age of Wonders
platformer|Alex Kidd: The Lost Stars
adventure|Amerzone
horror|Amnesia: A Machine for Pigs
rpg|Anachronox
rpg|Anarchy Online
rpg|Ancient Domains of Mystery
other|Animal Crossing: Amiibo Festival
rpg|Archlord
sport|Asphalt 7: Heat
sport|Assetto Corsa
puzzle|Audiosurf
puzzle|Ballance
other|Band Hero
adventure|Batman: The Telltale Series
action|Batman: Vengeance
rpg|Blood Omen: Legacy of Kain
puzzle|Botanicula
platformer|BurgerTime
simulation|Bus Driver
shooter|Call of Juarez: Gunslinger
platformer|Castlevania II: Belmont's Revenge
adventure|Chaos;Head
platformer|Chip 'n Dale Rescue Rangers 2
action|Chivalry: Medieval Warfare
action|Choplifter
simulation|Cities in Motion 2
rpg|Commandos 2: Men of Courage
rpg|Commandos: Behind Enemy Lines
action|Conan Exiles
shooter|Contra Force
shooter|Contra: Hard Corps
rpg|DC Universe Online
platformer|Dead Cells
fighting|Dead or Alive 2
action|Death by Degrees
action|Destroy All Humans!
rpg|Diablo Immortal
platformer|Disney's Hercules
other|Disney: Twisted-Wonderland
platformer|Donkey Kong
other|Dragon Ball FighterZ
other|Dragon Ball Xenoverse
rpg|Drakengard
platformer|Duke Nukem II
rpg|Dust: An Elysian Tail
action|Dynasty Warriors
action|Dynasty Warriors 2
action|Dynasty Warriors 4
action|Dynasty Warriors 6
platformer|Elevator Action
strategy|Emperor: Battle for Dune
rpg|Eye of the Beholder
sport|F-Zero GX
sport|F1 2015
rpg|Fallout: Brotherhood of Steel
action|Final Fantasy Crystal Chronicles: Ring of Fates
rpg|Final Fantasy Tactics A2: Grimoire of the Rift
rpg|Fire Emblem Awakening
rpg|Fire Emblem Heroes
strategy|From Dust
puzzle|Frozen Bubble
platformer|Futurama
shooter|Galaxy Game
rpg|Golden Sun: The Lost Age
sport|Golf
sport|Gran Turismo HD Concept
sport|Grid 2
shooter|Guerrilla War
other|Guitar Hero: Aerosmith
shooter|Harry Potter and the Deathly Hallows – Part 2
simulation|Harvest Moon: A Wonderful Life
simulation|Harvest Moon: Animal Parade
puzzle|Hitori
shooter|Homefront: The Revolution
strategy|Humankind
horror|Hunt the Wumpus
horror|I Have No Mouth, and I Must Scream
platformer|Icy Tower
shooter|Ikari Warriors
puzzle|InkBall
other|Just Dance 2
other|Just Dance 2020
simulation|Kerbal Space Program 2
fighting|Killer Instinct
adventure|King's Quest I
sport|Kirby Air Ride
platformer|Kirby Mass Attack
platformer|Kirby: Triple Deluxe
simulation|LEGO Worlds
rpg|Legend of Grimrock
action|Lego Batman 3: Beyond Gotham
action|Lego Star Wars III: The Clone Wars
rpg|Live A Live
rpg|Lost Ark
shooter|MDK
sport|Mario & Sonic at the Tokyo 2020 Olympic Games
sport|Mario Golf: Toadstool Tour
sport|Mario Hoops 3-on-3
other|Mario Party Advance
other|Mario Party: The Top 100
sport|Mario Super Sluggers
sport|Mario Tennis
fighting|Marvel vs. Capcom 2: New Age of Heroes
shooter|Maze War
platformer|Mega Man & Bass
action|Mega Man X3
action|Mega Man X5
shooter|Mercenaries 2: World in Flames
shooter|Mercenaries: Playground of Destruction
other|Metroid Prime Pinball
platformer|Mickey Mania
sport|Midnight Club: Street Racing
rpg|Miitopia
sport|Moon Patrol
other|Motor City Online
rpg|Mount & Blade: With Fire & Sword
sport|NBA 2K13
adventure|Night Trap
adventure|Nine Hours, Nine Persons, Nine Doors
platformer|Ninja Gaiden III: The Ancient Ship of Doom
sport|Nintendo Switch Sports
other|Nintendogs + Cats
rpg|Nioh 2
other|Nomic
platformer|Oddworld: Abe's Exoddus
action|Oddworld: Stranger's Wrath
rpg|Odin Sphere
simulation|Overcooked 2
platformer|Owlboy
simulation|Oxygen Not Included
platformer|Pac-Land
strategy|ParaWorld
shooter|Payday 3
horror|Penumbra: Overture
rpg|Perfect World
adventure|Phoenix Wright: Ace Attorney – Spirit of Justice
simulation|Pilotwings 64
simulation|Pokémon Pokopia
puzzle|Pokémon Puzzle League
action|Pokémon Super Mystery Dungeon
platformer|Prehistorik
sport|Project CARS 2
sport|Rad Racer
simulation|Railroad Tycoon
strategy|Railroad Tycoon II
shooter|Red Faction: Guerrilla
adventure|Rewrite
shooter|Rez
other|Rhythm Heaven
action|Rime
other|Ring Fit Adventure
rpg|Risen 2: Dark Waters
shooter|River Raid
shooter|Salamander
rpg|Scarlet Nexus
sport|Sega Superstars Tennis
rpg|Shenmue II
adventure|Sherlock Holmes Versus Jack the Ripper
rpg|Shin Megami Tensei IV
simulation|SimCity 64
simulation|SimCity DS
puzzle|Snipperclips
shooter|Soldier of Fortune II: Double Helix
platformer|Sonic Dash
platformer|Sonic Labyrinth
platformer|Sonic Runners
platformer|Sonic Rush Adventure
other|Sonic Shuffle
platformer|Sonic the Hedgehog 4: Episode II
platformer|Sonic the Hedgehog Pocket Adventure
sport|Space Race
simulation|SpaceEngine
action|SpongeBob SquarePants: The Cosmic Shake
platformer|Spyro: A Hero's Tail
action|Star Wars: Episode I – The Phantom Menace
action|Star Wars: Episode III – Revenge of the Sith
strategy|Star Wars: Galactic Battlegrounds
shooter|Star Wars: Rogue Squadron
simulation|Star Wars: Squadrons
simulation|Stranded Deep
shooter|Stranglehold
fighting|Street Fighter Alpha 2
strategy|Stronghold Crusader 2
action|Sunset Overdrive
shooter|Super Mario Bros. 35
action|Superman
strategy|Supreme Commander 2
action|Syobon Action
rpg|Tales of Berseria
rpg|Tales of Phantasia
sport|Team Sonic Racing
platformer|Teenage Mutant Ninja Turtles III: The Manhattan Project
rpg|Terranigma
horror|The Dark Pictures Anthology: House of Ashes
horror|The Dark Pictures Anthology: Man of Medan
horror|The Darkness
rpg|The Elder Scrolls IV: Knights of the Nine
rpg|The Last Remnant
rpg|The Lord of the Rings: War in the North
simulation|The Sims: House Party
simulation|The Sims: Makin' Magic
simulation|The Sims: Vacation
simulation|The Vanishing of Ethan Carter
adventure|The Walking Dead: A New Frontier
action|The Wonderful 101
sport|Tony Hawk's American Wasteland
sport|Tony Hawk's Pro Skater 4
rpg|Torchlight II
strategy|Total War: Warhammer II
sport|Tourist Trophy
shooter|Transformers: The Game
platformer|Trine
shooter|Turrican
rpg|Ultima IV: Quest of the Avatar
platformer|Unravel Two
shooter|Unreal Tournament 2003
sport|Virtua Racing
sport|WWE SmackDown! vs. Raw
sport|WWF No Mercy
puzzle|Wario's Woods
puzzle|WarioWare: Twisted!
rpg|Wasteland 2
other|Whac-A-Mole
shooter|Wild Gunman
fighting|X-Men: Children of the Atom
shooter|XDefiant
action|Yakuza 2
action|Yakuza 6: The Song of Life
adventure|1979 Revolution: Black Friday
action|APB: All Points Bulletin
adventure|Ace Attorney Investigations 2: Prosecutor's Gambit
simulation|Ace Combat 8: Wings of Theve
other|Ace Combat X: Skies of Deception
strategy|Advance Wars 2: Black Hole Rising
platformer|Alex Kidd in the Enchanted Castle
shooter|Aliens vs. Predator
platformer|Alley Cat
other|Alleyway
horror|Alone in the Dark 3
strategy|Amazing Alex
strategy|American Conquest
rpg|An Elder Scrolls Legend: Battlespire
simulation|Ancestors: The Humankind Odyssey
puzzle|Angry Birds Friends
strategy|Anno 1701
adventure|Another Code: Two Memories
platformer|Ape Escape
sport|Armored Core VI: Fires of Rubicon
sport|Asphalt 3D
sport|Asphalt 5
action|Astral Chain
action|Avatar: The Last Airbender – Into the Inferno
other|Axie Infinity
fighting|Bad Dudes Vs. DragonNinja
rpg|Baten Kaitos: Eternal Wings and the Lost Ocean
platformer|BattleBlock Theater
strategy|Battlestations: Pacific
action|Ben 10: Alien Force
strategy|Besiege
rpg|Beyond Good & Evil 2
action|BloodRayne 2
platformer|Bomb Jack
rpg|Brave Fencer Musashi
rpg|Breath of Fire II
sport|Burnout Crash!
shooter|Call of Duty: Modern Warfare: Mobilized
shooter|Call of Duty: Strike Team
shooter|Call of Duty: World at War – Zombies
strategy|Call to Power II
platformer|Castlevania Legends
platformer|Castlevania: Bloodlines
platformer|Castlevania: Circle of the Moon
platformer|Castlevania: Harmony of Dissonance
platformer|Castlevania: Lords of Shadow – Mirror of Fate
platformer|Castlevania: Order of Ecclesia
horror|Castlevania: Rondo of Blood
puzzle|Chip's Challenge
platformer|City Connection
simulation|CityVille
shooter|Commandos: Strike Force
shooter|Conker: Live & Reloaded
platformer|Cool Spot
other|Core War
strategy|Crypt of the NecroDancer
action|Curse of Enchantia
rpg|Dark Chronicle
rpg|Dark Cloud
rpg|Darksiders III
horror|Dead Rising 4
fighting|Dead or Alive 5
horror|Deadly Premonition
simulation|Dear Esther
fighting|Def Jam
shooter|Delta Force: Black Hawk Down
shooter|Destroy All Humans! 2
rpg|Digital Devil Story: Megami Tensei
rpg|Dragon Age: Origins – Awakening
other|Dramatical Murder
adventure|Dreamfall Chapters
platformer|DuckTales 2
rpg|Dungeon Defenders
rpg|Dungeons & Dragons Online
fighting|EA Sports UFC
platformer|Edge
fighting|Ehrgeiz
simulation|Emperor: Rise of the Middle Kingdom
strategy|Europa Universalis V
strategy|Europa Universalis: Rome
sport|Excite Truck
sport|F-Zero X
sport|F1 2016
sport|F1 2017
sport|F1 Challenge '99-'02
action|Fantastic Four
action|Fat Princess
rpg|Fire Emblem: Radiant Dawn
rpg|Fire Emblem: The Blazing Blade
sport|FlatOut: Ultimate Carnage
fighting|Garou: Mark of the Wolves
platformer|Gods
sport|Gran Turismo 5 Prologue
strategy|Guardians of Middle-earth
other|Guitar Hero: Warriors of Rock
action|Gun
shooter|Gunstar Heroes
platformer|Haunted Castle
rpg|Hellgate: London
adventure|Her Story
simulation|Hey You, Pikachu!
strategy|Homeworld 2
sport|ISS Pro Evolution 2
rpg|Illusion of Gaia
action|Insaniquarium
shooter|Insurgency
sport|International Superstar Soccer 2000
platformer|Jak and Daxter: The Lost Frontier
shooter|James Bond 007: Blood Stone
other|Just Dance 2016
other|Just Dance 3
other|Karate Champ
action|Karateka
rpg|Kingdom Hearts HD 2.8 Final Chapter Prologue
platformer|Kirby and the Rainbow Curse
platformer|Kirby: Canvas Curse
platformer|Kirby: Planet Robobot
action|Knight Lore
action|Kung Fu Panda
action|Lego Dimensions
shooter|Liero
shooter|Link's Crossbow Training
shooter|Lost Planet 3
simulation|Lunar Lander
platformer|Manic Miner
puzzle|Mario & Wario
other|Mario Golf: Super Rush
other|Mario Is Missing!
sport|Mario Sports Mix
sport|Mario Tennis Open
rpg|Marvel: Ultimate Alliance
strategy|Master of Magic
strategy|Medieval II: Total War: Kingdoms
action|Mega Man X7
action|Mega Man X8
strategy|Men of War
rpg|Midnight Suns
rpg|Minicraft
platformer|MultiVersus
other|My Talking Tom
adventure|Myst IV: Revelation
sport|NBA Jam
shooter|New Pokémon Snap
rpg|Ni no Kuni: Wrath of the White Witch
action|Ninja Gaiden II
simulation|OMSI Bus Simulator
action|Onimusha 2: Samurai's Destiny
shooter|Operation C
shooter|Operation Flashpoint: Dragon Rising
platformer|Pac-Man World
horror|Parasite Eve
other|Patapon
rpg|Pentiment
shooter|Perfect Dark Zero
adventure|Phoenix Wright: Ace Attorney – Dual Destinies
strategy|Pikmin 4
rpg|Pillars of Eternity II: Deadfire
simulation|Pilotwings
simulation|Pilotwings Resort
platformer|Pizza Tower
puzzle|Pokémon Channel
sport|Pokémon Dash
rpg|Pokémon Masters EX
action|Pokémon Quest
rpg|Pokémon Ranger: Guardian Signs
rpg|Pokémon Rumble
shooter|Postal 4: No Regerts
strategy|Praetorians
puzzle|Professor Layton and the Unwound Future
sport|Punch-Out!!
shooter|Raiden
simulation|Railroad Tycoon 3
puzzle|Rally-X
platformer|Ratchet & Clank: Full Frontal Assault
shooter|Resident Evil Survivor 2 – Code: Veronica
sport|Ridge Racer 64
rpg|Rift
simulation|Rigs of Rods
platformer|Ristar
fighting|River City Ransom
other|Rocksmith
rpg|Sacred
action|Saints Row: Gat out of Hell
fighting|Samurai Shodown II
adventure|Sanitarium
action|Scribblenauts
sport|Sega Rally Championship
shooter|Serious Sam 3: BFE
fighting|Shadow Fight 2
shooter|Shellshock: Nam '67
action|Sherlock Holmes: The Devil's Daughter
rpg|Shin Megami Tensei V
rpg|Shin Megami Tensei: Digital Devil Saga
rpg|Shining Force II
simulation|SimCity 4: Rush Hour
shooter|Sin and Punishment
other|Skate
action|Snake's Revenge
platformer|Snow Bros.: Nick and Tom
sport|Soccer
action|Soul Reaver 2
fighting|Soulcalibur V
sport|South Park Rally
simulation|Space Travel
action|SpongeBob SquarePants: Battle for Bikini Bottom
rpg|Star Ocean: The Second Story
rpg|Star Wars Galaxies
action|StarTropics
strategy|Stronghold 3
rpg|Suikoden II
platformer|Super Mario Bros. Deluxe
other|Super Mario Party Jamboree
simulation|Surgeon Simulator
shooter|Surviv.io
strategy|Syndicate
shooter|Tactical Ops: Assault on Terror
adventure|Tales from the Borderlands
platformer|Tearaway
fighting|Tekken Advance
shooter|Tempest
action|Tenchu: Stealth Assassins
action|The Da Vinci Code
rpg|The Elder Scrolls III: Bloodmoon
rpg|The Elder Scrolls III: Tribunal
rpg|The Final Fantasy Legend
action|The Incredible Hulk
rpg|The Last Story
action|The Legend of Spyro: The Eternal Night
action|The Legend of Zelda: Ocarina of Time 3D
puzzle|The Longing
rpg|The Lord of the Rings: The Third Age
action|The Lord of the Rings: The Two Towers
platformer|The Revenge of Shinobi
strategy|The Settlers: Heritage of Kings
platformer|The Simpsons: Bart vs. the Space Mutants
simulation|The Sims 2: Castaway
simulation|The Sims 3: Supernatural
simulation|The Sims 3: University Life
simulation|The Sims 4: City Living
simulation|The Sims 4: Get to Work
simulation|The Sims: Superstar
shooter|The Walking Dead: Survival Instinct
adventure|The Walking Dead: The Final Season
rpg|The Witcher 3: Wild Hunt – Blood and Wine
rpg|The Witcher 3: Wild Hunt – Hearts of Stone
action|Thief: Deadly Shadows
action|Thor: God of Thunder
rpg|Thronebreaker: The Witcher Tales
rpg|Tokyo Mirage Sessions ♯FE
sport|Tony Hawk's Project 8
sport|Tony Hawk's Underground 2
rpg|Tower of Fantasy
strategy|Traffic Giant
simulation|Trauma Center: New Blood
rpg|Trials of Mana
shooter|Turok: Dinosaur Hunter
simulation|Two Point Hospital
strategy|Tzar: The Burden of the Crown
rpg|Ultima II: The Revenge of the Enchantress
rpg|Ultima III: Exodus
shooter|Ultrakill
simulation|Universe Sandbox
fighting|Urban Champion
action|Velvet Assassin
other|Vib-Ribbon
shooter|Virtua Cop 2
sport|WWE All Stars
sport|WWF WrestleMania: The Arcade Game
strategy|Warcraft II: Beyond the Dark Portal
rpg|Warhammer 40,000: Dawn of War II
shooter|Warhawk
platformer|Wario World
action|WarioWare D.I.Y.
action|WarioWare Gold
horror|We Happy Few
rpg|Wizardry: Proving Grounds of the Mad Overlord
strategy|WorldBox
action|Yakuza 5
platformer|Yoshi Topsy-Turvy
platformer|Yoshi Touch & Go
platformer|Yoshi's New Island
simulation|Youtubers Life
shooter|Z1 Battle Royale
rpg|dnd
horror|3D Monster Maze
platformer|Adventure Island 3
puzzle|Adventures of Lolo
platformer|Aero the Acro-Bat
adventure|Agatha Christie: Murder on the Orient Express
sport|Alex Kidd BMX Trial
action|Angband
strategy|Anomaly: Warzone Earth
rpg|ArcheAge
shooter|Area 51
shooter|Armored Core V
strategy|Artifact
sport|Asphalt 6: Adrenaline
platformer|Astro Bot Rescue Mission
shooter|Asura's Wrath
rpg|Atelier Rorona: The Alchemist of Arland
rpg|Baldur's Gate: Tales of the Sword Coast
strategy|Battles of Prince of Persia
shooter|Binary Domain
rpg|Blade & Soul
other|BlazBlue: Calamity Trigger
strategy|Bomberman 64
puzzle|Bomberman II
other|Brain Age 2: More Training in Minutes a Day!
adventure|Broken Age
shooter|Call of Duty: Warzone 2.0
action|Captain America: Super Soldier
fighting|Captain Commando
action|Castlevania: Curse of Darkness
action|Castlevania: Lament of Innocence
action|Castlevania: Legacy of Darkness
adventure|Chaos;Child
rpg|Children of Mana
strategy|Civilization: Call to Power
horror|Cold Fear
puzzle|Columns
strategy|Commandos 3: Destination Berlin
shooter|Conflict: Vietnam
shooter|Contra: Shattered Soldier
platformer|Crash Bandicoot 2: N-Tranced
platformer|Crash Bandicoot: The Huge Adventure
other|Crash Boom Bang!
platformer|Crazy Climber
other|DJ Hero
other|Dance Central
adventure|Danganronpa 2: Goodbye Despair
adventure|Danganronpa V3: Killing Harmony
rpg|Darkspore
strategy|Day of Infamy
fighting|Dead or Alive 6
sport|Death Race
other|Decentraland
strategy|Defender of the Crown
adventure|Deponia
sport|Destruction Derby
rpg|Deus Ex: The Fall
rpg|Digimon World
strategy|Diner Dash
action|Disney's 102 Dalmatians: Puppies to the Rescue
other|Donkey Kong Jr. Math
fighting|Double Dragon 3: The Rosetta Stone
puzzle|Dr. Luigi
puzzle|Dr. Mario Online Rx
other|Dragon Ball Xenoverse 2
other|Dragon Ball Z: Kakarot
rpg|Dragon's Dogma II
rpg|Drakengard 3
horror|DreadOut
rpg|Dungeon Master
rpg|Dungeon Siege II
rpg|Dungeon Siege III
platformer|Dynamite Headdy
action|Dynasty Warriors 5
platformer|Ecco the Dolphin
other|Elite Beat Agents
strategy|Empire Earth: The Art of Conquest
shooter|Ethnic Cleansing
strategy|Evil Genius
sport|F-1 Race
sport|F1 2014
sport|F1 2019
strategy|Faces of War
horror|Fatal Frame III: The Tormented
horror|Fatal Frame: Maiden of Black Water
horror|Fatal Frame: Mask of the Lunar Eclipse
fighting|Fatal Fury 2
fighting|Fatal Fury: King of Fighters
rpg|Faxanadu
rpg|Final Fantasy XII: Revenant Wings
fighting|Final Fight 2
fighting|Final Fight 3
rpg|Fire Emblem Echoes: Shadows of Valentia
action|Fire Emblem Warriors
adventure|Florence
action|Forgotten Realms: Demon Stone
horror|Fran Bow
shooter|Frontlines: Fuel of War
adventure|Gabriel Knight: Sins of the Fathers
simulation|Game Dev Story
strategy|Gears Tactics
platformer|Ghouls 'n Ghosts
platformer|Gimmick!
rpg|Goddess of Victory: Nikke
rpg|Golden Sun: Dark Dawn
other|Google Lively
rpg|Granblue Fantasy
simulation|Green Hell
other|Guitar Hero Encore: Rocks the 80s
other|Guitar Hero: On Tour
rpg|Harry Potter: Hogwarts Mystery
simulation|Harvest Moon DS: Island of Happiness
horror|Harvester
shooter|Haze
platformer|Heart of Darkness
shooter|Hidden & Dangerous 2
shooter|Hitman: Sniper
shooter|Hogan's Alley
simulation|House Flipper
horror|Hunt: Showdown 1896
platformer|I Wanna Be the Guy
sport|ISS Pro Evolution
horror|Identity V
action|Indiana Jones and the Staff of Kings
sport|International Superstar Soccer 64
sport|International Superstar Soccer Deluxe
action|Iron Man 2
shooter|JFK Reloaded
shooter|Jetpac
platformer|Joe & Mac
fighting|Jump Ultimate Stars
rpg|Jurassic Park: The Game
other|Just Dance 2014
other|Just Dance 2015
simulation|Just Survive
shooter|Killzone: Liberation
action|Kinect Star Wars
adventure|King's Quest V
rpg|Kingdom Hearts IV
rpg|Kingdoms of Amalur: Reckoning
platformer|Klonoa: Door to Phantomile
strategy|Knights and Merchants: The Shattered Kingdom
action|Lara Croft and the Temple of Osiris
horror|Layers of Fear
action|Lego Indiana Jones 2: The Adventure Continues
rpg|Lego The Hobbit
action|Lego The Lord of the Rings
horror|Little Misfortune
rpg|Lords of the Fallen
shooter|Lost Planet 2
shooter|MDK 2
sport|Mach Rider
rpg|Maneater
rpg|Mario + Rabbids Sparks of Hope
sport|Mario's Tennis
fighting|Marvel Super Heroes vs. Street Fighter
fighting|Marvel vs. Capcom: Clash of Super Heroes
rpg|Mass Effect Galaxy
shooter|Medal of Honor: Above and Beyond
action|MediEvil 2
action|Mega Man X6
action|Metal Gear Acid 2
action|Metal Gear Solid HD Collection
shooter|Metal Slug 2
simulation|Microsoft Flight
sport|Midtown Madness 2
rpg|Might and Magic VII: For Blood and Honor
platformer|Mighty No. 9
rpg|Monster Hunter Generations
rpg|Monster Hunter Rise
rpg|Muramasa: The Demon Blade
sport|NBA 2K11
sport|NBA 2K12
other|New State Mobile
platformer|New Super Luigi U
rpg|Ni no Kuni II: Revenant Kingdom
rpg|Nox
horror|ObsCure
platformer|Oddworld: Munch's Oddysee
action|Onimusha 3: Demon Siege
shooter|Outlaws
platformer|Pac-Man World 2
sport|PangYa
rpg|Parasite Eve II
horror|Pathologic
puzzle|Pengo
horror|Penumbra: Black Plague
horror|Penumbra: Requiem
action|Persona 5 Strikers
rpg|Persona Q: Shadow of the Labyrinth
other|Pico's School
puzzle|Pipe Mania
adventure|Planetarian: The Reverie of a Little Planet
rpg|Pokémon Rumble World
other|Pokémon Sleep
strategy|Pokémon Trading Card Game
puzzle|Pokémon Trozei!
rpg|Princess Connect! Re:Dive
action|Princess Peach: Showtime!
sport|Project Gotham Racing 4
rpg|Project X Zone
sport|Pyongyang Racer
platformer|QuackShot
simulation|RailWorks
platformer|Ratatouille
sport|Rayman M
action|Redfall
strategy|Reigns
fighting|Renegade
rpg|Resonance of Fate
platformer|Rick Dangerous
rpg|Risen 3: Titan Lords
other|Robocode
strategy|Rome: Total War: Alexander
simulation|SCUM
fighting|Samurai Shodown III
fighting|Samurai Shodown IV: Amakusa's Revenge
shooter|Scramble
other|Sega Genesis Collection
platformer|Shadow Dancer
platformer|Shadow of the Ninja
adventure|Sherlock Holmes: The Awakened
rpg|Shin Megami Tensei
rpg|Shin Megami Tensei III: Nocturne
rpg|Shin Megami Tensei: Devil Survivor
rpg|Shining Force
rpg|Shining in the Darkness
action|Silent Hill: Book of Memories
strategy|Sins of a Solar Empire
other|Skate 3
sport|SkiFree
rpg|Skies of Arcadia
fighting|Skullgirls
rpg|Skylanders: Giants
shooter|Sniper: Ghost Warrior 2
platformer|Sonic Jump
action|Sonic Pinball Party
platformer|Sonic Superstars
strategy|Space Engineers
shooter|Space Harrier
other|Spider Solitaire
action|Spider-Man: Edge of Time
platformer|SpongeBob SquarePants: Battle for Bikini Bottom – Rehydrated
action|SpongeBob SquarePants: Creature from the Krusty Krab
platformer|Spyro: Enter the Dragonfly
shooter|Squad
shooter|Star Fox 2
shooter|Star Fox 64 3D
rpg|Star Ocean
shooter|Star Wars
shooter|Star Wars Jedi Knight: Dark Forces II
action|Star Wars: Bounty Hunter
sport|Stunts
rpg|Super Columbine Massacre RPG!
action|Super Hexagon
platformer|Super Monkey Ball
puzzle|Super Pac-Man
fighting|Super Street Fighter IV
action|Syphon Filter
action|TMNT
rpg|Tactics Ogre: Let Us Cling Together
rpg|Tales of Destiny
rpg|Tales of Graces
platformer|Teenage Mutant Ninja Turtles: Fall of the Foot Clan
fighting|Teenage Mutant Ninja Turtles: Turtles in Time
fighting|Tekken Revolution
shooter|Tetris 99
puzzle|Tetris Attack
rpg|The 3rd Birthday
action|The Amazing Spider-Man 2
rpg|The Banner Saga
rpg|The Bard's Tale
action|The Cave
horror|The Dark Pictures Anthology: Little Hope
rpg|The Elder Scrolls V: Skyrim – Dawnguard
shooter|The Finals
action|The Getaway
action|The Getaway: Black Monday
action|The Incredibles: Rise of the Underminer
fighting|The King of Fighters XIII
rpg|The Legend of Heroes: Trails in the Sky
action|The Legend of Kage
fighting|The Legend of Korra
action|The Lord of the Rings: Aragorn's Quest
adventure|The Murder of Sonic the Hedgehog
strategy|The Settlers
strategy|The Settlers III
strategy|The Settlers IV
sport|The Simpsons: Road Rage
simulation|The Sims 3: Island Paradise
simulation|The Sims Mobile
shooter|TimeSplitters
platformer|Tiny Toon Adventures
simulation|Tom Clancy's H.A.W.X 2
action|Tom Clancy's Splinter Cell: Essentials
sport|Tony Hawk's Underground
strategy|Total War: Arena
sport|Toy Story Racer
rpg|Transistor
simulation|Transport Fever 2
sport|Trials Rising
platformer|Trine 2
sport|Tron 2.0
action|Tron: Evolution
sport|Twisted Metal
sport|UEFA Euro 2004
rpg|Ultima IX: Ascension
rpg|Ultima VI: The False Prophet
rpg|Ultima VII: The Black Gate
rpg|Ultima VIII: Pagan
other|Ultimate Marvel vs. Capcom 3
strategy|Uncharted: Fight for Fortune
rpg|Vampire: The Masquerade – Bloodlines 2
fighting|Virtua Fighter 2
platformer|WALL-E
sport|WWE 2K18
strategy|Wargame: Red Dragon
action|Warriors Orochi 2
strategy|Widelands
rpg|Wizardry II: The Knight of Diamonds
platformer|Wonder Boy in Monster Land
strategy|Workers & Resources: Soviet Republic
strategy|Worms Forts: Under Siege
sport|Wreckfest
strategy|X-COM: Terror from the Deep
rpg|X-Men Legends
action|X-Men Origins: Wolverine
action|X-Men: The Official Game
rpg|Xenosaga Episode I
shooter|Yoshi's Safari
puzzle|Zack & Wiki: Quest for Barbaros' Treasure
shooter|Zaxxon
adventure|Zero Time Dilemma
platformer|1001 Spikes
simulation|7 Sins
shooter|Ace of Spades
strategy|Advance Wars: Dual Strike
simulation|Aerobiz
simulation|Aerobiz Supersonic
horror|Agony
platformer|Alex Kidd in Shinobi World
adventure|Alice in the Country of Hearts
shooter|Alien Hominid
action|Alien Soldier
shooter|Alien Trilogy
shooter|Aliens Versus Predator
horror|Amnesia: Rebirth
adventure|Angels of Death
other|Angry Birds Transformers
strategy|Anno 1503
platformer|Arabian
shooter|Armored Core
shooter|Army of Two: The 40th Day
sport|Asphalt Xtreme
rpg|Assassin's Creed Identity
rpg|Baldur's Gate II: Throne of Bhaal
fighting|Batman: Rise of Sin Tzu
platformer|Batman: The Video Game
strategy|Battalion Wars 2
fighting|Battle Arena Toshinden
strategy|Battle Realms
shooter|Battlefield 1942: The Road to Rome
sport|Beijing 2008
puzzle|Bejeweled Twist
rpg|Beyond Oasis
platformer|Bionic Commando
adventure|Blade Runner
sport|Blades of Steel
action|Blood Omen 2
action|Bonanza Bros.
action|Bonk's Adventure
platformer|Bowser's Fury
rpg|Bravely Second: End Layer
rpg|Breath of Fire III
rpg|Breath of Fire IV
shooter|Bullet Witch
simulation|Bve trainsim
sport|Captain Tsubasa: Rise of New Champions
sport|Cars
fighting|Castlevania Judgment
platformer|Castlevania: Harmony of Despair
puzzle|ChuChu Rocket!
rpg|Code Vein
shooter|Combat
shooter|Conflict: Desert Storm
shooter|Conflict: Desert Storm II
shooter|Conflict: Global Terror
strategy|Constructor
shooter|Crackdown 3
action|Crimes & Punishments
platformer|Criminal Case
rpg|Crusaders of Might and Magic
platformer|DK Jungle Climber
platformer|Dangerous Dave
shooter|Darius
strategy|Dark Colony
rpg|DarkOrbit
action|Darkwing Duck
adventure|Dave the Diver
sport|Death Rally
other|Deepolis
fighting|Demon Slayer: Kimetsu no Yaiba – The Hinokami Chronicles
shooter|Desert Strike
puzzle|Devil World
rpg|Diablo II: Resurrected
puzzle|Dig Dug II
rpg|Digimon World 3
rpg|Dink Smallwood
rpg|Divinity II
other|Don't Tap the White Tile
sport|Donkey Kong Barrel Blast
platformer|Donkey Kong Land
fighting|Double Dragon II: The Revenge
adventure|Dracula: Resurrection
rpg|Dragon Nest
rpg|Dragon Quest Builders
rpg|DragonFable
shooter|Dust 514
action|Dynasty Warriors 3
action|Dynasty Warriors 8
action|Dynasty Warriors 9
strategy|Earth 2150
shooter|Earthworm Jim 2
puzzle|Echochrome
strategy|Empire Earth II: The Art of Supremacy
strategy|Empires: Dawn of the Modern World
other|Endless Space
simulation|Ensemble Stars!
rpg|Entropia Universe
sport|Excitebike 64
other|EyePet
other|EyeWire
sport|F1 2000
sport|F1 23
simulation|Falcon 4.0
sport|Fight Night Champion
sport|Fight Night Round 4
rpg|Fire Emblem: Path of Radiance
action|Flicky
sport|Football Manager 2009
sport|Football Manager 2013
action|Frank Herbert's Dune
rpg|Front Mission
other|Full Tilt! Pinball
other|GNU Go
rpg|Game of Thrones
other|Gee Bee
platformer|Gex
rpg|Girls' Frontline
strategy|Glest
action|God Eater
fighting|Golden Axe III
shooter|GoldenEye 007
shooter|Gotham City Impostors
rpg|Grandia II
rpg|Grim Dawn
simulation|Growtopia
fighting|Guacamelee!
fighting|Guilty Gear XX
other|Guitar Hero 5
shooter|Gun Fight
shooter|Gyruss
strategy|Hamurabi
rpg|Harvest Moon: Magical Melody
shooter|Helldivers
shooter|Hexen II
puzzle|Hitman Go
shooter|Hovertank One
puzzle|Human Resource Machine
shooter|Hyper Scape
other|Hyper Sports
action|Hyrule Warriors: Age of Imprisonment
sport|Ice Hockey
sport|Ignition
action|Immortals Fenyx Rising
rpg|Inazuma Eleven 2
sport|International Superstar Soccer
sport|International Superstar Soccer Pro 98
horror|Iron Lung
rpg|Jagged Alliance 2
shooter|Jet Force Gemini
action|Jet Li: Rise to Honor
sport|Jet Set Radio Future
action|Judgment
platformer|Jungle Hunt
other|Just Dance 2022
rpg|King's Field
adventure|King's Quest VI: Heir Today, Gone Tomorrow
rpg|Kingdom Hearts HD 2.5 Remix
other|Kingdom Hearts: Melody of Memory
puzzle|Kirby's Avalanche
sport|Kirby's Dream Course
other|Kirby's Pinball Land
other|Knight Online
puzzle|Kuru Kuru Kururin
strategy|Laser Squad
puzzle|Layton's Mystery Journey: Katrielle and the Millionaires' Conspiracy
puzzle|Learn with Pokémon: Typing Adventure
action|Lego City Undercover: The Chase Begins
action|Lego Marvel Super Heroes 2
adventure|Leisure Suit Larry 3: Passionate Patti in Pursuit of the Pulsating Pectorals
adventure|Leisure Suit Larry Goes Looking for Love (in Several Wrong Places)
adventure|Leisure Suit Larry: Love for Sail!
adventure|Life Is Strange: Double Exposure
sport|Line Rider
action|Link: The Faces of Evil
fighting|Little Fighter 2
puzzle|Little Inferno
platformer|Little Nemo: The Dream Master
sport|London 2012
horror|Lone Survivor
action|Lost Judgment
rpg|Love and Deepspace
sport|Lunar Pool
adventure|Lure of the Temptress
puzzle|Luxor
shooter|MAG
adventure|Mad Dog McCree
fighting|MadWorld
rpg|Mafia Wars
simulation|Magikarp Jump
rpg|Mario & Luigi: Paper Jam
sport|Mario Golf: World Tour
sport|Mario Kart Arcade GP
sport|Mario Strikers: Battle League
sport|Mario Superstar Baseball
puzzle|Mario vs. Donkey Kong 2: March of the Minis
other|Marvel Future Fight
fighting|Marvel Super Heroes
rpg|Marvel: Ultimate Alliance 3: The Black Order
rpg|Mega Man Star Force
action|Mega Man V
action|Mega Man: Dr. Wily's Revenge
shooter|Men of Valor
shooter|Messiah
shooter|Metal Slug 3
shooter|Metal Slug 4
shooter|Metal Slug 5
shooter|Metal Slug 7
sport|Mickey's Speedway USA
rpg|Might and Magic VIII: Day of the Destroyer
platformer|Mighty Bomb Jack
sport|ModNation Racers
fighting|Mortal Kombat Gold
sport|MotoRace USA
simulation|Mr Love: Queen's Choice
puzzle|Mr. Do!
simulation|MySims Kingdom
sport|NBA Live 08
rpg|Namco × Capcom
fighting|Naruto Shippuden: Ultimate Ninja Storm 4
fighting|Naruto: Ultimate Ninja Storm
platformer|Nebulus
simulation|Needy Streamer Overload
rpg|Neverwinter
action|Ninja Gaiden 4
shooter|No One Lives Forever 2: A Spy in H.A.R.M.'s Way
horror|ObsCure II
horror|Observer
rpg|Off
strategy|Orcs Must Die!
other|Osu! Tatakae! Ouendan
rpg|Outriders
rpg|Phantasy Star IV
rpg|Pirates of the Caribbean
strategy|Plague Inc: Evolved
action|PlayStation Move Heroes
shooter|Point Blank
action|PokéPark 2: Wonders Beyond
other|Pokémon Pinball: Ruby & Sapphire
puzzle|Pokémon Puzzle Challenge
rpg|Pokémon Rumble Blast
simulation|Port Royale 2
action|Primal
action|Prison Break: The Conspiracy
adventure|Professor Layton and the Azran Legacy
puzzle|Professor Layton and the Last Specter
adventure|Professor Layton and the Miracle Mask
sport|Project Gotham Racing 3
other|QWOP
other|Quick, Draw!
platformer|Rainbow Islands
platformer|Rampage
action|Raptor: Call of the Shadows
platformer|Rayman: Hoodlums' Revenge
shooter|Red Faction II
other|Rhythm Tengoku
sport|Ridge Racer 7
strategy|Rise of Nations: Thrones and Patriots
action|RoboCop Versus The Terminator
sport|Rock n' Roll Racing
platformer|Rygar
other|Ryū ga Gotoku Ishin!
rpg|SINoALICE
rpg|Sacred 2: Fallen Angel
other|Sad Satan
adventure|Sam & Max Save the World
puzzle|Samorost
other|Sayonara Wild Hearts
action|Second Sight
sport|Sega Rally Revo
strategy|Sengoku
sport|Sensible Soccer
action|Shadow Man
adventure|Shadow of Memories
platformer|Shantae
shooter|Shellshock 2: Blood Trails
adventure|Sherlock Holmes Versus Arsène Lupin
adventure|Sherlock Holmes: The Mystery of the Mummy
action|Shinobi III: Return of the Ninja Master
shooter|Silent Hill: The Arcade
simulation|Silent Hunter III
simulation|SimAnimals
sport|SimGolf
simulation|SimLife
simulation|SimSafari
other|Skate 2
rpg|Skylanders: Swap Force
action|Sniper: Ghost Warrior 3
adventure|Space Ace
other|Space Channel 5
adventure|Space Quest I
shooter|Special Force
platformer|Spelunker
other|Spider
platformer|Spiritfarer
shooter|Star Fox: Assault
rpg|Star Ocean: The Last Hope
rpg|Star Ocean: Till the End of Time
shooter|Star Wars Battlefront: Elite Squadron
action|Star Wars: Shadows of the Empire
strategy|StarCraft: Remastered
other|Stardoll
adventure|Still Life
fighting|Street Fighter Alpha 3
platformer|Strider
adventure|Summer Pockets
platformer|Super Adventure Island
sport|Super Monaco GP
platformer|Superfrog
rpg|Tales of Xillia
other|Talking Angela
strategy|Tank
fighting|Tekken 3D: Prime Edition
fighting|Tekken Card Challenge
adventure|Tell Me Why
sport|Test Drive
action|The Adventures of Tintin: The Secret of the Unicorn
action|The Amazing Spider-Man
shooter|The Chronicles of Riddick: Assault on Dark Athena
horror|The Darkness II
rpg|The Elder Scrolls V: Skyrim – Dragonborn
rpg|The Escapists 2
action|The Guardian Legend
simulation|The Idolmaster
action|The Incredibles
fighting|The King of Fighters '95
action|The Lab
action|The Legend of Zelda: Majora's Mask 3D
rpg|The Secret World
strategy|The Settlers 7: Paths to a Kingdom
strategy|The Settlers: Rise of an Empire
sport|The Simpsons Wrestling
simulation|The Sims 3: Into the Future
simulation|The Sims Bustin' Out
simulation|The Sims Castaway Stories
simulation|The Sims Pet Stories
horror|The Suffering
other|The Walking Dead: Michonne
shooter|Time Crisis 4
shooter|TimeShift
shooter|TimeSplitters 2
shooter|TimeSplitters: Future Perfect
platformer|Titus the Fox
shooter|Tom Clancy's Ghost Recon
shooter|Tom Clancy's Rainbow Six 3: Raven Shield
sport|Tony Hawk's Proving Ground
fighting|Toribash
strategy|Total War Saga: Thrones of Britannia
shooter|Touhou Youyoumu ~ Perfect Cherry Blossom
other|Touken Ranbu
platformer|Toy Story
shooter|Transformers: Fall of Cybertron
action|Trespasser
action|Tron
shooter|TwinBee
sport|Twisted Metal 4
sport|Twisted Metal: Black
shooter|Tyrian
sport|UEFA Euro 2000
strategy|UFO: Alien Invasion
other|Um Jammer Lammy
action|Uncharted: The Nathan Drake Collection
adventure|Uru: Ages Beyond Myst
simulation|V Rising
sport|Vigilante 8
platformer|Virtual Boy Wario Land
sport|WWE 2K20
rpg|Wakfu
strategy|Warcraft III: Reforged
platformer|Wario: Master of Disguise
sport|Wave Race 64
action|Wheelman
sport|Wii Sports Club
sport|Wipeout 3
platformer|Wonder Boy
platformer|Wonder Boy III: The Dragon's Trap
strategy|World of Tanks Blitz
rpg|World of Warcraft Classic
rpg|X-Men Legends II: Rise of Apocalypse
action|Yakuza: Dead Souls
rpg|Ys I
adventure|Zero Escape: Virtue's Last Reward
sport|eFootball PES 2021
sport|iRacing
action|Ōkamiden
action|8 Eyes
strategy|911 Operator
rpg|AI Dungeon
simulation|Ace Combat Infinity
shooter|Aero Fighters
adventure|Agatha Christie: Evil Under the Sun
strategy|Age of Empires II HD: The Forgotten
simulation|Airline Tycoon
action|Akiba's Trip: Undead & Undressed
action|Akuji the Heartless
platformer|Alex Kidd: High-Tech World
shooter|Alien Syndrome
fighting|Alien vs. Predator
puzzle|Antichamber
platformer|Ape Escape 3
adventure|Arcana Famiglia
shooter|Armed and Dangerous
adventure|Armikrog
sport|Asphalt: Urban GT
sport|Assetto Corsa Competizione
action|Axelay
rpg|Babylon's Fall
platformer|Balan Wonderworld
shooter|Bangai-O
rpg|Baten Kaitos Origins
action|Batman Forever
action|Batman: Arkham VR
shooter|Battlefield 1942: Secret Weapons of WWII
puzzle|Bejeweled 3
action|Ben 10 Alien Force: Vilgax Attacks
action|Ben 10: Omniverse
shooter|Berzerk
rpg|Betrayal at Krondor
puzzle|Big Brain Academy
puzzle|Big Brain Academy: Wii Degree
shooter|Bionicle Heroes
rpg|BiteFight
shooter|Blood II: The Chosen
rpg|Breath of Fire
adventure|Broken Sword: The Sleeping Dragon
platformer|Bubsy 3D
fighting|Cadillacs and Dinosaurs
shooter|Call of Juarez: The Cartel
strategy|Cannon Fodder
fighting|Capcom vs. SNK 2: Mark of the Millennium 2001
fighting|Captain America and The Avengers
sport|Carmageddon II: Carpocalypse Now
sport|Cartoon Network Racing
platformer|Castle of Illusion Starring Mickey Mouse
shooter|Catacomb 3-D
rpg|Celtic Kings: Rage of War
horror|Chernobylite
action|Chibi-Robo!
action|Chubby Cherub
puzzle|Chuchel
simulation|Cities XL 2011
other|Civilization VI: Gathering Storm
shooter|Clive Barker's Jericho
horror|Clock Tower 3
rpg|Club Penguin Island
action|Cobalt
sport|Cobra Triangle
shooter|Codename Eagle
strategy|Codename: Panzers
adventure|Coffee Talk
strategy|Company of Heroes: Opposing Fronts
horror|Condemned 2: Bloodshot
shooter|Contra 4
shooter|Counter-Strike Online 2
sport|Crazy Taxi 3: High Roller
platformer|Croc 2
shooter|CrossfireX
puzzle|DK: King of Swing
other|Dance Dance Revolution: Mario Mix
action|Danganronpa Another Episode: Ultra Despair Girls
rpg|Darkfall
action|De Blob
shooter|Dead Nation
other|Dead or Alive Xtreme 3
shooter|Devil's Third
horror|Devotion
rpg|Diablo III: Rise of the Necromancer
rpg|Digimon Story: Cyber Sleuth
shooter|Dino Stalker
fighting|Dissidia 012 Final Fantasy
rpg|Dissidia Final Fantasy NT
platformer|Donkey Kong Land 2
platformer|Donkey Kong Land III
other|Donkey Konga
action|Doraemon
strategy|Dota Underlords
platformer|Dr. Jekyll and Mr. Hyde
puzzle|Dr. Mario 64
rpg|Dragon Quest Builders 2
other|Driver: Renegade
action|Duke Nukem: Time to Kill
action|Dynasty Warriors 7
shooter|Enemy Front
shooter|Enter the Gungeon
action|Eragon
simulation|Everybody's Gone to the Rapture
sport|F-Zero: Maximum Velocity
sport|F1 2018
sport|F1 Manager 2022
action|Family Guy Video Game!
fighting|Fatal Fury 3: Road to the Final Victory
fighting|Fatal Fury Special
rpg|Fate/Extra
sport|Ferrari Challenge: Trofeo Pirelli
shooter|Field Combat
action|Final Fantasy Crystal Chronicles: The Crystal Bearers
action|Finding Nemo
rpg|Fire Emblem: The Sacred Stones
rpg|Folklore
sport|Football Manager 2019
strategy|Foxhole
horror|Friday the 13th
shooter|Future Cop: LAPD
adventure|Gabriel Knight 3: Blood of the Sacred, Blood of the Damned
other|Game & Wario
other|Game Builder Garage
simulation|German Truck Simulator
action|Ghost Rider
action|Ghostbusters
shooter|Giants: Citizen Kabuto
strategy|Godus
fighting|Golden Axe II
shooter|Gorf
puzzle|Gorogoa
sport|Gran Trak 10
action|Gravity Bone
action|Gravity Rush 2
sport|Grid
other|Guilty Gear Strive
other|Guitar Hero Live
other|Guitar Hero: Van Halen
shooter|Gungrave
shooter|Halo: Spartan Assault
simulation|Hard Truck 2: King of the Road
rpg|Harvest Moon 3
simulation|Harvest Moon: The Tale of Two Towns
simulation|Harvest Moon: Tree of Tranquility
horror|Haunted House
strategy|Heroes of Might and Magic V: Tribes of the East
strategy|Heroes of Might and Magic: Olden Era
action|Hidden & Dangerous
strategy|Hogs of War
rpg|Hyperdimension Neptunia
action|I am Bread
shooter|I.G.I.-2: Covert Strike
other|IMVU
platformer|Ice Age
action|Incredible Crisis
rpg|Infinity Blade
adventure|Island
fighting|J-Stars Victory Vs
shooter|James Bond 007: Agent Under Fire
platformer|Jet Set Willy
shooter|Joint Operations: Typhoon Rising
sport|Juiced 2: Hot Import Nights
adventure|Kentucky Route Zero
simulation|KimiKiss
adventure|King's Quest VII
action|King's Quest: Mask of Eternity
rpg|Kingdom Hearts χ
platformer|Kirby Super Star Ultra
action|Kirby's Block Ball
puzzle|Kirby's Star Stacker
puzzle|Klax
horror|Kuon
action|Legacy of Kain: Defiance
other|Lego Loco
other|Lego Universe
adventure|Leisure Suit Larry 5: Passionate Patti Does a Little Undercover Work
shooter|Lethal Enforcers
puzzle|Light Up
strategy|Lord of Ultima
platformer|Magic Sword: Heroic Fantasy
strategy|March of the Eagles
sport|Mario Kart 8 Deluxe
other|Mario Pinball Land
sport|Mario Sports Superstars
sport|Mario Tennis: Power Tour
puzzle|Mario and Donkey Kong: Minis on the Move
puzzle|Mario's Picross
other|Mario's Time Machine
horror|Martha Is Dead
fighting|Marvel vs. Capcom: Infinite
action|MediEvil: Resurrection
strategy|Mega Man Battle Network
action|Mega Man III
action|Mega Man IV
action|Mega Man Legends
rpg|Mega Man X: Command Mission
action|Mega Man Xtreme
platformer|Mega Man ZX Advent
puzzle|Meteos
sport|Metroid Prime: Federation Force
strategy|Microsoft FreeCell
strategy|Microsoft Solitaire Collection
strategy|Might & Magic Heroes VII
rpg|Might & Magic X: Legacy
rpg|Might and Magic III: Isles of Terra
rpg|Might and Magic IV: Clouds of Xeen
rpg|Might and Magic IX
fighting|Mighty Final Fight
strategy|Mindustry
action|Mini Ninjas
rpg|Monster Hunter
platformer|Monster World IV
action|Moria
simulation|MySims Party
sport|NBA 2K
sport|NBA 2K1
sport|NBA 2K15
sport|NBA 2K19
sport|NBA 2K22
sport|NHL 09
shooter|Neo Contra
adventure|Neon Genesis Evangelion: Girlfriend of Steel
rpg|Neverness to Everness
horror|Nightmare Creatures
action|Ninja Gaiden 3
platformer|Ninja Hattori-kun
platformer|North & South
shooter|Nuclear Throne
rpg|Old School RuneScape
action|Onimusha: Dawn of Dreams
action|Outcast
shooter|Panzer Dragoon
adventure|Paradise
other|Persona Q2: New Cinema Labyrinth
rpg|PlaneShift
shooter|Plants vs. Zombies: Battle for Neighborville
puzzle|Pokémon Café ReMix
action|Pokémon Mystery Dungeon: Rescue Team DX
action|Prince of Persia: The Fallen King
puzzle|Puyo Pop Fever
puzzle|Puyo Puyo
puzzle|Puyo Puyo Tetris
rpg|Puzzle Quest: Challenge of the Warlords
sport|R.C. Pro-Am
sport|Rage Racer
shooter|Raid on Bungeling Bay
shooter|Ratchet & Clank: Going Mobile
other|Rayman Raving Rabbids 2
shooter|Red Faction: Armageddon
other|Rhythm Heaven Fever
sport|Ridge Racer 6
sport|Ridge Racer Revolution
rpg|Rings of Power
shooter|Rise of the Triad
shooter|Robert Ludlum's The Bourne Conspiracy
other|Rock Band 2
other|Rock Band 3
simulation|RollerCoaster Tycoon World
rpg|Romancing SaGa
simulation|Rules of Survival
rpg|Rune Factory: A Fantasy Harvest Moon
action|Ryū ga Gotoku Kenzan!
horror|SCP: Secret Laboratory
sport|SSX 3
rpg|SaGa Frontier
action|Sabre Wulf
platformer|Sackboy: A Big Adventure
strategy|Sacrifice
other|Samba de Amigo
action|Samurai Warriors 2
horror|Saw
strategy|Scorched Earth
shooter|Serious Sam 4
action|Shadow Tactics: Blades of the Shogun
horror|Shadows of the Damned
fighting|Shaq Fu
rpg|Shin Megami Tensei: Strange Journey
action|Shrek the Third
adventure|Silent Hill: Play Novel
simulation|Silent Hunter 5: Battle of the Atlantic
simulation|SimTown
action|Skylanders: SuperChargers
simulation|SnowRunner
puzzle|Solomon's Key
action|Sonic Boom: Fire & Ice
action|Sonic Boom: Rise of Lyric
rpg|Soul Blazer
action|Soulcalibur Legends
sport|Split/Second
action|SpongeBob SquarePants: Lights, Camera, Pants!
action|Spy vs. Spy
action|Star Control
shooter|Star Control II
shooter|Star Fox Command
rpg|Star Ocean: Integrity and Faithlessness
action|Star Trek: Legacy
shooter|Stargate
simulation|Steel Diver
rpg|Stranger of Paradise: Final Fantasy Origin
platformer|Street Fighter 2010: The Final Fight
fighting|Street Fighter II Turbo
sport|Streets of SimCity
other|Stronghold Kingdoms
action|Stubbs the Zombie in Rebel Without a Pulse
sport|Stuntman: Ignition
shooter|Sudden Attack
rpg|Suikoden
rpg|Suikoden III
shooter|Super Animal Royale
puzzle|Super Bomberman 3
sport|Super Punch-Out!!
platformer|Super Star Wars
other|Survivalcraft
rpg|Sword Art Online: Hollow Fragment
adventure|Syberia: The World Before
action|Syphon Filter 2
action|Syphon Filter 3
action|Tag Team Match: MUSCLE
rpg|Tales of Legendia
action|Tapper
fighting|Teenage Mutant Ninja Turtles 2: Battle Nexus
fighting|Teenage Mutant Ninja Turtles 3: Mutant Nightmare
shooter|Terminator Salvation
sport|Test Drive 6
sport|Test Drive Le Mans
sport|Test Drive: Eve of Destruction
puzzle|Tetris
action|The Adventures of Batman & Robin
platformer|The Adventures of Rocky and Bullwinkle and Friends
rpg|The Battle of Olympus
strategy|The Battle of Polytopia
adventure|The Beast Within: A Gabriel Knight Mystery
shooter|The Chaos Engine
strategy|The Elder Scrolls: Legends
horror|The Exit 8
adventure|The Great Ace Attorney: Adventures
adventure|The Hobbit
fighting|The King of Fighters '96
fighting|The King of Fighters '98
fighting|The King of Fighters '99
fighting|The King of Fighters 2000
fighting|The King of Fighters XI
action|The Last Ninja
horror|The Path
fighting|The Punisher
other|The Simpsons Skateboarding
simulation|The Sims 2: Apartment Pets
simulation|The Sims 4: Get Together
simulation|The Sims 4: Seasons
rpg|The Surge
platformer|The Swapper
rpg|The Tower of Druaga
action|The Typing of the Dead
other|Theatrhythm Final Fantasy
simulation|Theme Park World
action|Thief Simulator
shooter|Thunder Force III
adventure|Tintin in Tibet
rpg|Tiny Tina's Wonderlands
platformer|Tiny Toon Adventures: Buster's Hidden Treasure
sport|Tony Hawk's Downhill Jam
strategy|Total War: Warhammer III
simulation|Townscaper
simulation|Trauma Center: Under the Knife
sport|Turbo Outrun
sport|Twisted Metal III
sport|Twisted Metal: Head-On
rpg|Tyranny
rpg|Ultima V: Warriors of Destiny
adventure|Uninvited
puzzle|Unpacking
rpg|Vampire: The Masquerade – Redemption
shooter|Vietcong 2
action|Viking: Battle for Asgard
fighting|Virtua Fighter 3
fighting|Virtua Fighter 5
sport|WWE 2K19
sport|WWE 2K22
sport|WWE SmackDown! Here Comes the Pain
sport|WWE SmackDown! Shut Your Mouth
sport|WWE SmackDown! vs. Raw 2006
shooter|Warhammer 40,000: Space Marine
action|WarioWare: Get It Together!
fighting|Way of the Warrior
other|Wii Fit U
other|Wii Party U
other|Wii Play: Motion
rpg|Wild Arms
rpg|Wild Hearts
rpg|Wizardry III: Legacy of Llylgamyn
action|Wonder Boy in Monster World
strategy|Worms: Open Warfare
rpg|Xenosaga Episode II
action|Yakuza Kiwami
platformer|Yume Kōjō: Doki Doki Panic
shooter|Zanac
fighting|Zeno Clash
shooter|Zombies Ate My Neighbors
rpg|3D Dot Game Heroes
other|5D Chess With Multiverse Time Travel
sport|64 Ōzumō
puzzle|7 Billion Humans
rpg|8-Bit Rebellion!
strategy|A Game of Thrones: Genesis
adventure|A Mind Forever Voyaging
rpg|Absolver
platformer|ActRaiser 2
strategy|Advance Wars: Days of Ruin
puzzle|Adventures of Lolo 2
simulation|Aero Fighters Assault
simulation|Afrika
strategy|Age of Empires III: Definitive Edition
strategy|Age of Empires: Mythologies
strategy|Age of Empires: The Age of Kings
strategy|Age of Mythology: Retold
action|Agents of Mayhem
fighting|Alien Storm
shooter|Alliance of Valiant Arms
platformer|Alto's Adventure
puzzle|Amidar
adventure|Amnesia: Memories
puzzle|Angry Birds Action!
other|Angry Birds POP!
platformer|Ape Escape 2
rpg|Arc the Lad: Twilight of the Spirits
strategy|Arcomage
platformer|Asphalt Overdrive
action|Asterix & Obelix XXL
platformer|Athena
rpg|Atlantica Online
action|Axiom Verge
rpg|Bahamut Lagoon
rpg|Baldur's Gate: Dark Alliance
sport|Ballblazer
sport|Banjo-Pilot
action|Batman
platformer|Batman: Arkham Origins Blackgate
action|Batman: Return of the Joker
strategy|Battleborn
other|Battlestar Galactica Online
puzzle|Beaterator
action|Bee Movie Game
sport|Ben 10: Galactic Racing
action|Beyond Castle Wolfenstein
shooter|BlackSite: Area 51
shooter|Blake Stone: Aliens of Gold
simulation|Blazing Angels: Squadrons of WWII
shooter|Block Hole
fighting|Bloody Roar 2
strategy|Bloons TD 6
puzzle|Bomberman '94
sport|Bomberman Kart
puzzle|Boom Blox
strategy|Bos Wars
rpg|Breath of Fire: Dragon Quarter
action|Cadence of Hyrule
horror|Call of Cthulhu
rpg|Caller's Bane
simulation|Capitalism II
action|Captain Rainbow
sport|Carmageddon: Reincarnation
action|Castlevania: Order of Shadows
horror|Cataclysm: Dark Days Ahead
platformer|Chack'n Pop
shooter|Child of Eden
sport|Chocobo Racing
horror|Choo-Choo Charles
shooter|Chrome
strategy|Civilization II: Test of Time
strategy|Civilization VI: Rise and Fall
fighting|ClayFighter
horror|Clive Barker's Undying
other|Clubhouse Games: 51 Worldwide Classics
strategy|Code Name: S.T.E.A.M.
sport|Colin McRae Rally 3
action|Commandos: Beyond the Call of Duty
strategy|Company of Heroes: Tales of Valor
shooter|Conflict: Denied Ops
rpg|Conquista Online
shooter|Contra: Legacy of War
simulation|Cooking Mama
shooter|Counter-Strike Neo
shooter|Crackdown 2
platformer|Crash Bandicoot: On the Run
horror|Cronos: The New Dawn
sport|Cruis'n USA
adventure|Cruise for a Corpse
rpg|Cube World
shooter|Cyber Hunter
other|DSiWare
shooter|Dark Void
strategy|Darkest Hour: A Hearts of Iron Game
strategy|Darwinia
shooter|Dead Trigger
shooter|Dead Trigger 2
other|Dead or Alive Xtreme Beach Volleyball
fighting|Dead or Alive: Dimensions
platformer|DecapAttack
horror|Dementium II
horror|Dementium: The Ward
platformer|Demon's Crest
action|Devil Kings
fighting|Digimon Rumble Arena
rpg|Digimon Survive
rpg|Digimon World 2
rpg|Digimon World DS
rpg|Digimon World Data Squad
strategy|Disciples: Sacred Lands
rpg|Disgaea 2
sport|Disney Speedstorm
platformer|Disney's Aladdin in Nasira's Revenge
rpg|Divine Divinity
simulation|Doraemon Story of Seasons
shooter|Downwell
puzzle|Dr. Mario World
puzzle|Dr. Mario: Miracle Cure
other|Dragon Ball Heroes
fighting|Dragon Ball Z: Budokai
fighting|Dragon Ball: Raging Blast
rpg|Dragon's Crown
strategy|Dungeons
adventure|Déjà Vu
adventure|Déraciné
platformer|Earthworm Jim 3D
platformer|Ecco: The Tides of Time
action|Elebits
rpg|Elex
strategy|Endless Space 2
strategy|Europa Universalis: Crown of the North
horror|Evil Dead: The Game
action|Evil West
sport|F1 2002
sport|F1 Race Stars
sport|F355 Challenge
sport|FIFA Online
sport|FIFA Online 2
action|Fade to Black
action|Fantastic Four: Rise of the Silver Surfer
fighting|Fate/tiger colosseum
sport|Fight Night Round 3
rpg|Final Fantasy IV: The After Years
rpg|Final Fantasy: The 4 Heroes of Light
rpg|Finding Paradise
rpg|Fire Emblem Warriors: Three Hopes
rpg|Fire Emblem: Mystery of the Emblem
rpg|Fire Emblem: Shadow Dragon
rpg|Fire Emblem: Thracia 776
rpg|Fist of the North Star: Lost Paradise
puzzle|Flappy
sport|FlatOut 3: Chaos & Destruction
adventure|Flight of the Amazon Queen
other|Food Force
sport|Formula One 06
sport|Formula One 99
platformer|Freedom Planet
strategy|Full Spectrum Warrior
shooter|G-Darius
strategy|Gain Ground
strategy|Galactic Civilizations II: Dread Lords
horror|Galerians
other|Game & Watch: Super Mario Bros.
fighting|Gang Beasts
platformer|Gargoyle's Quest
strategy|Genghis Khan
platformer|Gex 3: Deep Cover Gecko
platformer|Gex: Enter the Gecko
shooter|Ghost in the Shell
action|Girl's Garden
simulation|Glory of the Roman Empire
sport|Go Vacation
shooter|GoldenEye: Rogue Agent
action|Goof Troop
rpg|Gorky 17
puzzle|Gotcha
shooter|Gradius III
sport|Grand Prix Circuit
rpg|Graveyard Keeper
rpg|Guild Wars Factions
rpg|Guild Wars Nightfall
fighting|Guilty Gear
fighting|Guilty Gear Isuka
fighting|Guilty Gear X
fighting|Guilty Gear Xrd
other|Guitar Hero Smash Hits
shooter|GunZ: The Duel
platformer|Gyromite
simulation|Hacknet
shooter|Hard Corps: Uprising
sport|Hard Drivin'
rpg|Harvest Moon 2
simulation|Harvest Moon 3D: A New Beginning
rpg|Harvest Moon DS: Grand Bazaar
simulation|Harvest Moon DS: Sunshine Islands
strategy|Heroes of Might and Magic V: Hammers of Fate
platformer|Hillsfar
other|Horizon Worlds
other|Hover!
rpg|I Am Setsuna
shooter|I, Robot
adventure|Ib
platformer|Ice Age 2: The Meltdown
platformer|Ice Age: Dawn of the Dinosaurs
strategy|Imperial Glory
strategy|Imperialism
rpg|Inazuma Eleven 3
rpg|Inazuma Eleven GO
sport|Inazuma Eleven: Victory Road
action|Infamous: Festival of Blood
other|Infiniminer
rpg|Infinite Undiscovery
sport|International Superstar Soccer 98
fighting|Jackie Chan Stuntmaster
fighting|JoJo's Bizarre Adventure
horror|JoJo's Bizarre Adventure: All Star Battle
fighting|JoJo's Bizarre Adventure: Eyes of Heaven
simulation|Job Simulator
other|Just Dance 2023 Edition
other|Just Dance Wii
other|Just Dance: Best Of
fighting|Justice League Task Force
fighting|KOF: Maximum Impact
action|Kaboom!
action|Kameo
strategy|Kessen
horror|Kholat
platformer|Kid Dracula
action|Killer Is Dead
shooter|King & Balloon
other|King's Field II
adventure|King's Quest IV
strategy|Kingdom Rush
fighting|Kirby Battle Royale
action|Kirby Tilt 'n' Tumble
sport|Konami Krazy Racers
rpg|Koudelka
puzzle|Kula World
other|LISA: The Painful
shooter|LawBreakers
action|Left Alive
rpg|Legend of Legaia
action|Lego DC Super-Villains
action|Lego Island
action|Lego The Incredibles
adventure|Leisure Suit Larry 6: Shape Up or Slip Out!
puzzle|Lemmings 2: The Tribes
action|Like a Dragon Gaiden: The Man Who Erased His Name
action|Lionheart: Legacy of the Crusader
rpg|Little King's Story
simulation|Lock On: Modern Air Combat
simulation|LovePlus
horror|Lucius
rpg|Lufia & the Fortress of Doom
rpg|Lunar: Eternal Blue
rpg|Lunar: The Silver Star
action|Mad Max
action|Madagascar: Escape 2 Africa
sport|Madden NFL 08
shooter|Magic Carpet
platformer|Mario Clash
sport|Mario Kart Arcade GP 2
puzzle|Mario vs. Donkey Kong: Mini-Land Mayhem!
action|Mark of the Ninja
rpg|Marvel: Ultimate Alliance 2
rpg|Mass Effect Legendary Edition
strategy|Master of Orion II: Battle at Antares
platformer|Maui Mallard in Cold Shadow
sport|MechWarrior
platformer|Mega Man Anniversary Collection
sport|Mega Man Battle & Chase
strategy|Mega Man Battle Network 2
action|Metal Gear Online
shooter|Metal Slug 6
platformer|Mickey Mousecapade
sport|Midtown Madness 3
rpg|Might and Magic II: Gates to Another World
platformer|Mischief Makers
shooter|Modern Combat 2: Black Pegasus
shooter|Modern Combat 3: Fallen Nation
shooter|Modern Combat: Sandstorm
rpg|Monster Hunter 4
rpg|Monster Hunter Freedom
sport|MotorStorm: Apocalypse
rpg|Mutant Year Zero: Road to Eden
sport|MySims Racing
sport|NBA 2K10
sport|NBA 2K18
sport|NBA 2K20
sport|NHL 07
sport|NHL 13
sport|NHL 14
sport|NHL 16
sport|NHL 18
sport|NHL 19
fighting|Naruto Shippuden: Ultimate Ninja Storm Revolution
adventure|Neon Genesis Evangelion: Girlfriend of Steel 2nd
adventure|Neuromancer
horror|Neverending Nightmares
platformer|Nights: Journey of Dreams
action|Ninja Gaiden Sigma
action|Ninja Gaiden Sigma 2
action|Ninja Gaiden: Dragon Sword
action|No More Heroes 2: Desperate Struggle
simulation|OMSI 2: The Bus Simulator
action|Oceanhorn: Monster of Uncharted Seas
platformer|Only Up!
strategy|Original War
sport|Out Run 2019
sport|OutRun 2
fighting|P.O.W.: Prisoners of War
action|Pac-Man 2: The New Adventures
platformer|Pang
strategy|Panzer General
strategy|Panzer General II
other|Party Animals
fighting|Persona 4 Arena
fighting|Persona 4 Arena Ultimax
other|Persona 4: Dancing All Night
other|Pet Society
rpg|Phantasy Star III
action|Pirates of the Caribbean: The Legend of Jack Sparrow
platformer|Pitfall: The Mayan Adventure
strategy|Planetary Annihilation
strategy|Plants vs. Zombies Heroes
other|Pokémon Art Academy
puzzle|Pokémon Shuffle
adventure|Policenauts
puzzle|Poly Bridge 2
platformer|Prehistorik 2
fighting|Primal Rage
sport|Pro Evolution Soccer Management
simulation|Proteus
sport|Pure
puzzle|Puzzle Bobble 2
puzzle|Puzzle Bobble 3
adventure|Quest for Glory: So You Want to Be a Hero
rpg|Radiant Historia
shooter|Rambo
other|Rappelz
adventure|Raumschiff Titanic
platformer|ReCore
fighting|Real Bout Fatal Fury
shooter|Redneck Rampage
rpg|Renaissance Kingdoms
horror|Resident Evil: Resistance
shooter|Resistance: Burning Skies
other|Rhythm Heaven Megamix
shooter|Ride to Hell: Retribution
sport|Riders Republic
sport|Ridge Racer 2
sport|Ridge Racer 3D
sport|Ridge Racer V
rpg|Rise of the Argonauts
platformer|Risk of Rain
fighting|Rival Schools: United by Fate
action|Road 96
sport|Road Rash
sport|Road Rash II
shooter|RoboCop: Rogue City
other|Rocksmith 2014
rpg|Rogue Galaxy
rpg|Rogue Legacy
strategy|Romance of the Three Kingdoms XIII
rpg|Romancing SaGa 2
sport|SSX
sport|SSX Blur
sport|SSX On Tour
shooter|SWAT 3: Close Quarters Battle
adventure|Sally Face
adventure|Sam & Max: The Devil's Playhouse
fighting|Samurai Shodown VI
action|Samurai Warriors 3
action|Samurai Warriors 4
action|Samurai Warriors 5
shooter|Saros
fighting|Scott Pilgrim vs. the World: The Game
simulation|Scrap Mechanic
platformer|Secret Maryo Chronicles
platformer|Shadow of the Beast
shooter|Shadowgun
shooter|Shadowrun
platformer|Shantae: Risky's Revenge
platformer|Shatterhand
adventure|Sherlock Holmes: The Case of the Silver Earring
shooter|Shogo: Mobile Armor Division
simulation|SimCity Social
adventure|Simon the Sorcerer
action|Sine Mora
adventure|Sinking Island
shooter|Sky Destroyer
other|Smash Hit
action|Smash TV
platformer|Snake Rattle 'n' Roll
fighting|Sonic Blast Man
platformer|Sonic Runners Adventure
action|Sonic X Shadow Generations
platformer|Space Panic
adventure|Space Quest II
adventure|Space Quest III
adventure|Space Quest IV
sport|Speedball
action|Spelunky 2
simulation|Spintires
horror|Spirit Camera: The Cursed Memoir
horror|Splatterhouse
other|Splitgate
action|SpongeBob SquarePants: Legend of the Lost Spatula
sport|Spy Hunter
puzzle|Stacking
strategy|Stalin vs. Martians
shooter|Star Soldier
strategy|Star Wars Battlefront: Renegade Squadron
action|Star Wars Episode I: Battle for Naboo
action|Star Wars Episode I: Jedi Power Battles
simulation|Star Wars: TIE Fighter
shooter|Star Wars: The Empire Strikes Back
simulation|Star Wars: X-Wing Alliance
shooter|Starhawk
simulation|Story of Seasons
simulation|Story of Seasons: Trio of Towns
fighting|Street Fighter EX
shooter|Strife
action|Styx: Master of Shadows
rpg|Styx: Shards of Darkness
strategy|Sudden Strike
strategy|Sudden Strike 4
rpg|Suikoden V
puzzle|Super Bomberman 2
platformer|Super Mario Advance 4: Super Mario Bros. 3
other|Super Monkey Ball 3D
shooter|Super R-Type
sport|Super Soccer
fighting|Super Street Fighter II Turbo
sport|TD Overdrive: The Brotherhood of Speed
action|Takeshi no Chōsenjō
rpg|Tales of Eternia
rpg|Tales of Hearts
fighting|Tatsunoko vs. Capcom: Ultimate All-Stars
shooter|Team Fortress
platformer|Teenage Mutant Ninja Turtles II: Back from the Sewers
platformer|Teenage Mutant Ninja Turtles III: Radical Rescue
action|Teenage Mutant Ninja Turtles: Smash-Up
fighting|Teenage Mutant Ninja Turtles: The Hyperstone Heist
simulation|Terminal Velocity
strategy|Terra Nil
platformer|Teslagrad
sport|Test Drive III: The Passion
sport|Test Drive Off-Road 3
puzzle|Tetris DS
puzzle|Tetris Effect
shooter|The Ball
horror|The Black Mirror
action|The Bugs Bunny Crazy Castle 2
shooter|The Conduit
sport|The Duel: Test Drive II
rpg|The Elder Scrolls V: Skyrim – Hearthfire
sport|The Fast and the Furious
platformer|The Flintstones: The Rescue of Dino & Hoppy
platformer|The Goonies
action|The Incredible Hulk: Ultimate Destruction
sport|The Italian Job
fighting|The King of Fighters '97
fighting|The King of Fighters 2001
fighting|The King of Fighters 2003
fighting|The King of Fighters XII
fighting|The King of Fighters XV
rpg|The Legend of Dragoon
action|The Legend of Zelda: The Wind Waker HD
action|The Legend of the Mystical Ninja
action|The Lord of the Rings: The Fellowship of the Ring
platformer|The Lost Vikings 2
rpg|The Matrix Online
platformer|The NewZealand Story
action|The Simpsons
simulation|The Sims 4: Cats & Dogs
platformer|The SpongeBob SquarePants Movie
horror|The Suffering: Ties That Bind
action|The Testament of Sherlock Holmes
shooter|The Transformers: Mystery of Convoy
adventure|The Whispered World
adventure|Thexder
strategy|Three Kingdoms: Fate of the Dragon
rpg|Throne and Liberty
shooter|Time Pilot
puzzle|Tiny Thief
adventure|Titanic: Adventure Out of Time
adventure|Titanic: Honor and Glory
fighting|Tobal No. 1
action|ToeJam & Earl
other|Togainu no Chi
simulation|Tokyo Jungle
shooter|Tom Clancy's Ghost Recon Phantoms
shooter|Tom Clancy's Rainbow Six: Lockdown
platformer|Tomba!
simulation|Tomodachi Collection
shooter|Tomorrow Never Dies
sport|Tony Hawk's Pro Skater 5
rpg|Toontown Online
rpg|Torment: Tides of Numenera
strategy|Total War: Shogun 2: Fall of the Samurai
simulation|Totally Accurate Battle Simulator
shooter|Touhou Eiyashou ~ Imperishable Night
shooter|Touhou Fuujinroku ~ Mountain of Faith
shooter|Touhou Shinreibyou ~ Ten Desires
sport|TrackMania Turbo
shooter|Transformers: Revenge of the Fallen
simulation|Trauma Center: Second Opinion
shooter|Tribes: Ascend
adventure|True Tears
shooter|Turning Point: Fall of Liberty
shooter|Turok 2: Seeds of Evil
platformer|Ty the Tasmanian Tiger
simulation|Tycoon City: New York
sport|UEFA Champions League 2006-2007
horror|Until Dawn: Rush of Blood
action|Up
fighting|Urban Reign
sport|V-Rally 3
rpg|Valkyria Chronicles III
rpg|Valkyria: Azure Revolution
action|Vector
platformer|Vectorman
platformer|Viewtiful Joe
sport|Vigilante 8: 2nd Offense
sport|Virtua Tennis 2009
rpg|Voyage Century Online
sport|WWF SmackDown! 2: Know Your Role
sport|WWF SmackDown! Just Bring It
sport|WWF WrestleMania 2000
shooter|War Robots
fighting|War of the Monsters
strategy|Wargroove
strategy|Warhammer 40,000: Dawn of War – Dark Crusade
action|WarioWare: Snapped!
action|Warriors: Legends of Troy
action|Wet
rpg|Wikigacha
shooter|Wild Guns
shooter|Will Rock
simulation|Wing Commander
sport|Winter Games
sport|Wipeout 64
rpg|Wizard101
platformer|World of Illusion Starring Mickey Mouse and Donald Duck
strategy|Worms Reloaded
strategy|Worms Ultimate Mayhem
strategy|Worms: A Space Oddity
strategy|Worms: Open Warfare 2
strategy|Worms: The Director's Cut
fighting|X-Men: Mutant Academy
action|X2: Wolverine's Revenge
simulation|X3: Reunion
other|XBill
other|Xenon 2: Megablast
action|Yars' Revenge
strategy|Yu-Gi-Oh! Forbidden Memories
action|Zelda's Adventure
horror|Zombi
shooter|Zombie Nation
platformer|Zombie Tsunami
shooter|Zone of the Enders
simulation|eCrew Development Program
shooter|1941: Counter Attack
fighting|3 Ninjas Kick Back
action|300: March to Glory
shooter|50 Cent: Blood on the Sand
shooter|50 Cent: Bulletproof
action|720°
rpg|7th Dragon
adventure|80 Days
platformer|A Boy and His Blob: Trouble on Blobolonia
adventure|A Vampyre Story
shooter|Abadox
platformer|Adventure Time: Hey Ice King! Why'd You Steal Our Garbage?!!
action|Adventures in the Magic Kingdom
platformer|Aero the Acro-Bat 2
sport|AeroGauge
strategy|Afterlife
strategy|Age of Empires II HD: The African Kingdoms
strategy|Age of Empires: Castle Siege
strategy|Age of Wonders II: The Wizard's Throne
strategy|Age of Wonders III
strategy|Age of Wonders: Planetfall
shooter|Air Buster
shooter|Air Fortress
simulation|Airfix Dogfighter
horror|Akai Ito
rpg|Akuma-kun
rpg|Albion Online
strategy|Alexander
action|Alfred Chicken
shooter|Alien Resurrection
horror|Amnesia: The Bunker
fighting|Anarchy Reigns
rpg|Angry Birds Evolution
puzzle|Angry Birds Fight!
platformer|Animaniacs
adventure|Anonymous;Code
adventure|Another Code: R – A Journey into Lost Memories
rpg|Arc the Lad
rpg|Arcania
rpg|Arknights: Endfield
rpg|Armello
shooter|Armored Core 2
sport|Armored Core: For Answer
shooter|Armored Core: Master of Arena
shooter|Armored Core: Project Phantasma
strategy|Army Men: RTS
shooter|Army of Two: The Devil's Cartel
adventure|As Dusk Falls
sport|Asphalt: Urban GT 2
platformer|Assault Suits Valken 2
platformer|Asterix
fighting|Astro Boy: Omega Factor
puzzle|Ataxx
action|Atic Atac
adventure|Atlantis: The Lost Tales
action|Attack on Titan
adventure|BTS World
action|Back to the Future
strategy|Bad North
strategy|Balance of Power
rpg|Baldur's Gate: Dark Alliance II
rpg|BanG Dream! Girls Band Party!
rpg|Bandit Kings of Ancient China
platformer|Banjo-Kazooie: Grunty's Revenge
platformer|Barbie
fighting|Batman Beyond: Return of the Joker
adventure|Batman: The Enemy Within
strategy|Battalion Wars
fighting|Battle Stadium D.O.N
strategy|Battlefleet Gothic: Armada
strategy|Battlestations: Midway
fighting|Beat Down: Fists of Vengeance
strategy|Beholder
action|Ben 10 Ultimate Alien: Cosmic Destruction
rpg|Beyond Divinity
other|Bible Adventures
puzzle|Binary Land
platformer|Bio Menace
fighting|Black Belt
horror|Blair Witch
puzzle|Blast Corps
puzzle|Blockout
platformer|Bomberman Hero
platformer|Boogerman: A Pick and Flick Adventure
puzzle|Bookworm
puzzle|Brain Age: Concentration Training
platformer|Bridge Constructor Portal
adventure|Broken Sword II: The Smoking Mirror
adventure|Broken Sword: The Angel of Death
shooter|Brothers in Arms DS
shooter|Brothers in Arms: D-Day
platformer|Bruce Lee
platformer|Bubsy in: Claws Encounters of the Furred Kind
fighting|Buffy the Vampire Slayer: Chaos Bleeds
platformer|Bugs Bunny & Taz: Time Busters
sport|Bump 'n' Jump
other|Bust a Groove
puzzle|Bust-a-Move Universe
shooter|Cabal
shooter|Call of Duty: Black Ops – Zombies
shooter|Call of Duty: Warzone Mobile
puzzle|Call of the Sea
horror|Calling
sport|Cars 3: Driven to Win
sport|Cars Mater-National Championship
fighting|Cartoon Network: Punch Time Explosion
action|Castlevania: The Dracula X Chronicles
action|Catwoman
action|Challenger
rpg|Champions of Regnum
sport|Championship Manager
strategy|Chariots of War
platformer|Chicken Run
action|Chivalry 2
simulation|Cities XXL
strategy|Classic Empire
horror|Clock Tower II: The Struggle Within
puzzle|Clubhouse Games
rpg|Code of Princess
sport|Colin McRae Rally 04
strategy|Command & Conquer: Red Alert 3 – Uprising
strategy|Computer Bismarck
action|Concrete Genie
adventure|Conker's Pocket Tales
sport|Crash 'n' the Boys: Street Challenge
strategy|Crash Team Rumble
puzzle|Crayon Physics Deluxe
shooter|Crisis Force
sport|Cruis'n World
action|Crusader: No Remorse
horror|Cryostasis: Sleep of Reason
other|DX-Ball
action|Daemon X Machina
shooter|Damnation
other|Dance Central 3
platformer|Dandara
shooter|Darius Twin
adventure|Dark Fall
adventure|Dark Seed
rpg|Darkstone
shooter|Darkwatch
rpg|Dauntless
horror|Daylight
shooter|Dead Space: Extraction
strategy|Demigod
simulation|Descent: FreeSpace – The Great War
other|Detective Pikachu Returns
simulation|Devil's Crush
fighting|Die Hard Arcade
shooter|Die Hard Trilogy
puzzle|Digger
rpg|Digimon World 4
rpg|Digimon World Re:Digitize
rpg|Digital Devil Story: Megami Tensei II
horror|Directive 8020
action|Disaster Report
rpg|Disgaea 5
action|Disney Infinity 3.0
action|Disney Universe
puzzle|Doodle God
rpg|Doom RPG
platformer|Door Door
puzzle|Dorfromantik
fighting|Dragon Ball GT: Final Bout
fighting|Dragon Ball Z Side Story: Plan to Eradicate the Saiyans
rpg|Dragon Ball Z: Attack of the Saiyans
fighting|Dragon Ball Z: Budokai 3
fighting|Dragon Ball: Raging Blast 2
rpg|Dragon Quest Monsters: Joker
rpg|Dragon Quest Swords
rpg|Dragon Slayer: The Legend of Heroes
rpg|DragonStrike
rpg|Drakengard 2
simulation|Dream Daddy: A Dad Dating Simulator
action|Dungeon Crawl Stone Soup
rpg|Dungeon Siege: Legends of Aranna
sport|EA Sports FC Online
sport|EA Sports UFC 3
strategy|Earth 2160
adventure|Echo Night
platformer|Ed, Edd n Eddy: The Mis-Edventures
shooter|Einhänder
other|Electroplankton
strategy|Endless Legend
simulation|Endless Ocean
sport|Everybody's Golf
sport|Everybody's Golf 3
sport|Everybody's Golf 4
sport|Everybody's Golf 6
simulation|F-15 Strike Eagle II
sport|F1 2001
sport|F1 24
sport|FIFA Manager 10
sport|FIFA Manager 11
rpg|Fable: The Journey
fighting|Faith Fighter
action|Family Guy: Back to the Multiverse
rpg|Fantasy Life
action|Fantasy World Dizzy
shooter|Fantasy Zone
rpg|Farmerama
sport|Fast RMX
fighting|Fatal Fury: City of the Wolves
fighting|Fate/unlimited codes
sport|Fight Night Round 2
simulation|Final Fantasy Crystal Chronicles: My Life as a King
rpg|Final Fantasy Dimensions
rpg|Final Fantasy Legend III
rpg|Final Fantasy Tactics: The War of the Lions
fighting|Final Fight Revenge
rpg|Fire Emblem Gaiden
rpg|Fire Emblem: Genealogy of the Holy War
action|Fist of the North Star
adventure|Five Nights at Freddy's: Into the Pit
horror|Five Nights at Freddy's: Special Delivery
sport|Football Manager 2008
sport|Football Manager 2011
sport|Football Manager 2012
sport|Football Manager 2014
sport|Football Manager 2016
sport|Formula One 2000
sport|Formula One 2001
sport|Formula One 2003
sport|Formula One Championship Edition
simulation|FreeSpace 2
rpg|Freedom Force
strategy|Galactic Civilizations
strategy|Gangsters: Organized Crime
action|Gaplus
strategy|Genghis Khan II: Clan of the Gray Wolf
platformer|Glover
fighting|Godzilla: Destroy All Monsters Melee
fighting|Golden Axe: The Revenge of Death Adder
rpg|Gothic II: Night of the Raven
fighting|Grabbed by the Ghoulies
shooter|Gradius V
other|Granado Espada
fighting|Grand Chase
other|Green Day: Rock Band
strategy|Ground Control
shooter|Gumshoe
shooter|Half-Life 2: Survivor
shooter|Halo: Spartan Strike
adventure|Harmonia
simulation|Harvest Moon GB
rpg|Haunted Chocolatier
strategy|Hearts
shooter|Heavy Barrel
action|Heavy Metal: F.A.K.K. 2
horror|Hellnight
action|Herc's Adventures
action|Heretic II
strategy|Heroes of Might and Magic II: The Price of Loyalty
action|Heroes of the Lance
action|Hidden Agenda
puzzle|Homescapes
rpg|Hortensia Saga: Ao no Kishidan
action|Hulk
simulation|IL-2 Sturmovik: Birds of Prey
rpg|Icewind Dale: Heart of Winter
strategy|Imperia Online
shooter|In the Hunt
rpg|Inazuma Eleven GO 2: Chrono Stone
platformer|Indiana Jones' Greatest Adventures
simulation|Industry Giant II
shooter|Insurgency: Sandstorm
fighting|International Karate
shooter|Inversion
action|Iron Man VR
platformer|James Pond 2: Codename: RoboCod
platformer|James Pond: Underwater Agent
other|Just Dance Now
platformer|Karnov
sport|Kick Off
platformer|Kid Chameleon
shooter|Kill.switch
rpg|King's Bounty: Armored Princess
adventure|King's Quest III
shooter|Kingpin: Life of Crime
sport|Kirby's Dream Buffet
platformer|Kirby: Nightmare in Dream Land
action|Knack 2
fighting|Knights of the Round
platformer|Konami Wai Wai World
rpg|Lands of Lore: The Throne of Chaos
action|Landstalker
rpg|Langrisser II
puzzle|Last Day of June
adventure|Last Window: The Secret of Cape West
other|Lego Rock Band
shooter|Lemony Snicket's A Series of Unfortunate Events
action|Link: The Faces of Evil and Zelda: The Wand of Gamelon
simulation|Little Computer People
sport|LittleBigPlanet Karting
platformer|LocoRoco 2
action|Lost in Blue
sport|Madden NFL 09
rpg|Magia Record
strategy|Majesty: The Fantasy Kingdom Sim
action|Majin and the Forsaken Kingdom
rpg|Mana Khemia: Alchemists of Al-Revis
shooter|Marathon
rpg|Mario Golf: Advance Tour
sport|Mario Tennis: Ultra Smash
puzzle|Mario vs. Donkey Kong: Minis March Again!
puzzle|Mario vs. Donkey Kong: Tipping Stars
other|Marvel Heroes
fighting|Marvel Nemesis: Rise of the Imperfects
strategy|Marvel Snap
rpg|Mass Effect Infiltrator
puzzle|McPixel
simulation|MechWarrior 2: 31st Century Combat
simulation|MechWarrior 4: Vengeance
action|Mega Man II
action|Mega Man Legends 2
platformer|Mega Man Xtreme 2
action|Mega Man Zero 2
action|Mega Man Zero 3
action|Mega Man Zero 4
rpg|Megadimension Neptunia VII
shooter|Mercs
action|Metal Gear Solid Mobile
shooter|Metal Slug Advance
sport|Metropolis Street Racer
puzzle|Microsoft Entertainment Pack
rpg|Might and Magic V: Darkside of Xeen
action|MindsEye
action|Mission: Impossible – Operation Surma
adventure|Mixtape
rpg|Monster Hunter Stories 2: Wings of Ruin
sport|Monster Truck Madness
puzzle|Monument Valley 2
action|Mordhau
sport|Motor Toon Grand Prix
sport|MotorStorm: Arctic Edge
shooter|Mushihimesama
shooter|My Friend Pedro
adventure|MySims Agents
shooter|NAM-1975
sport|NBA 2K16
sport|NBA 2K2
sport|NBA 2K3
sport|NBA Live 09
sport|NBA Live 10
sport|NBA Live 2001
rpg|NEO: The World Ends With You
sport|NHL 15
fighting|Naruto Shippuden: Ultimate Ninja Storm Generations
action|Naruto: The Broken Bond
action|Neon Genesis Evangelion
simulation|Neon Genesis Evangelion: Ayanami Raising Project
platformer|Never Alone
rpg|Neverwinter Nights: Hordes of the Underdark
fighting|Night Slashers
horror|NightCry
action|Ninja Blade
platformer|Ninja-Kid
action|Noita
rpg|Of Orcs and Men
rpg|Ogre Battle: The March of the Black Queen
rpg|One Piece Odyssey
action|One Piece: Pirate Warriors
action|One Piece: Pirate Warriors 2
action|One Piece: Pirate Warriors 4
simulation|OpenCity
shooter|Operation Flashpoint: Red River
sport|OutRunners
action|Overlord II
shooter|P.N.03
platformer|Pac-Man World 3
puzzle|Pac-Mania
platformer|Pandemonium!
rpg|Pandora's Tower
rpg|Panzer Dragoon Saga
strategy|Paragon
platformer|Parasol Stars: The Story Of Rainbow Islands 2
other|Patapon 2
rpg|Pathfinder: Kingmaker
simulation|Patrician IV
action|Penguin Adventure
rpg|Persona 2: Innocent Sin
rpg|Persona 4 Revival
horror|Phantasmagoria: A Puzzle of Flesh
rpg|Phantasy Star Online 2
rpg|Phantasy Star Universe
puzzle|Picross DS
strategy|Pizza Tycoon
strategy|Planetbase
rpg|Pocket Mortys
puzzle|Pokémon Battle Trozei
rpg|Pokémon Blue
other|Pokémon Home
puzzle|Pokémon Picross
action|Pokémon Rumble U
puzzle|Poly Bridge
rpg|Pool of Radiance
strategy|Populous II: Trials of the Olympian Gods
action|Predator: Concrete Jungle
shooter|Primal Carnage
rpg|Project X Zone 2
action|Psycho Soldier
platformer|Pulseman
puzzle|Pushmo
puzzle|Puyo Puyo Tetris 2
puzzle|Puzzle Pirates
puzzle|Puzznic
rpg|Pyre
shooter|R-Type III: The Third Lightning
sport|R.B.I. Baseball
sport|R: Racing Evolution
action|Rabbids Go Home
sport|Racer
shooter|Radar Scope
shooter|Radiant Silvergun
fighting|Rage of the Dragons
rpg|Ragnarok Online 2: The Gate of the World
action|Raiders of the Lost Ark
strategy|Railway Empire
action|Rambo: The Video Game
strategy|Rampart
other|Rayman Raving Rabbids: TV Party
fighting|Real Bout Fatal Fury 2: The Newcomers
strategy|Rebel Inc.
shooter|Red Steel 2
other|Rhythm Thief & the Emperor’s Treasure
shooter|Ring of Elysium
sport|Road Rash 3
platformer|Rocket Knight Adventures
action|Rogue Company
shooter|Rogue Warrior
strategy|Romance of the Three Kingdoms
strategy|Romance of the Three Kingdoms II
strategy|Romance of the Three Kingdoms IV: Wall of Fire
strategy|Romance of the Three Kingdoms XIV
sport|Rumble Roses
adventure|Runaway 2: The Dream of the Turtle
adventure|Runaway: A Road Adventure
action|Rune
shooter|S4 League
sport|SSX Tricky
shooter|SWAT 4: The Stetchkov Syndicate
rpg|SaGa Frontier 2
fighting|Saint Seiya: Soldiers' Soul
adventure|Sam & Max Beyond Time and Space
fighting|Samurai Shodown Sen
puzzle|Saturn Bomberman
horror|Saw II: Flesh & Blood
action|Scribblenauts Unlimited
adventure|Secret Files: Tunguska
rpg|Segagaga
fighting|Sengoku 3
shooter|Serious Sam: Next Encounter
shooter|Serious Sam: The Second Encounter
strategy|Seven Kingdoms
rpg|Shadow Hearts
rpg|Shadow Hearts: Covenant
action|Shadow of Rome
adventure|Shadowgate
platformer|Shantae and the Pirate's Curse
platformer|Shantae: Half-Genie Hero
action|Sheep, Dog 'n' Wolf
rpg|Shin Megami Tensei IV: Apocalypse
rpg|Shining the Holy Ark
fighting|Shrek SuperSlam
shooter|SiN
sport|Sid Meier's SimGolf
sport|Side Pocket
horror|Silent Hill: The Short Message
simulation|Silent Hunter 4: Wolves of the Pacific
rpg|Silent Storm
shooter|Silver Surfer
simulation|SimTunes
adventure|Simon the Sorcerer 3D
shooter|Sin & Punishment: Star Successor
simulation|Slime Rancher 2
sport|Smuggler's Run
shooter|Sniper Ghost Warrior Contracts
action|Sniper Ghost Warrior Contracts 2
shooter|Soldier of Fortune: Payback
platformer|Somari
action|Sonic Boom: Shattered Crystal
puzzle|Sonic Eraser
platformer|Sonic Jump Fever
other|Sonic the Hedgehog's Gameworld
rpg|Sorcerian
fighting|Soulcalibur: Broken Destiny
rpg|South Park: Phone Destroyer
shooter|Soviet Strike
other|Space Channel 5: Part 2
strategy|Space Colony
adventure|Space Quest 6
adventure|Space Quest V
platformer|Spider-Man Unlimited
action|Spider-Man: Return of the Sinister Six
rpg|Spiral Knights
sport|Sports Champions
platformer|Spyro: Season of Ice
shooter|Star Force
strategy|Star Trek: Armada
action|Star Wars Rogue Squadron II: Rogue Leader
action|Star Wars Rogue Squadron III: Rebel Strike
sport|Star Wars: Galactic Racer
simulation|Star Wars: X-Wing vs. TIE Fighter
adventure|Star Wars: Yoda Stories
rpg|Starflight
simulation|Startopia
platformer|SteamWorld Dig
rpg|Sudeki
puzzle|Suika Game
adventure|Sukisho
puzzle|Super Bomberman 5
action|Super Mario Advance
platformer|Super Monkey Ball 2
platformer|Super Monkey Ball: Banana Blitz
platformer|Super Star Wars: The Empire Strikes Back
simulation|SuperPower 2
action|Superman Returns
sport|Supersonic Acrobatic Rocket-Powered Battle-Cars
strategy|Supreme Ruler 2020
shooter|Sven Co-op
rpg|Sword Art Online: Hollow Realization
rpg|Sword Art Online: Infinity Moment
rpg|Sword Art Online: Lost Song
action|Syphon Filter: Dark Mirror
action|Syphon Filter: The Omega Strain
action|Tail Concerto
other|Tails and the Music Maker
rpg|Tales of Rebirth
rpg|Tales of Symphonia: Dawn of the New World
rpg|Tear Ring Saga
platformer|Teenage Mutant Ninja Turtles: Manhattan Missions
fighting|Teenage Mutant Ninja Turtles: Mutant Melee
fighting|Teenage Mutant Ninja Turtles: Turtles in Time Re-Shelled
adventure|Telling Lies
shooter|Tempest 2000
action|Tenchu: Fatal Shadows
shooter|Terminator: Resistance
sport|Test Drive 2001
sport|Test Drive 5
sport|Test Drive Cycles
sport|Test Drive Off-Road Wide Open
sport|Test Drive: Ferrari Racing Legends
shooter|The 3-D Battles of Worldrunner
platformer|The Addams Family
fighting|The Adventures of Bayou Billy
platformer|The Adventures of Lomax
rpg|The Ascent
rpg|The Battle Cats
platformer|The Bugs Bunny Birthday Blowout
shooter|The Bureau: XCOM Declassified
action|The Cursed Crusade
adventure|The Dagger of Amon Ra
horror|The Dark Pictures Anthology: The Devil in Me
rpg|The Elder Scrolls Adventures: Redguard
platformer|The Emperor's New Groove
strategy|The Eye of Judgment
platformer|The Flintstones
platformer|The Flintstones: The Surprise at Dinosaur Peak
platformer|The Goonies II
adventure|The House in Fata Morgana
shooter|The House of the Dead III
other|The Impossible Game
horror|The Inpatient
fighting|The King of Fighters 2002
fighting|The King of Fighters XIV
puzzle|The Last Guy
rpg|The Legend of Heroes: Trails from Zero
rpg|The Legend of Heroes: Trails of Cold Steel
action|The Legend of Zelda: Oracle of Ages
action|The Little Mermaid
strategy|The Lords of Midnight
action|The Mask
platformer|The Misadventures of Tron Bonne
action|The Ooze
adventure|The Pink Panther: Passport to Peril
platformer|The Simpsons: Bart vs. the World
platformer|The Simpsons: Bart's Nightmare
simulation|The Sims Social
rpg|The Temple of Elemental Evil
platformer|The Unfinished Swan
adventure|The Void
horror|The Witch's House
puzzle|Thomas Was Alone
shooter|Thunder Force II
action|Time Commando
shooter|Time Crisis
other|Timon & Pumbaa's Jungle Games
platformer|Tiny Toon Adventures 2: Trouble in Wackyland
platformer|Toki
rpg|Tokyo Xanadu
action|Tomb Raider: Curse of the Sword
platformer|Tonic Trouble
sport|Tony Hawk's Pro Skater 1 + 2
other|Tony Hawk's Pro Skater HD
sport|Tony Hawk: Ride
sport|Top Gear
sport|Top Gear 2
sport|Top Spin 3
sport|Top Spin 4
strategy|Total War Saga: Troy
shooter|Touhou Chireiden ~ Subterranean Animism
shooter|Touhou Kanjuden ~ Legacy of Lunatic Kingdom
other|Toy Story Mania!
sport|TrackMania Nations
simulation|Train Fever
shooter|Truxton
other|Turochamp
action|Turok
shooter|Turok: Evolution
shooter|Twinkle Star Sprites
rpg|Two Worlds
rpg|Two Worlds II
strategy|UFO: Afterlight
rpg|Ultima Underworld II: Labyrinth of Worlds
fighting|Undercover Cops
action|Underwurlde
rpg|Unicorn Overlord
rpg|Unlimited Saga
action|Urban Chaos
adventure|Uta no Prince-sama
simulation|VA-11 HALL-A
rpg|Valkyrie Profile 2: Silmeria
sport|Vancouver 2010
rpg|Vandal Hearts
simulation|Vega Strike
shooter|Verdun
strategy|Vikings: War of Clans
rpg|Vindictus
simulation|Vintage Story
fighting|Virtua Fighter 4
sport|Virtua Tennis 3
action|Virtual Bart
horror|Visage
sport|WWE 2K23
sport|WWE 2K24
sport|WWE Raw
sport|WWF SmackDown!
sport|Walt Disney World Quest: Magical Racing Tour
strategy|WarGames: Defcon 1
strategy|Wargame: European Escalation
strategy|Warhammer 40,000: Dawn of War III
strategy|Warhammer 40,000: Dawn of War – Soulstorm
other|WarioWare: Move It!
action|Watchmen: The End Is Nigh
action|Way of the Samurai
puzzle|We Love Katamari
sport|We Ski
sport|What the Golf?
rpg|WildStar
simulation|Wing Commander III: Heart of the Tiger
rpg|Wizardry IV: The Return of Werdna
shooter|Wizball
platformer|Wonder Boy III: Monster Lair
sport|World Championship Soccer
sport|World Cup USA '94
rpg|World of Final Fantasy
strategy|Worms 2: Armageddon
puzzle|Worms Blast
strategy|Worms Revolution
action|Worms Rumble
action|X-Men
simulation|X3: Terran Conflict
other|X4: Foundations
simulation|X: Beyond the Frontier
strategy|Xenonauts
rpg|Xenosaga Episode III
adventure|Year Walk
rpg|Yo-kai Watch
other|Yo-kai Watch 2
strategy|Yu-Gi-Oh! Duel Links
platformer|Yōkai Dochuki
fighting|Zeno Clash II
horror|Zombie Army 4: Dead War
fighting|Zombie Revenge
sport|Zwift
shooter|007: Licence to Kill
adventure|2064: Read Only Memories
action|2Dark
horror|40 Winks
adventure|428: Shibuya Scramble
sport|4D Sports Boxing
sport|4x4 EVO 2
other|64 de hakken!! Tamagotchi - Min'na de Tamagotchi World
platformer|A Nightmare on Elm Street
platformer|A Story About My Uncle
simulation|A3!
other|ABBA: You Can Dance
sport|AEW Fight Forever
sport|Action Fighter
puzzle|Actionloop
other|Addiction Pinball
shooter|Adrift
action|Advent Rising
action|Adventure Time: Explore the Dungeon Because I Don't Know!
rpg|AdventureQuest
adventure|Adventureland
shooter|Adventures of Dino Riki
shooter|Aero Fighters 3
adventure|Again
simulation|Against the Storm
strategy|Age of Empires II HD: Rise of the Rajas
rpg|Age of Pirates: Caribbean Tales
strategy|Age of Wonders: Shadow Magic
sport|Air Boarder 64
rpg|Alchemy Stars
action|Alien 3
shooter|Alien Breed 3D
shooter|Alien Rage
strategy|Aliens vs. Predator: Extinction
platformer|Alisia Dragoon
other|Allods Online
shooter|Alpha Mission
rpg|Alundra 2
other|Alvin and the Chipmunks
action|Animaniacs: The Great Edgar Hunt
action|Another Century's Episode: R
horror|Ao Oni
sport|Arch Rivals
other|Arkanoid: Revenge of Doh
strategy|Armies of Exigo
shooter|Armored Core 2: Another Age
shooter|Armored Core: Nine Breaker
shooter|Armored Core: Verdict Day
shooter|Army Men: Air Attack
shooter|Army Men: Sarge's War
fighting|Art of Fighting 2
strategy|Ascendancy
sport|Asphalt 3: Street Rules
sport|Asphalt 4: Elite Racing
sport|Asterix at the Olympic Games
rpg|Atelier Totori: The Adventurer of Arland
action|Atomfall
puzzle|Atomic Bomberman
adventure|Atri: My Dear Moments
other|Audition Online
rpg|Aura Kingdom
sport|Auto Modellista
strategy|Awesomenauts
shooter|B-Wings
action|BIONICLE
rpg|Baldur's Gate: Enhanced Edition
other|Banana Kong
rpg|Banishers: Ghosts of New Eden
shooter|Baraduke
fighting|Barbarian: The Ultimate Warrior
adventure|Barnyard
sport|Baseball Stars
sport|Baseball Stars Professional
sport|Bases Loaded
action|Batman & Robin
action|Batman: Arkham Shadow
action|Batman: Dark Tomorrow
action|Batman: The Brave and the Bold – The Videogame
action|Beavis and Butt-head
action|Below
rpg|Berserk and the Band of the Hawk
adventure|Big Walk
platformer|Billy Hatcher and the Giant Egg
adventure|Black Mirror II: Reigning Evil
platformer|Black Tiger
strategy|Bladestorm: The Hundred Years' War
fighting|BlazBlue: Continuum Shift
other|BlazBlue: Cross Tag Battle
fighting|Bleach: The Blade of Fate
platformer|Blinx: The Time Sweeper
strategy|Blitzkrieg 2
sport|Blood Bowl
strategy|Bloodline Champions
horror|Blue Stinger
action|Body Harvest
rpg|Boktai: The Sun Is in Your Hand
adventure|Boku no Natsuyasumi
puzzle|Bomberman
puzzle|Bomberman Jetters
puzzle|Bomberman Land Touch!
puzzle|Bomberman Max 2
other|Book of Spells
shooter|Bright Memory
adventure|Broken Sword 5: The Serpent's Curse
fighting|Budokan: The Martial Spirit
action|Bugs Bunny Rabbit Rampage
platformer|Bugs Bunny in Double Trouble
action|Bujingai
shooter|Burning Rangers
simulation|Bus Simulator 21
fighting|Bushido Blade
platformer|Buzz Lightyear of Star Command
strategy|C-evo
adventure|CSI: 3 Dimensions of Murder
adventure|CSI: Dark Motives
strategy|Call of Duty: Heroes
shooter|Call of Duty: Modern Warfare 3 – Defiance
fighting|Capcom vs. SNK: Millennium Fight 2000
sport|Carmageddon TDR 2000
horror|Carrion
adventure|Case Closed: The Mirapolis Investigation
strategy|Castle Story
action|Castle of the Winds
rpg|Cat Quest
simulation|Cell to Singularity
puzzle|Championship Lode Runner
action|Chaos Legion
adventure|Chaos on Deponia
rpg|Children of Morta
platformer|Chuck Rock
simulation|Cities XL 2012
rpg|Citizen Sleeper
strategy|Civilization III: Conquests
strategy|Civilization III: Play the World
strategy|Civilization Revolution 2
other|Clicker Heroes
rpg|Cloudpunk
action|Code Lyoko: Quest for Infinity
simulation|Colony Wars
puzzle|Columns III
other|Command & Conquer: Tiberium Alliances
platformer|Congo Bongo
strategy|Conquiztador
action|Constantine
action|Contra ReBirth
other|Cooking Guide: Can't Decide What to Eat?
shooter|Crab Game
fighting|Crude Buster
action|Crusader of Centy
puzzle|Crystal Castles
horror|D2
sport|DONKEY.BAS
other|Dance Central 2
shooter|Danmaku Amanojaku ~ Impossible Spell Card
fighting|Daredevil
shooter|Darius II
rpg|Darklands
fighting|Darkstalkers: The Night Warriors
sport|Daytona USA 2
fighting|Dead or Alive 5 Last Round
fighting|Dead or Alive 5 Ultimate
other|Dead or Alive Paradise
other|Dead or Alive Xtreme 2
shooter|Dead to Rights
other|Deadlight
sport|Deca Sports
fighting|Def Jam: Icon
puzzle|Deflektor
shooter|Demon Attack
fighting|Dengeki Bunko Fighting Climax
adventure|Depression Quest
shooter|Descent 3
action|Desert Demolition
shooter|Detana!! TwinBee
rpg|Devil Summoner: Raidou Kuzunoha vs. The Soulless Army
action|Dicey Dungeons
action|Die Hard
sport|Die Hard Trilogy 2: Viva Las Vegas
rpg|Digimon Story: Cyber Sleuth - Hacker's Memory
action|Disaster Report 4 Plus: Summer Memories
action|Disaster: Day of Crisis
adventure|Discworld
adventure|Discworld Noir
rpg|Disgaea 3
rpg|Disgaea 4
rpg|Disgaea 6: Defiance of Destiny
action|Disney Infinity 2.0: Marvel Super Heroes
simulation|Disney Magic Kingdoms
puzzle|Disney Tsum Tsum
adventure|Disney's Magical Mirror Starring Mickey Mouse
shooter|Disruptor
action|Dog's Life
other|Donald Duck's Playground
adventure|Dracula 3: The Path of the Dragon
other|Dragon Ball Online
fighting|Dragon Ball Z: Budokai 2
fighting|Dragon Ball Z: Budokai Tenkaichi 3
fighting|Dragon Ball Z: Burst Limit
fighting|Dragon Ball Z: Infinite World
fighting|Dragon Ball Z: Super Butōden
fighting|Dragon Ball Z: Ultimate Tenkaichi
strategy|Dragon Force
rpg|Dragon Slayer
rpg|Dragon Warrior Monsters
other|Dragonica
rpg|Drakensang Online
rpg|Drakensang: The Dark Eye
action|Drawn to Life
horror|Dredge
action|Duck Game
platformer|DuckTales: The Quest for Gold
shooter|Duke Nukem: Zero Hour
other|Dynasty Warriors: Gundam
action|Dynasty Warriors: Origins
simulation|Dyson Sphere Program
other|EA Sports UFC 2
action|ESWAT: City Under Siege
horror|Emily Wants to Play
sport|Enthusia Professional Racing
adventure|Erica
rpg|Eternal Ring
rpg|Etrian Mystery Dungeon
rpg|Etrian Odyssey
simulation|Europa 1400: The Guild
adventure|Ever 17: The Out of Infinity
rpg|Ever Oasis
shooter|Exerion
rpg|Expeditions: Conquistador
rpg|Eye of the Beholder II: The Legend of Darkmoon
simulation|F-15 Strike Eagle
simulation|F-15 Strike Eagle III
horror|F.E.A.R. Extraction Point
shooter|FBC: Firebreak
sport|FIFA 06: Road to FIFA World Cup
sport|FIFA Online 3
sport|FIFA World
adventure|Fantastic Dizzy
sport|Fast & Furious Crossroads
fighting|Fatal Fury: Wild Ambition
rpg|Fate
other|Feel the Magic: XY/XX
action|Fester's Quest
fighting|Fighting Force 2
rpg|Final Fantasy Crystal Chronicles: Echoes of Time
rpg|Final Fantasy Legend II
puzzle|Fishdom
fighting|Fist of the North Star: Ken's Rage
sport|FlatOut 4: Total Insanity
action|Flushed Away
sport|Football Manager 2005
sport|Football Manager 2006
sport|Football Manager 2010
sport|Football Manager 2015
sport|Football Manager 2017
sport|Football Manager 2020
sport|Football Manager Live
shooter|Formation Z
sport|Formula One 05
sport|Formula One 2002
other|Fortnite Creative
platformer|Fortune Street
rpg|Freedom Force vs the 3rd Reich
shooter|Front Line
rpg|Front Mission 3
simulation|Frontier: Elite II
other|G-LOC: Air Battle
shooter|G-Police
sport|GKART
action|Gangstar Vegas
puzzle|Gardenscapes
rpg|Gauntlet Dark Legacy
action|Gauntlet Legends
shooter|Generation Zero
action|Genji: Dawn of the Samurai
action|Genji: Days of the Blade
rpg|Getsu Fūma Den
shooter|Giga Wing
strategy|Gladiatus
rpg|Gnosia
fighting|Godzilla: Save the Earth
rpg|Golden Axe Warrior
sport|Golf With Your Friends
other|Gorillas
rpg|Gothic 3: Forsaken Gods
shooter|Gradius II
sport|Grand Prix 2
sport|Grand Prix 3
sport|Grand Prix 4
shooter|Gravitar
rpg|Growlanser
action|Guilty Gear 2: Overture
other|Guitar Hero On Tour: Decades
shooter|Gun-Nac
action|Halloween
rpg|Hand of Fate
action|Happy Tree Friends: False Alarm
action|Head over Heels
simulation|Hearts of Iron II: Doomsday
rpg|HeroQuest
strategy|Heroes of Might and Magic: Quest for the Dragon Bone Staff
strategy|Herzog Zwei
puzzle|Hey! Pikmin
shooter|High on Life
rpg|Hired Guns
action|How to Train Your Dragon
simulation|Howrse
action|Hunted: The Demon's Forge
rpg|Hyperdimension Neptunia Mk2
simulation|IL-2 Sturmovik: Cliffs of Dover
simulation|IL-2 Sturmovik: Forgotten Battles
other|Idolish7
action|Ikki
strategy|Imperium Romanum
rpg|Inazuma Eleven GO 3: Galaxy
rpg|Inazuma Eleven Strikers
simulation|Industry Giant
strategy|Infinite Crisis
rpg|Infinite Space
simulation|Innocent Life: A Futuristic Harvest Moon
puzzle|Intelligent Qube
sport|International Superstar Soccer Pro
simulation|Invizimals
action|Jack Bros.
action|Jackie Chan Adventures
platformer|Jackie Chan's Action Kung Fu
rpg|Jade Cocoon: Story of the Tamamayu
rpg|Jagged Alliance
action|James Bond 007: The Duel
adventure|James Bond 007: The Stealth Affair
rpg|Jeanne d'Arc
shooter|Jikkyō Oshaberi Parodius
action|Jotun
shooter|Journey to Silius
horror|Ju-on: The Grudge
fighting|Jump Super Stars
rpg|Kal Online
rpg|Keef the Thief
adventure|Ken Follett's The Pillars of the Earth
shooter|Ken's Labyrinth
platformer|Kero Blaster
strategy|Kessen III
platformer|Kid Niki: Radical Ninja
shooter|Killing Time
other|Kinectimals
fighting|King of the Monsters
rpg|King's Field III
rpg|King's Field IV
adventure|King's Quest II
puzzle|King's Valley
rpg|Kingdom Hearts HD 1.5 Remix
simulation|Kingdom: Classic
other|Kirby Fighters 2
platformer|Klonoa 2: Lunatea's Veil
platformer|Klonoa: Empire of Dreams
action|Kurohyō: Ryū ga Gotoku Shinshō
action|La Abadía del Crimen
adventure|Labyrinth: The Computer Game
action|Lair
sport|Lamborghini American Challenge
fighting|Last Battle
puzzle|Layton Brothers: Mystery Room
rpg|Legaia 2: Duel Saga
rpg|Legend: Legacy of the Dragons
fighting|Legends of Wrestling
sport|Lego Racers 2
shooter|Lethal Enforcers II: Gun Fighters
rpg|Light Crusader
action|Like a Dragon: Pirate Yakuza in Hawaii
action|Little Samson
platformer|LittleBigPlanet PS Vita
simulation|Lobotomy Corporation
action|Loop Hero
strategy|Lords of the Realm
strategy|Lords of the Realm II
rpg|LostMagic
platformer|LostWinds
other|Love Live! School Idol Festival
rpg|Lufia II: Rise of the Sinistrals
rpg|Lunar Knights
shooter|MUSHA
rpg|Mabinogi
sport|Madagascar Kartz
sport|Madden NFL 07
sport|Madden NFL 11
sport|Madden NFL 17
sport|Madden NFL 18
sport|Madden NFL 2004
strategy|Magic Cat Academy
puzzle|Magical Tetris Challenge
platformer|Mappy-Land
rpg|Mario & Luigi: Brothership
sport|Mario Tennis Fever
action|Marvel 1943: Rise of Hydra
rpg|Marvel Contest of Champions
puzzle|Marvel Puzzle Quest
action|Master Takahashi's Adventure Island IV
strategy|Master of Orion III
simulation|McDonald's Video Game
action|MechAssault: Phantom War
strategy|MechCommander 2
shooter|MechWarrior 3
strategy|Mechanized Assault & Exploration
strategy|Mega Lo Mania
shooter|Metal Gear Solid Touch
adventure|Metal Slader Glory
shooter|Metal Slug Anthology
shooter|Midnight Resistance
adventure|Milk inside a bag of milk inside a bag of milk
rpg|Minecraft Dungeons II
puzzle|Mini Mario & Friends: Amiibo Challenge
action|Mister Mosquito
rpg|Mobius Final Fantasy
shooter|Moon Cresta
rpg|Moonlighter
action|Moss
puzzle|Mr. Driller
strategy|Multiwinia
other|Mushiking: The King of Beetles
simulation|My Child: Lebensborn
simulation|My Little Pony: Friendship Is Magic
simulation|My Singing Monsters
adventure|Myself ; Yourself
other|Mystic Messenger
sport|NBA 2K5
sport|NBA 2K6
sport|NBA 2K7
sport|NBA 2K9
sport|NBA Elite 11
sport|NBA Live 14
sport|NBA Street
sport|NHL '94
sport|NHL 08
sport|NHL 12
sport|NHL 17
sport|Nagano Winter Olympics '98
adventure|Nancy Drew: Secrets Can Kill
adventure|Nancy Drew: Stay Tuned for Danger
fighting|Naruto Shippuden: Ultimate Ninja Storm 2
fighting|Naruto Shippuden: Ultimate Ninja Storm 3
rpg|Naruto: Rise of a Ninja
strategy|Natural Selection 2
shooter|NecroVisioN
other|Neko Atsume
puzzle|Neo Bomberman
fighting|NeoGeo Battle Coliseum
rpg|Neon Genesis Evangelion 2
simulation|Neon Genesis Evangelion: Shinji Ikari Raising Project
rpg|Neverwinter Nights: Shadows of Undrentide
puzzle|New Rally-X
simulation|New York Nights: Success in the City
strategy|Nexus: The Jupiter Incident
platformer|Nickelodeon All-Star Brawl
action|Nicktoons Unite!
fighting|Nidhogg
rpg|NieR Reincarnation
sport|Night Driver
horror|Nightmare Creatures II
action|Ninja Gaiden 3: Razor's Edge
action|Ninja JaJaMaru-kun
horror|No More Room in Hell
adventure|Norn9
simulation|Not For Broadcast
strategy|Nuclear Dawn
strategy|Offworld Trading Company
rpg|Ogre Battle 64: Person of Lordly Caliber
sport|Olympic Games Tokyo 2020 - The Official Video Game
action|Omerta
fighting|One Piece: Grand Adventure
fighting|One Piece: Grand Battle!
action|One Piece: World Seeker
fighting|One-Punch Man: A Hero Nobody Knows
shooter|Operation Thunderbolt
action|Orcs Must Die! 2
rpg|Order & Chaos Online
sport|Out Run Europa
platformer|Pac 'n Roll
puzzle|Pac-Attack
platformer|Pac-Man 256
sport|Pac-Man World Rally
rpg|Panfu
simulation|Panzer Front
adventure|Paranormasight: The Seven Mysteries of Honjo
action|Party Hard
rpg|Pathfinder: Wrath of the Righteous
puzzle|Peggle Nights
other|Persona 3: Dancing in Moonlight
other|Persona 5: Dancing in Starlight
rpg|Pirates of the Burning Sea
action|Pirates of the Caribbean: At World's End
fighting|Pit-Fighter
shooter|Pixel Gun 3D
shooter|Pocky & Rocky
strategy|Pokémon Duel
rpg|Pokémon Green
rpg|Pokémon Mystery Dungeon: Explorers of Sky
rpg|Pokémon Red
puzzle|Polarium
adventure|Police Quest III: The Kindred
adventure|Police Quest: In Pursuit of the Death Angel
rpg|Popmundo
adventure|Post Mortem
fighting|Power Rangers: Battle for the Grid
other|Power Stone
strategy|Powermonger
shooter|Predator: Hunting Grounds
sport|Pro Wrestling
puzzle|Professor Layton and the New World of Steam
other|Project 575
sport|Project Gotham Racing
fighting|Project Justice
shooter|Project-X
puzzle|Puyo Puyo 2
puzzle|Puyo Puyo Fever 2
puzzle|Puyo Puyo! 15th Anniversary
puzzle|Puyo Puyo!! 20th Anniversary
puzzle|Puyopuyo!! Quest
rpg|Puzzle & Dragons
puzzle|Puzzle Agent
action|Queen: The eYe
rpg|Quest 64
sport|Race 07
rpg|Racing Lagoon
rpg|Radiata Stories
shooter|Raiden III
action|Rain
action|Rambo III
sport|Rave Racer
fighting|Real Bout Fatal Fury Special
rpg|Realm of the Mad God
rpg|Recettear: An Item Shop's Tale
rpg|Record of Agarest War
simulation|Red Baron
strategy|Republic: The Revolution
action|Rescue on Fractalus!
action|Retro City Rampage
rpg|Reverse: 1999
sport|Ride
adventure|Ripened Tingle's Balloon Trip of Love
fighting|Rise of the Robots
shooter|Risk of Rain 2
rpg|Riviera: The Promised Land
shooter|RoboCop
rpg|Robotrek
other|Rock Band 4
other|Rock Band Unplugged
simulation|RollerCoaster Tycoon 3D
shooter|Rolling Thunder
rpg|Romancing SaGa 3
fighting|Rumbleverse
adventure|Runaway: A Twist of Fate
rpg|Rune Factory 4
strategy|Rush for Berlin
platformer|Rush: A Disney-Pixar Adventure
fighting|SNK vs. Capcom: SVC Chaos
fighting|SNK vs. Capcom: The Match of the Millennium
fighting|Saint Seiya: Brave Soldiers
fighting|Saint Seiya: The Sanctuary
shooter|Salamander 2
puzzle|Samorost 3
fighting|Samurai Shodown V
fighting|Samurai Shodown V Special
sport|San Francisco Rush 2049
rpg|Sands of Destruction
platformer|Scooby-Doo! Classic Creep Capers
rpg|Sea Dogs
other|Seafight
shooter|Section Z
sport|Sega GT 2002
other|Sega Mega Drive Classic Collection
other|Sega Superstars
shooter|Serious Sam Advance
rpg|Serious Sam: The Random Encounter
shooter|Sexy Parodius
platformer|Shadow Complex
rpg|Shadow Tower
shooter|Shadow Warrior 2
rpg|Shadowgun Legends
rpg|Shadowrun Returns
strategy|Shadowverse
rpg|Shin Megami Tensei II
rpg|Shin Megami Tensei If…
rpg|Shin Megami Tensei: Devil Survivor 2
simulation|Ship Simulator
adventure|Shivers
other|Show By Rock!!
platformer|Shrek
strategy|Sid Meier's Starships
adventure|Silent Hill: Orphan
horror|Silent Hill: The Escape
simulation|Silent Service
action|Silhouette Mirage
shooter|Silk Worm
shooter|Silpheed
simulation|SimHealth
shooter|Six Days in Fallujah
other|Ski or Die
platformer|Skullmonkeys
platformer|Smurf: Rescue in Gargamel's Castle
shooter|Sniper Elite: Resistance
rpg|Soma Bringer
shooter|South Park
other|South Park: Chef's Luv Shack
action|South of Midnight
shooter|Spasim
sport|Special Criminal Investigation
strategy|Spectromancer
shooter|Spellbreak
action|Spider-Man 2: The Sinister Six
action|Spider-Man vs. The Kingpin
other|SpongeBob SquarePants featuring Nicktoons: Globs of Doom
platformer|Spyro 2: Season of Flame
platformer|Spyro: Attack of the Rhynocs
shooter|Sqoon
strategy|Star Fox Guard
strategy|Star Trek: Armada II
simulation|Star Trek: Bridge Commander
simulation|Star Trek: Starfleet Academy
shooter|Star Wars Jedi Knight: Mysteries of the Sith
sport|Star Wars: Demolition
strategy|Star Wars: Empire at War: Forces of Corruption
fighting|Star Wars: Masters of Teräs Käsi
action|Star Wars: Starfighter
action|Star Wars: The Clone Wars – Republic Heroes
fighting|State of Emergency
strategy|Stormgate
simulation|Stormworks: Build and Rescue
action|Stranger Than Heaven
fighting|Street Fighter EX2
fighting|Street Fighter EX3
fighting|Street Fighter II: Champion Edition
fighting|Street Fighter III: 3rd Strike
action|Street Fighter X Mega Man
fighting|Street Fighter: The Movie
rpg|StreetPass Mii Plaza
shooter|Strikers 1945
sport|Stunt Race FX
action|Stuntman
rpg|Summoner
puzzle|Super Bomberman
puzzle|Super Bomberman 4
sport|Super Dodge Ball
fighting|Super Double Dragon
platformer|Super Ghouls 'n Ghosts
platformer|Super Pitfall
puzzle|Super Puzzle Bobble
puzzle|Super Puzzle Fighter II Turbo
sport|Super Sprint
puzzle|Superliminal
action|Superman: Shadow of Apokolips
rpg|Sword of Mana
rpg|Sword of Vermilion
strategy|Syndicate Wars
action|Syphon Filter: Logan's Shadow
simulation|Tabletop Simulator
rpg|Tabula Rasa
rpg|Tales of Destiny 2
fighting|Target: Renegade
platformer|Tearaway Unfolded
sport|Tecmo Bowl
action|Tenchu 2: Birth of the Stealth Assassins
action|Tenchu: Wrath of Heaven
sport|Test Drive Off-Road 2
sport|Test Drive: Off-Road
puzzle|Tetris Worlds
rpg|The 7th Saga
adventure|The Adventures of Willy Beamish
adventure|The Artful Escape
adventure|The Bizarre Adventures of Woodruff and the Schnibble
adventure|The Cat Lady
action|The Chronicles of Narnia: Prince Caspian
action|The Chronicles of Narnia: The Lion, the Witch and the Wardrobe
fighting|The Death and Return of Superman
action|The Fifth Element
action|The Golden Compass
shooter|The House of the Dead: Overkill
other|The Idolmaster 2
other|The Idolmaster Million Live!
platformer|The Jungle Book
action|The Killing Game Show
action|The King of Dragons
fighting|The Last Blade
adventure|The Last Express
rpg|The Legend of Heroes: Trails in the Sky SC
action|The Legend of Zelda: Twilight Princess HD
action|The Lego Movie Videogame
platformer|The Lion King: Simba's Mighty Adventure
adventure|The Moment of Silence
action|The Mysterious Murasame Castle
action|The Pathless
other|The Sandbox
strategy|The Settlers II: The Next Generation
shooter|The Ship: Murder Party
platformer|The Simpsons: Bart & the Beanstalk
platformer|The Simpsons: Bart's House of Weirdness
platformer|The Simpsons: Bartman Meets Radioactive Man
action|The Simpsons: Night of the Living Treehouse of Horror
simulation|The Sims 2 Stuff packs
simulation|The Sims 4: Discover University
simulation|The Sims 4: Get Famous
simulation|The Sims 4: Island Living
horror|The Texas Chain Saw Massacre
strategy|Theatre of War
other|Theatrhythm Dragon Quest
simulation|Thirty Flights of Loving
puzzle|Threes
strategy|Thrillville: Off the Rails
shooter|Tiger-Heli
shooter|Time Crisis 3
shooter|Time Crisis II
puzzle|Tinker
platformer|Tiny Toon Adventures 2: Montana's Movie Madness
simulation|Tiny Tower
action|Tiny Wings
action|Titan Souls
platformer|Toki Tori
shooter|Tom Clancy's Rainbow Six Mobile
fighting|Tom and Jerry in War of the Whiskers
puzzle|Tomb of the Mask
sport|Tony Hawk's American Sk8land
adventure|Toonstruck
sport|Top Spin
adventure|Torin's Passage
sport|Total Club Manager 2005
fighting|Touhou Suimusou ~ Immaterial and Missing Power
platformer|TowerFall
sport|TrackMania Sunrise
shooter|Transformers
fighting|Transformers: Beast Wars Transmetals
simulation|Transport Fever
simulation|Trauma Center: Under the Knife 2
action|Travis Strikes Again: No More Heroes
other|Trivia Crack
other|TuxTyping
sport|Twisted Metal: Small Brawl
rpg|Ultima VII Part Two: Serpent Isle
other|UltraStar
rpg|Uncharted Waters
rpg|Uncharted Waters II: New Horizons
adventure|Under a Killing Moon
sport|Uniracers
strategy|Universe at War: Earth Assault
simulation|Unknown Horizons
shooter|Unreal Championship
strategy|Utopia
action|Valis: The Fantasm Soldier
other|Valkyria Chronicles II
shooter|Vampire Night
shooter|Vampire: The Masquerade – Bloodhunt
fighting|Vendetta
shooter|Victory Road
fighting|Vigilante
simulation|Virginia
sport|Virtua Tennis
sport|Virtua Tennis 4
action|Volfied
sport|WRC: FIA World Rally Championship
sport|WWE Legends of WrestleMania
sport|WWE Raw 2
sport|WWE WrestleMania X8
sport|WWF King of the Ring
sport|WWF Road to WrestleMania
sport|WWF Super WrestleMania
sport|WWF WrestleMania
sport|Wacky Wheels
fighting|Waku Waku 7
shooter|Wanted: Weapons of Fate
fighting|Warriors of Fate
rpg|Wild Arms 5
sport|Wipeout 2048
adventure|Witch on the Holy Night
puzzle|Wizard of Wor
rpg|Wizardry 8
rpg|Wizardry VI: Bane of the Cosmic Forge
platformer|Wizards & Warriors
platformer|Wonder Boy: The Dragon's Trap
sport|World Games
sport|World Rally Championship
strategy|Worms W.M.D
action|X-Blades
shooter|X-COM: Enforcer
fighting|X-Men: Mutant Academy 2
fighting|X-Men: Next Dimension
simulation|X2: The Threat
fighting|Xena: Warrior Princess: The Talisman of Fate
action|Yakuza Kiwami 2
rpg|Yggdra Union
fighting|Yie Ar Kung-Fu II
platformer|Yo! Noid
platformer|Yoku's Island Express
action|Yooka-Laylee and the Impossible Lair
horror|You And Me And Her: A Love Story
shooter|You Are Empty
other|Yu-Gi-Oh! The Duelists of the Roses
action|Zelda: The Wand of Gamelon
puzzle|Zoo Keeper
adventure|Zork: Grand Inquisitor
puzzle|Zuma's Revenge!
simulation|openBVE
adventure|Ōkami Kakushi
platformer|'Splosion Man
sport|10th Frame
adventure|11-11 Memories Retold
adventure|12Riven: The Psi-Climinal of Integral
other|13 Sentinels: Aegis Rim
sport|187 Ride or Die
shooter|1942: Joint Strike
other|1K ZX Chess
shooter|25 to Life
puzzle|3D Tetris
strategy|4 Nin Uchi Mahjong
sport|4x4 Evo
simulation|688 Attack Sub
rpg|7 Mages
rpg|9Dragons
adventure|A New Beginning
adventure|AI: The Somnium Files
sport|APB
simulation|ARMA Tactics
action|Aaahh!!! Real Monsters
fighting|Abobo's Big Adventure
other|Ace Combat Xi: Skies of Incursion
shooter|Ace Combat: Assault Horizon Legacy
simulation|Ace Combat: Joint Assault
other|Ace Online
simulation|Ace of Aces
strategy|Achtung, die Kurve!
other|AdVenture Capitalist
rpg|Addams Family Values
platformer|Adventure Island: The Beginning
puzzle|Adventures of Lolo 3
rpg|Adventures of Mana
shooter|Aero Fighters 2
action|Afro Samurai
rpg|Afterlost
adventure|Agatha Christie: And Then There Were None
adventure|Agatha Christie: The ABC Murders
rpg|Age of Pirates 2: City of Abandoned Ships
strategy|Age of Wonders 4
fighting|Aggressors of Dark Kombat
rpg|Aidyn Chronicles: The First Mage
other|Aikatsu Friends!
adventure|Akane Maniax
rpg|Albert Odyssey
rpg|Albert Odyssey: Legend of Eldean
rpg|Albion
rpg|Alcahest
puzzle|Alchemy
shooter|Aleste
action|Alice Gear Aegis
strategy|Alien
other|Alien Crush
shooter|Aliens: The Computer Game
sport|All Star Pro-Wrestling
strategy|Allegiance
horror|Alone in the Dark: Illumination
platformer|Amagon
other|Among Us 3D: VR
platformer|And Yet It Moves
puzzle|Angry Birds Blast!
adventure|Ankh
other|Anno Online
action|Anubis II
simulation|Apache: Air Assault
shooter|Apidya
rpg|Ar Tonelico 2
rpg|Arc the Lad: End of Darkness
shooter|Arcticfox
platformer|Ardy Lightfoot
shooter|Arena Breakout
action|Arkanoid: Doh It Again
other|Arma Reforger
shooter|Armored Core 3
shooter|Armored Core: Formula Front
shooter|Armored Core: Nexus
shooter|Armorines: Project S.W.A.R.M.
other|Art Academy
other|Art Alive!
strategy|Ash of Gods: Redemption
rpg|Ashen
strategy|Ashes of the Singularity
sport|Asphalt Nitro
action|Assassin's Creed: Pirates
sport|Assetto Corsa EVO
action|Asterix & Obelix XXL 2: Mission: Las Vegum
rpg|Atelier Escha & Logy: Alchemists of the Dusk Sky
rpg|Atelier Iris 2: The Azoth of Destiny
rpg|Atelier Iris: Eternal Mana
sport|Athens 2004
adventure|Atlantis II
platformer|Attack of the Killer Tomatoes
action|Attack on Titan 2
rpg|Avencast: Rise of the Mage
sport|Ayrton Senna's Super Monaco GP II
action|Azure Striker Gunvolt
simulation|B-17 Flying Fortress
shooter|Baby Boomer
action|Back to the Future Part II & III
action|Back to the Future Part III
platformer|Balloon Kid
fighting|Ballz
shooter|Bank Panic
adventure|Banshee's Last Cry
platformer|Barbarian
action|Barnstorming
platformer|Bart Simpson's Escape from Camp Deadly
sport|Baseball Stars 2
fighting|Batman Forever: The Arcade Game
action|Batman: The Animated Series
action|Batman: The Caped Crusader
fighting|Battle Circuit
strategy|Battle Isle
strategy|BattleForge
strategy|BattleTech
fighting|Battletoads in Battlemaniacs
shooter|Beach Head
shooter|Beast Wars: Transformers
puzzle|Beautiful Katamari
puzzle|Bejeweled Blitz
platformer|Benefactor
action|Berserk: Millennium Falcon Hen Seima Senki no Shō
platformer|Bio Miracle Bokutte Upa
action|BioForge
platformer|Bionic Commando Rearmed 2
platformer|Bird Week
horror|Black Mirror III
shooter|Blacklight: Retribution
adventure|Blacksad: Under the Skin
simulation|Blazing Angels 2: Secret Missions of WWII
puzzle|Blockade
shooter|Blood & Truth
rpg|Blue Reflection
rpg|Boiling Point: Road to Hell
rpg|Bokosuka Wars
strategy|Bomberman 64: The Second Attack
puzzle|Bomberman Max
puzzle|Bomberman World
puzzle|Bomberman: Panic Bomber
shooter|Bosconian
rpg|Bravely Default II
fighting|Breakers
shooter|Brothers in Arms: Furious 4
sport|Brunswick Pro Bowling
fighting|Brutal: Paws of Fury
platformer|Bubble Memories
platformer|Bubble Symphony
platformer|Bubsy 2
platformer|Bubsy in Fractured Furry Tales
sport|Buggy Boy
fighting|Burning Fight
simulation|Bus Simulator 16
puzzle|Bust-a-Move DS
shooter|C The Contra Adventure
action|C.O.P. The Recruit
adventure|CSI: Crime Scene Investigation
adventure|CSI: Deadly Intent
adventure|CSI: Hard Evidence
adventure|CSI: NY
sport|Cairn
puzzle|Cake Mania
sport|California Games II
shooter|Call of Duty Online
strategy|Cannon Fodder 2
simulation|Capitalism
simulation|Captain Blood
shooter|Carnivores Ice Age
strategy|Carrier Command: Gaea Mission
action|Casper
shooter|Castlevania: The Arcade
platformer|Chameleon Twist
sport|Championship Manager 2010
shooter|Chaser
shooter|Chasm: The Rift
platformer|Chelnov
sport|Chōkūkan Night: Pro Yakyū King
simulation|City Car Driving
platformer|Clash at Demonhead
platformer|Clockwork Knight
platformer|ClusterTruck
adventure|Code: Realize − Guardian of Rebirth
platformer|Codename: Kids Next Door – Operation: V.I.D.E.O.G.A.M.E.
shooter|Codename: Outbreak
strategy|Codename: Panzers Phase II
other|Coin Master
strategy|Colobot
strategy|Combat Mission II: Barbarossa to Berlin
action|Commandos: Origins
simulation|Cooking Mama: Cook Off
strategy|Cossacks: Back to War
strategy|Cossacks: The Art of War
rpg|Costume Quest
shooter|Cotton: Fantastic Night Dreams
sport|Crashday
puzzle|Crazy Arcade
sport|Crazy Taxi: Catch a Ride
platformer|Creaks
strategy|Crisis in the Kremlin
rpg|CrossCode
sport|Cruis'n Exotica
strategy|Crystal Defenders
strategy|Crystal Warriors
rpg|Crystalis
action|Cursed Mountain
shooter|Cyber Police ESWAT
sport|Cyberball
shooter|Cybermorph
rpg|Cyberpunk 2
other|DJ Hero 2
other|Dance on Broadway
platformer|Dangerous Dave in the Haunted Mansion
fighting|Dark Angel
rpg|Dawn of Magic
action|Dawn of Mana
horror|Daymare: 1998
horror|Dead Rising 2: Off the Record
adventure|Deadline
action|Deadly Towers
strategy|Defense Grid: The Awakening
adventure|Deja Vu II: Lost in Las Vegas
platformer|Demolition Man
simulation|Densha de Go! 2 Kōsoku-hen
shooter|Descent II
rpg|Destiny of an Emperor
rpg|Devil Summoner: Soul Hackers
sport|Diddy Kong Racing DS
puzzle|Digger T. Rock
rpg|Digimon Adventure
fighting|Digimon Battle Spirit
sport|Digimon Racing
fighting|Digimon Rumble Arena 2
rpg|Digimon World: Next Order
strategy|Disciples II: Dark Prophecy
action|Dishonored: Death of the Outsider
simulation|Disney Magical World
other|Disney Sing It
rpg|Divinity: Dragon Commander
action|Doctor Who: The Eternity Clock
action|DokeV
action|Don Doko Don
other|Donkey Konga 2
adventure|Donut County
action|Doraemon: Nobita to Mittsu no Seireiseki
fighting|Double Dragon III: The Sacred Stones
fighting|Double Dragon V: The Shadow Falls
shooter|Double Spoiler ~ Touhou Bunkachou
platformer|Dr. Chaos
puzzle|Dr. Mario Express
rpg|Dragon Ball Legends
fighting|Dragon Ball Z: Battle of Z
fighting|Dragon Ball Z: Budokai Tenkaichi 2
rpg|Dragon Ball Z: Dokkan Battle
fighting|Dragon Ball Z: Idainaru Dragon Ball Densetsu
action|Dragon Ball Z: Sagas
action|Dragon Ball Z: The Legacy of Goku II
action|Dragon Power
action|Dragon Quest Heroes II
rpg|Dragon Quest Heroes: The World Tree's Woe and the Blight Below
rpg|Dragon Quest Monsters: Joker 2
rpg|Dragon Slayer: The Legend of Heroes II
rpg|Dragon Warrior Monsters 2
fighting|Dragon: The Bruce Lee Story
adventure|Dragonsphere
rpg|Drakkhen
fighting|DreamMix TV World Fighters
action|Driver: Vegas
platformer|Duck Dodgers Starring Daffy Duck
action|Duke Nukem: Land of the Babes
strategy|Dune: Spice Wars
fighting|Dungeon Fighter Online
rpg|Dungeon Lords
strategy|Dungeons & Dragons: Dragonshard
rpg|Dungeons & Dragons: Tower of Doom
horror|Dying Light: The Following
action|Dynasty Warriors DS: Fighter's Battle
action|Dynasty Warriors Vol. 2
action|Dynasty Warriors: Strikeforce
platformer|E.V.O.: Search for Eden
shooter|E.X. Troopers
platformer|Earnest Evans
shooter|Earth Defense Force
strategy|East India Company
adventure|Echo Night 2: The Lord of Nightmares
platformer|Ed, Edd n Eddy: Jawbreakers!
action|El Shaddai: Ascension of the Metatron
strategy|Emergency 4: Global Fighters for Life
rpg|Enclave
horror|Enemy Zero
other|English Training: Have Fun Improving Your Skills!
fighting|Eternal Champions
strategy|Eternal Return: Black Survival
rpg|Etrian Odyssey V
strategy|Eufloria
other|Everybody Votes Channel
sport|Everybody's Golf 2
action|Evil Dead: Regeneration
fighting|Evil Zone
puzzle|Exit
shooter|Exolon
rpg|Eye of the Beholder III: Assault on Myth Drannor
other|EyeToy: Play
sport|F-1 World Grand Prix
simulation|F-22 Interceptor
sport|F-Zero 99
sport|F-Zero Climax
sport|F-Zero: GP Legend
horror|F.E.A.R. Perseus Mandate
sport|F1 Championship Season 2000
sport|F1 Racing Championship
sport|FIFA Manager 08
sport|FIFA Manager 09
fighting|Fable Heroes
rpg|Fable Legends
shooter|Face Raiders
rpg|Fairy Fencer F
rpg|Famicom Jump II: Saikyō no Shichinin
strategy|Famicom Wars
simulation|Family Guy: The Quest for Stuff
platformer|Fantasia
rpg|Fate/Samurai Remnant
adventure|Façade
action|Fear Effect
simulation|Fernbus Simulator
fighting|Fight Club
rpg|Final Fantasy Agito
rpg|Final Fantasy Chronicles
action|Final Fantasy Fables: Chocobo Tales
rpg|Final Fantasy Fables: Chocobo's Dungeon
rpg|Final Fantasy X/X-2 HD Remaster
rpg|Final Fantasy XIV: Heavensward
rpg|Fire Emblem: New Mystery of the Emblem
rpg|Fire Emblem: The Binding Blade
action|First Samurai
fighting|Fist of the North Star: Ken's Rage 2
simulation|Flight of the Intruder
other|Flipnote Studio
sport|Football Manager 2007
sport|Football Manager 2018
sport|Football Manager 2023
sport|Football Manager 2024
action|Forager
shooter|Forgotten Worlds
sport|Formula 1 98
sport|Formula One 04
sport|Formula One Grand Prix
shooter|Fracture
rpg|Fragile Dreams: Farewell Ruins of the Moon
rpg|Front Mission 2
shooter|Front Mission Evolved
platformer|G-Force
rpg|Gakuen Idolmaster
shooter|Gal*Gun: Double Peace
shooter|Galaga '88
shooter|Galaxian3: Project Dragoon
action|Gangs of London
shooter|Gangstar: Crime City
platformer|Garfield: Caught in the Act
platformer|Gargoyle's Quest II
action|Gauntlet II
strategy|Gemfire
sport|GeneRally
shooter|Ghosthunter
platformer|Ghosts 'n Goblins Resurrection
platformer|Gish
horror|Glass Rose
shooter|Gley Lancer
shooter|Global Agenda
rpg|God Eater 2
action|Godzilla: The Game
fighting|Godzilla: Unleashed
other|Goemon Mononoke Sugoroku
shooter|Gokujo Parodius
action|Golgo 13: Top Secret Episode
action|Good Job!
shooter|Gradius Gaiden
shooter|Gradius IV
shooter|Grobda
strategy|Ground Control II: Operation Exodus
adventure|Guardians of the Galaxy: The Telltale Series
rpg|Guild Wars: Eye of the North
shooter|Gun.Smoke
shooter|Gunbird
platformer|Gunpoint
rpg|Gurumin: A Monstrous Adventure
puzzle|Guttang Gottong
action|Hack
shooter|Half-Life: Source
shooter|Half-Minute Hero
shooter|Hard Reset
platformer|HarmoKnight
simulation|Harvest Moon: Hero of Leaf Valley
other|Hatsune Miku and Future Stars: Project Mirai
rpg|Haven
action|He-Man: Defender of Grayskull
sport|Head On
rpg|Heavy Gear
sport|Heavyweight Champ
simulation|Hello Kitty Island Adventure
rpg|Heroes of Mana
other|Heroes of Might and Magic IV: The Gathering Storm
other|Heroes of Might and Magic IV: Winds of War
action|Home Alone 2: Lost in New York
action|Home Sweet Home
strategy|Homeworld: Cataclysm
action|Hopping Mappy
simulation|Hospital Tycoon
strategy|Hotel Giant
sport|Hugo: Bukkazoom!
rpg|Hyper Light Drifter
rpg|Hyperdevotion Noire: Goddess Black Heart
rpg|Hyperdimension Neptunia U
adventure|If Found...
platformer|Ikachan
strategy|Imperialism II: Age of Exploration
rpg|Inazuma Eleven Strikers 2012 Xtreme
shooter|Incoming
strategy|Incubation: Time Is Running Out
action|Indiana Jones and the Last Crusade: The Action Game
adventure|Indika
rpg|Indivisible
sport|IndyCar Series
sport|Insane
sport|International Superstar Soccer 2
sport|International Superstar Soccer 3
other|International Track & Field 2000
sport|Interstate '76
sport|Interstate '82
strategy|Iron Harvest
platformer|Iron Man 3: The Official Game
puzzle|It's Mr. Pants
action|Jackass: The Game
rpg|Jade Cocoon 2
sport|Jaguar XJ220
action|Jaws
strategy|Jeff Wayne's The War of the Worlds
shooter|Jets'n'Guns
sport|John Madden Football
platformer|Judge Dredd
puzzle|Jungler
action|Jurassic Park
action|Jurassic Park 2: The Chaos Continues
action|Jurassic Park Interactive
other|Jurassic Park: Rampage Edition
other|Just Dance 2024 Edition
other|Just Dance 2025 Edition
other|Just Dance 2: Extra Songs
other|Just Dance Kids
other|Just Dance Wii 2
rpg|Justice League Heroes
action|Justice League: Injustice for All
adventure|KGB
strategy|KKnD
platformer|Kangaroo
fighting|Karate
fighting|Kasumi Ninja
platformer|Kaze no Klonoa: Moonlight Museum
other|Kelly Slater's Pro Surfer
adventure|Kenshin Dragon Quest: Yomigaerishi Densetsu no Ken
strategy|Kessen II
platformer|Keystone Kapers
platformer|Kid Klown in Crazy Chase
fighting|Killer Instinct Gold
sport|Kinect Joy Ride
other|Kinect: Disneyland Adventures
sport|Kinetica
strategy|King Arthur: The Role-Playing Wargame
rpg|Kingdom Under Fire: Circle of Doom
rpg|Kingdom of Loathing
platformer|Kingsley's Adventure
fighting|Kizuna Encounter: Super Tag Battle
action|Knights of the Temple II
action|Knockout City
action|Kung Fu Heroes
rpg|Langrisser III
rpg|Last Chaos
action|Last Ninja 2
rpg|Last Period
rpg|Legend of Chusen Online
platformer|Legendary Wings
shooter|Legends of Might and Magic
sport|Lego 2K Drive
puzzle|Lego Builder's Journey
simulation|Lego Creator
action|Lego Ninjago: Shadow of Ronin
action|Lethal Weapon
rpg|Lineage 2 Revolution
rpg|Little Town Hero
platformer|Livingstone I Presume
rpg|Loki
platformer|Looney Tunes: Back in Action
puzzle|Loopz
strategy|Lords Mobile
strategy|Lords of Magic
adventure|Lost Eden
action|Lost Luggage
action|Lost in Blue 2
puzzle|Lot Lot
action|Lovers in a Dangerous Spacetime
platformer|Lucky Dime Caper
shooter|Luftrausers
puzzle|Lumines
rpg|Luminous Arc
sport|MX vs. ATV Unleashed
sport|Madden NFL 06
sport|Madden NFL 10
sport|Madden NFL 16
sport|Madden NFL 2002
sport|Madden NFL 2005
strategy|Magic: The Gathering Arena
other|Mahjong Soul
strategy|Majesty 2: The Fantasy Kingdom Sim
action|Maken X
platformer|Mappy Kids
shooter|Marathon 2: Durandal
action|Marc Ecko's Getting Up: Contents Under Pressure
action|Mari0
sport|Mario Kart Arcade GP DX
fighting|Martial Champion
fighting|Marvel Cosmic Invasion
platformer|Marvel Super Heroes in War of the Gems
fighting|Marvel vs. Capcom Origins
sport|Mashed
strategy|Massive Assault
strategy|Massive Chalice
platformer|Master of Darkness
shooter|Masters of the Universe: The Power of He-Man
shooter|MechAssault
strategy|MechCommander
simulation|MechWarrior 5: Mercenaries
rpg|Mega Man Battle Network 3
strategy|Mega Man Battle Network 5
rpg|Mega Man Battle Network 6
rpg|Mega Man Star Force 2
platformer|Mega Man X Collection
fighting|Mega Man: The Power Battle
sport|MegaRace
simulation|Megabonk
strategy|Men of War: Assault Squad
strategy|Men of War: Assault Squad 2
sport|Mercedes-Benz World Racing
adventure|Message in a Haunted Mansion
rpg|Metal Max
shooter|Metal Slug 1st Mission
shooter|Metal: Hellsinger
horror|Metro Redux
shooter|Millipede
other|Minecraft Education
simulation|Minecraft: Bedrock Edition
action|Minit
action|Mobile Suit Gundam: Crossfire
shooter|Modern Combat 4: Zero Hour
other|Moero! Nekketsu Rhythm Damashii Osu! Tatakae! Ouendan 2
puzzle|Mole Mania
rpg|Monster Hunter Freedom 2
rpg|Monster Hunter Freedom Unite
rpg|Monster Hunter Stories
platformer|Monster in My Pocket
action|Monsters vs. Aliens
platformer|Montezuma's Revenge
sport|MotoGP '08
sport|MotorStorm: RC
simulation|MudRunner
rpg|Musashi: Samurai Legend
other|Muse Dash
fighting|My Hero
simulation|MySims SkyHeroes
action|Mystery Dungeon: Shiren the Wanderer
puzzle|Mystery Tower
rpg|Mystical Ninja Starring Goemon
strategy|Myth: The Fallen Lords
action|N.O.V.A. Near Orbit Vanguard Alliance
sport|NASCAR Thunder 2003
sport|NBA 2K21
sport|NBA 2K8
sport|NBA Live 07
sport|NBA Live 15
sport|NBA Live 2003
sport|NBA Live 2005
sport|NBA Live 95
sport|NBA Live 97
sport|NBA Live 98
sport|NHL 10
sport|NHL 11
sport|NHL 2002
sport|NHL 2K7
sport|NHL 99
sport|NHL Hockey
action|Namco Museum Battle Collection
horror|Nanashi no Game
adventure|Nancy Drew: Treasure in the Royal Tower
puzzle|Narbacular Drop
shooter|Narc
fighting|Naruto: Ultimate Ninja 2
shooter|Nemesis 2
strategy|Nemesis of the Roman Empire
strategy|Nemexia
simulation|Neo Angelique
action|Neon Genesis Evangelion: Battle Orchestra
shooter|Neon White
action|Neva
adventure|Never 7: The End of Infinity
fighting|Night Warriors: Darkstalkers' Revenge
action|Nightshade
adventure|Nikopol: Secrets of the Immortals
puzzle|Nine Sols
action|Ninety-Nine Nights
fighting|Ninja Baseball Bat Man
action|Ninja Gaiden: Ragebound
fighting|Ninja Master's - Haō ninpō chō
platformer|Ninja Spirit
action|Ninjala
other|Nintendo Badge Arcade
puzzle|Nintendo Puzzle Collection
adventure|Nintendo Switch 2 Welcome Tour
strategy|No Man's Land
strategy|Nobunaga's Ambition
adventure|Nurse Love Syndrome
puzzle|Nuts & Milk
action|Octodad: Dadliest Catch
platformer|Oddworld: New 'n' Tasty!
puzzle|Oil's Well
shooter|Omega Boost
simulation|Omerta – City of Gangsters
action|One Piece: Pirate Warriors 3
sport|One on One
sport|Online Football Manager
other|Ontamarama
simulation|Oolite
rpg|Orcs & Elves
simulation|Orwell: Keeping an Eye On You
puzzle|Osmos
action|Otogi 2: Immortal Warriors
simulation|Outlast: Whistleblower
action|Over the Hedge
action|OverBlood
action|Overgrowth
action|Overlord: Dark Legend
strategy|P.T.O.
simulation|PC Building Simulator
sport|POD
other|PaRappa the Rapper 2
puzzle|Pac & Pal
shooter|Pac-Man 99
puzzle|Pac-Man Championship Edition
other|Pac-Man Party
adventure|Papo & Yo
shooter|Paradroid
shooter|Parodius
shooter|Parodius! From Myth to Laughter
shooter|Pathways into Darkness
simulation|Patrician III: Rise of the Hanse
action|PayBack 2
strategy|Perimeter
action|PewDiePie: Legend of the Brofist
other|Piano Tiles 2
puzzle|Picross 3D
action|Pink Panther: Pinkadelic Pursuit
action|Pirates of the Caribbean: Dead Man's Chest
action|Pitfall: The Lost Expedition
action|Planet of the Apes
shooter|PlanetSide
shooter|Platoon
other|Pocket Tanks
other|Pokémate
other|Pokémon TCG Online
strategy|Pokémon Trading Card Game Pocket
adventure|Police Quest II: The Vengeance
strategy|Police Quest: SWAT
simulation|Port Royale: Gold, Power and Pirates
action|Power Rangers: Super Legends
shooter|PowerSlave
simulation|PowerWash Simulator
other|PriPara
adventure|Prisoner of Ice
sport|Pro Evolution Soccer 2011 3D
other|Progress Quest
sport|Project Cars 3
shooter|Project Eden
sport|Project Gotham Racing 2
shooter|Project Snowblind
horror|Project Zero 2: Wii Edition
action|Pssst
rpg|Punishing: Gray Raven
sport|Pursuit Force
puzzle|Push-Over
puzzle|Puyo Puyo 7
puzzle|Puyo Puyo Champions
puzzle|Puyo Puyo Sun
puzzle|Puyo Puyo~n
puzzle|Puzzle Bobble 4
other|PyChess
adventure|Quest for Glory II: Trial by Fire
rpg|Quest for Glory V: Dragon Fire
puzzle|QuizUp
shooter|R-Type II
platformer|Rabi-Ribi
sport|Race Driver: Create & Race
rpg|Rage of Mages II: Necromancer
rpg|Ragnarok DS
shooter|Raiden II
shooter|Ranger X
action|Raven's Cry
action|Ravenfield
shooter|Realm Royale
sport|Rec Room
shooter|Recca
shooter|Red Zone
strategy|Reigns: Game of Thrones
horror|Remothered: Broken Porcelain
shooter|Requiem: Avenging Angel
shooter|Reservoir Dogs
other|Retro Game Challenge
adventure|Return to Mysterious Island
strategy|Reunion
other|Revenge of the 'Gator
horror|Rise of Nightmares
strategy|Rise of Prussia
adventure|Rise of the Dragon
sport|RoadBlasters
action|RoboCop 2
shooter|RoboCop 3
sport|Robocraft
other|Rock Revolution
strategy|Rock of Ages
action|Rocket Ranger
sport|Rocks'n'Diamonds
action|Rodea the Sky Soldier
sport|Rollcage
strategy|Romance of the Three Kingdoms III: Dragon of Destiny
strategy|Romance of the Three Kingdoms VI: Awakening of the Dragon
rpg|Ruined King: A League of Legends Story
simulation|Rune Factory 2
rpg|Rune Factory Frontier
rpg|Ryzom
action|République
shooter|S.C.A.T.: Special Cybernetic Attack Team
fighting|SNK Heroines: Tag Team Frenzy
shooter|SOCOM 3 U.S. Navy SEALs
shooter|SOCOM 4 U.S. Navy SEALs
shooter|SOCOM II U.S. Navy SEALs
adventure|Sable
rpg|Sacred 3
horror|Sadness
action|Saint Seiya Senki
rpg|Sakuna: Of Rice and Ruin
other|SameGame
fighting|Samurai Shodown 64
fighting|Saturday Night Slam Masters
rpg|Savage 2: A Tortured Soul
strategy|Savage: The Battle for Newerth
strategy|Scarface: Money. Power. Respect.
adventure|Schizm: Mysterious Journey
sport|Screamer 2
sport|Scud Race
puzzle|Sea of Solitude
simulation|Seaman
action|SegaSonic Cosmo Fighter
action|Sengoku Basara: Samurai Heroes
action|Senran Kagura Shinovi Versus
action|Senran Kagura: Estival Versus
other|Serial Experiments Lain
shooter|Serious Sam Double D
strategy|Seven Kingdoms II: The Fryhtan Wars
other|Seven Knights
rpg|Severance: Blade of Darkness
action|Severed
action|Shadow Man: 2econd Coming
shooter|Shadow Warrior 3
adventure|Shadow of the Comet
rpg|ShadowCaster
action|Shank 2
strategy|Shattered Galaxy
strategy|Shattered Union
sport|Shaun White Snowboarding
simulation|Shelter
puzzle|Shenzhen I/O
shooter|Sheriff
action|Sherlock Holmes: Chapter One
action|Shin Bokura no Taiyō: Gyakushū no Sabata
fighting|Shin Kidō Senki Gundam Wing: Endless Duel
rpg|Shin Megami Tensei: Devil Summoner
rpg|Shin Megami Tensei: Digital Devil Saga 2
rpg|Shin Megami Tensei: Nine
rpg|Shining Force CD
rpg|Shining Force: The Sword of Hajya
shooter|ShootMania Storm
action|Shrek Forever After
simulation|Silent Hunter II
shooter|Silent Line: Armored Core
simulation|SimCity DS 2
simulation|SimCity Societies: Destinations
simulation|SimIsle
strategy|SimPark
adventure|Simon the Sorcerer 4: Chaos Happens
adventure|Simon the Sorcerer II: The Lion, the Wizard and the Wardrobe
other|Skate or Die!
shooter|Sky Kid
sport|SkyRoads
action|Skylanders: Imaginators
sport|Slalom
sport|Smuggler's Run 2: Hostile Territory
platformer|Soccer Kid
rpg|Solatorobo: Red the Hunter
strategy|Soldiers of Anarchy
shooter|SonSon
platformer|Sonic Dream Team
other|Sonic's Schoolhouse
sport|Sorare
action|South Park: Snow Day!
shooter|Space Harrier 3-D
shooter|Space Invaders Extreme
rpg|Space Rangers
simulation|Space Station 13
platformer|Space Station Silicon Valley
action|Space Taxi
puzzle|SpaceChem
rpg|Spectrobes
sport|Speed Racer: The Videogame
rpg|SpellForce: The Order of Dawn
action|Sphinx and the Cursed Mummy
fighting|Spider-Man and Venom: Maximum Carnage
action|Spider-Man: Mysterio's Menace
fighting|Splatterhouse 2
fighting|Splatterhouse 3
platformer|SpongeBob SquarePants: Revenge of the Flying Dutchman
platformer|SpongeBob SquarePants: The Yellow Avenger
action|SpongeBob's Atlantis SquarePantis
platformer|Spyro: Shadow Legacy
puzzle|Stack-Up
other|Stadium Events
strategy|Stalingrad
simulation|Star Raiders
rpg|Star Stable
shooter|Star Trek: Voyager – Elite Force
shooter|Star Wars Arcade
action|Star Wars: Obi-Wan
strategy|StarCraft: Insurrection
action|Starlink: Battle for Atlas
adventure|Starry Sky
shooter|Starship Troopers
shooter|Stinger
sport|Street Slam
simulation|Strike Commander
simulation|Strike Suit Zero
strategy|Stronghold
sport|Stunt Car Racer
strategy|Sudden Strike 2
strategy|Sudden Strike 3: Arms for Victory
rpg|Suikoden IV
sport|Summer Games
rpg|Summoner 2
action|Sunless Sea
adventure|Super Adventure Island II
shooter|Super Cobra
fighting|Super Dragon Ball Z
fighting|Super Gem Fighter Mini Mix
action|Super Kirby Clash
platformer|Super Mario Bros. Crossover
platformer|Super Meat Boy Forever
platformer|Super Monkey Ball Adventure
other|Super Monkey Ball Touch & Roll
puzzle|Super Puzzle Bobble 2
platformer|Super Star Wars: Return of the Jedi
fighting|Super Street Fighter II Turbo HD Remix
strategy|Supremacy: Your Will Be Done
horror|Survarium
rpg|Suzerain
action|Sword of the Berserk: Guts' Rage
sport|Sydney 2000
other|Synthesia
fighting|TNA Impact!
sport|TOCA Race Driver
sport|TOCA Race Driver 2
simulation|Tachyon: The Fringe
platformer|Tak: The Great Juju Challenge
action|TaleSpin
rpg|Tales of Innocence
action|Tales of Maj'Eyal
rpg|Tales of Xillia 2
sport|TalesRunner
shooter|Tannenberg
action|Taz-Mania
action|Taz: Wanted
strategy|Team Buddies
rpg|Technomage
sport|Tecmo Cup Soccer Game
action|Teenage Mutant Ninja Turtles: Mutants in Manhattan
sport|Tehkan World Cup
rpg|Temtem
shooter|Terminator 3: Rise of the Machines
shooter|Terminator 3: War of the Machines
shooter|Terra Cresta
puzzle|TetraVex
puzzle|TetriNET
puzzle|Tetris 2
other|That Dragon, Cancer
puzzle|The 11th Hour
other|The Activision Decathlon
platformer|The Addams Family: Pugsley's Scavenger Hunt
action|The Adventures of Cookie & Cream
action|The Amazing Spider-Man: Web of Fire
action|The Ant Bully
platformer|The Astyanax
rpg|The Banner Saga 2
rpg|The Banner Saga 3
other|The Black Eyed Peas Experience
platformer|The Blues Brothers
adventure|The Book of Unwritten Tales
fighting|The Bouncer
rpg|The Caligula Effect
fighting|The Combatribes
shooter|The Crossing
rpg|The Elder Scrolls: Blades
strategy|The Fall: Last Days of Gaia
adventure|The Feeble Files
platformer|The Flintstones: The Treasure of Sierra Madrock
adventure|The Great Ace Attorney 2: Resolve
action|The Great Escape
fighting|The Grim Adventures of Billy & Mandy
rpg|The Guild 2
other|The Hip Hop Dance Experience
adventure|The Hitchhiker's Guide to the Galaxy
shooter|The House of the Dead 4
other|The Idolmaster Cinderella Girls
fighting|The King of Fighters Neowave
rpg|The Kings' Crusade
adventure|The Last Campfire
rpg|The Legend of Heroes: Trails in the Sky the 3rd
action|The Lego Movie 2 Videogame
rpg|The Lord of the Rings: Tactics
action|The Mark of Kri
action|The Maw
adventure|The Night of the Rabbit
action|The Nightmare Before Christmas: Oogie's Revenge
simulation|The Park
simulation|The Patrician
puzzle|The Room
other|The Rub Rabbits!
puzzle|The Sentinel
adventure|The Silver Case
platformer|The Simpsons: Bart vs. the Juggernauts
simulation|The Sumerian Game
rpg|The Surge 2
rpg|The Technomancer
shooter|The Transformers
action|The Uncanny X-Men
rpg|The West
horror|The X-Files: Resist or Serve
other|Theatrhythm Final Fantasy: Curtain Call
rpg|Threads of Fate
shooter|Thunder Force V
rpg|Tibia Micro Edition
adventure|Tigger's Honey Hunt
other|Time Crisis 5
adventure|Time Hollow
action|Tintin on the Moon
sport|Tiny Toon Adventures: ACME All-Stars
rpg|Titan Quest: Immortal Throne
simulation|Tokimeki Memorial 2
shooter|Tom Clancy's Ghost Recon: Desert Siege
shooter|Tom Clancy's Ghost Recon: Island Thunder
shooter|Tom Clancy's Rainbow Six: Shadow Vanguard
shooter|Tom Clancy's The Division Resurgence
action|Tomb Raider: The Prophecy
platformer|Tomba! 2: The Evil Swine Return
rpg|Too Human
sport|Top Spin 2
sport|TopSpin 2K25
strategy|Total Annihilation: Kingdoms
sport|Total Immersion Racing
strategy|Total War: Pharaoh
action|Totally Rad
sport|Touchdown Fever
shooter|Touhou Bunkachou ~ Shoot the Bullet
fighting|Touhou Hisoutensoku
fighting|Touhou Hyouibana ~ Antinomy of Common Flowers
shooter|Touhou Kishinjou ~ Double Dealing Character
puzzle|Tower of Saviors
strategy|Town of Salem
simulation|Township
action|Toy Commander
other|Track & Field II
sport|TrackMania DS
shooter|Transformers: Dark of the Moon
action|Transformers: Devastation
shooter|Transformers: Rise of the Dark Spark
simulation|Transport Giant
simulation|Trap Adventure 2
simulation|Trauma Team
sport|Trials Evolution
shooter|Tribes 2
strategy|TripleA
action|Trojan
shooter|Trouble Shooter
action|Tumblepop
simulation|Turmoil
simulation|Twinity
simulation|Two Point Campus
strategy|Two Thrones
shooter|U.N. Squadron
other|UFC 2009 Undisputed
strategy|UFO: Aftermath
action|Ugh!
platformer|Ultimate Ghosts 'n Goblins
fighting|Ultra Street Fighter II: The Final Challengers
fighting|Umineko: Golden Fantasia
strategy|Urban Assault
other|Urban Rivals
shooter|Urban Strike
shooter|Uridium
other|VOEZ
rpg|Valkyrie Profile: Covenant of the Plume
rpg|Venetica
adventure|Versailles 1685
adventure|Versailles II: Testament of the King
sport|Virtua Tennis 2
other|Virtual Kasparov
simulation|Viscera Cleanup Detail
other|Viva Piñata: Party Animals
other|Volleyball
shooter|Vulgus
sport|WCW Mayhem
sport|WCW vs. nWo: World Tour
sport|WCW vs. the World
sport|WRC 6
sport|WRC 8 FIA World Rally Championship
sport|WWE Survivor Series
sport|WWF Attitude
sport|WWF War Zone
fighting|WWF WrestleMania Challenge
other|Wacky Worlds Creativity Studio
adventure|Wagamama High Spec
platformer|Wallace & Gromit in Project Zoo
rpg|Wallace & Gromit's Grand Adventures
fighting|War Gods
strategy|Wargame: AirLand Battle
strategy|Warhammer 40,000: Dawn of War – Winter Assault
strategy|Warhammer: Dark Omen
strategy|Warhammer: Mark of Chaos
shooter|Warhammer: Vermintide 2
other|WarioWare, Inc.: Mega Party Games!
action|Warriors All-Stars
action|Warriors Orochi 3
action|Way of the Samurai 2
action|Way of the Samurai 4
platformer|Werewolf: The Last Warrior
rpg|White Knight Chronicles
action|Wild Metal Country
puzzle|Windosill
simulation|Wing Commander: Armada
simulation|Wing Commander: Prophecy
action|Wings of Fury
action|Winnie the Pooh's Rumbly Tumbly Adventure
sport|Winter Challenge
sport|Winter Olympics
sport|Wipeout HD
sport|Wipeout Pulse
sport|Wipeout Pure
rpg|Wizardry V: Heart of the Maelstrom
rpg|Wizardry VII: Crusaders of the Dark Savant
rpg|WolfQuest
shooter|World War II Online
strategy|Worms: Battle Islands
other|Worms: Clan Wars
other|Wurm Online
fighting|X-Men 2: Clone Wars
adventure|X-Men: Madness in Murderworld
platformer|X-Men: Mutant Apocalypse
action|X-Men: Wolverine's Rage
rpg|Xenoblade Chronicles 2: Torna – The Golden Country
shooter|Xexex
action|Yaiba: Ninja Gaiden Z
adventure|Yesterday
rpg|Yo-kai Watch 3
rpg|Ys IV: Mask of the Sun
strategy|Yu-Gi-Oh! Master Duel
fighting|Yū Yū Hakusho Makyō Tōitsusen
puzzle|ZZT
shooter|Zero Tolerance
shooter|Zone of the Enders: The 2nd Runner
simulation|Zoo Tycoon 2: Marine Mania
simulation|Zoo Tycoon DS
action|Aperture Desk Job
strategy|Ara: History Untold
platformer|Atlantis no Nazo
action|Baldo
puzzle|Cocoon
platformer|Denshattack!
action|Destroy All Humans! 2 – Reprobed
rpg|Disgaea 7: Vows of the Virtueless
simulation|Disney Dreamlight Valley
rpg|Dokapon Kingdom
strategy|Dominions II: The Ascension Wars
other|Dragon Ball: Sparking! Zero
shooter|Earth Defense Force 2017
horror|Emio – The Smiling Man: Famicom Detective Club
rpg|Enshrouded
strategy|Evil Genius 2: World Domination
shooter|Exoprimal
sport|F1 Manager 2023
rpg|Final Fantasy VII: Ever Crisis
horror|Five Nights at Freddy's: Help Wanted 2
shooter|Flying Shark
sport|Football Manager 26
other|Fortnite Festival
platformer|Frogatto & Friends
rpg|Fuga: Melodies of Steel
adventure|Full Metal Daemon: Muramasa
shooter|Global Defence Force
shooter|Gunbird 2
rpg|Harry Potter: Magic Awakened
sport|Harry Potter: Quidditch Champions
puzzle|Hole.io
strategy|Honkai: Nexus Anima
horror|Ill
shooter|Immortals of Aveum
action|Jusant
platformer|Kirby's Return to Dream Land Deluxe
rpg|Long Live the Queen
action|Marvel's Iron Man
adventure|Master Detective Archives: Rain Code
horror|Milk outside a bag of milk outside a bag of milk
action|Mina the Hollower
rpg|My Time At Portia
shooter|Necromunda: Hired Gun
adventure|New Tales from the Borderlands
other|Nintendo World Championships: NES Edition
other|Oasis
rpg|Oceanhorn 2: Knights of the Lost Realm
rpg|Octopath Traveler 0
platformer|Oddworld: Soulstorm
puzzle|Opus Magnum
rpg|Paradise Killer
rpg|Persona 5 Tactica
rpg|Persona 5: The Phantom X
strategy|Pharaoh: A New Era
shooter|Phelios
adventure|Planet of Lana
shooter|R-Type Final 2
platformer|Replaced
other|Rhythm Heaven Groove
sport|Rocket Racing
sport|Roller Champions
rpg|Rune Factory 5
other|S&box
shooter|Sengoku Blade
platformer|Shadow Labyrinth
rpg|Snufkin: Melody of Moominvalley
shooter|Sonic Rumble
rpg|Soul Hackers 2
rpg|Soul Nomad & the World Eaters
puzzle|Storyteller
sport|Street Racer
adventure|The Expanse: A Telltale Series
rpg|The Immortal
adventure|The Invincible
rpg|The Legend of Heroes: Trails of Cold Steel II
rpg|The Outer Worlds 2
adventure|The Pedestrian
rpg|The Witcher: Monster Slayer
fighting|Them's Fightin' Herds
adventure|There Is No Game: Wrong Dimension
simulation|Tiny Glade
action|Tomb Raider Reloaded
adventure|Until Then
sport|WRC Generations
rpg|Werewolf: The Apocalypse – Earthblood
shooter|Witchfire
puzzle|World of Goo 2
adventure|Your Turn To Die -Death Game By Majority-
adventure|Yuppie Psycho
action|Zapper: One Wicked Cricket
shooter|Zero Gunner 2
simulation|Airborne Kingdom
adventure|Alba: A Wildlife Adventure
other|Barotrauma
rpg|Battle Brothers
shooter|Battlegrounds Mobile India
action|Bayonetta Origins: Cereza and the Lost Demon
rpg|Black Book
simulation|Blue Lightning
other|Bomb Rush Cyberfunk
horror|Bramble: The Mountain King
action|Card Shark
action|Chorus
horror|Clive Barker's Hellraiser: Revival
strategy|Close Combat: A Bridge Too Far
horror|Content Warning
shooter|Crime Boss: Rockay City
rpg|Cris Tales
rpg|Dark and Darker
rpg|Darkest Dungeon II
action|Deliver Us The Moon
sport|Destruction AllStars
rpg|Diablo IV: Lord of Hatred
adventure|Dordogne
sport|Drag x Drive
rpg|Dragon Quest Treasures
sport|EA Sports College Football 25
adventure|ENA: Dream BBQ
other|Eggy Party
simulation|Enemy Engaged: Apache vs Havoc
rpg|Enotria: The Last Song
horror|Escape the Backrooms
sport|F1 Manager 2024
strategy|FAU-G
horror|Faith: The Unholy Trinity
rpg|Fantasy Life i: The Girl Who Steals Time
rpg|Farmagia
horror|Fatal Frame II: Crimson Butterfly Remake
shooter|Finalizer
sport|Football Manager 2022
adventure|Fort Solis
shooter|GTFO
strategy|Genius Invokation TCG
action|Ghostbusters: Spirits Unleashed
other|Ghostrunner 2
rpg|Girls' Frontline 2: Exilium
adventure|Goodbye Volcano High
rpg|Granblue Fantasy: Relink
rpg|Heaven Burns Red
simulation|Infiltrator
other|Is This Seat Taken?
shooter|Isonzo
action|Just Shapes & Beats
sport|KartRider: Drift
strategy|Kennedy Approach
rpg|King's Bounty II
action|Kunitsu-Gami: Path of the Goddess
strategy|Last Train Home
simulation|Lego Fortnite
rpg|Limbus Company
rpg|Lineage W
platformer|Liquid Kids
horror|Madison
shooter|Mecha Break
shooter|Mighty Doom
platformer|Mio: Memories in Orbit
rpg|Mortal Kombat: Onslaught
strategy|Mushroom Wars 2
simulation|NIMBY Rails
action|No More Heroes III
strategy|Northgard
simulation|PC Building Simulator 2
strategy|Park Beyond
rpg|Path to Nowhere
simulation|Petit Planet
action|Pico Park
strategy|Plants vs. Zombies 3: Evolved
puzzle|Poly Bridge 3
simulation|Prison Architect 2
horror|Propnight
platformer|Radical Rex
other|Resonite
sport|Rocket League Sideswipe
platformer|Rod Land
platformer|Rogue Legacy 2
horror|Routine
other|Royal Match
sport|Screamer
action|Second Samurai
platformer|Shantae and the Seven Sirens
other|Shining Nikki
platformer|Skul: The Hero Slayer
other|Smile of the Arsnotoria
shooter|Sol Cresta
adventure|Somerville
strategy|Songs of Conquest
platformer|Sonic Colors: Ultimate
adventure|SpongeBob SquarePants: The Patrick Star Game
action|SpongeBob SquarePants: Titans of the Tide
rpg|Star Ocean: The Divine Force
horror|Stasis
rpg|Stella Sora
strategy|Stonkers
strategy|Stronghold: Warlords
shooter|Stumble Guys
platformer|Super Monkey Ball: Banana Mania
platformer|Tales of Kenzera: Zau
rpg|Tales of Luminaria
shooter|Tank Battalion
adventure|Tears of Themis
adventure|Thank Goodness You're Here!
simulation|The Bus
rpg|The First Descendant
adventure|The Forgotten City
other|The Hidden Treasure of Area Zero
simulation|The Idolmaster Starlit Season
shooter|The Last Hope: Dead Zone Survival
rpg|The Legend of Heroes: Trails into Reverie
rpg|The Legend of Heroes: Trails through Daybreak
rpg|The Legend of Sword and Fairy 7
action|The Liar Princess and the Blind Prince
simulation|The Lord of the Rings: Return to Moria
action|The Plucky Squire
other|The Rogue Prince of Persia
strategy|The Settlers: New Allies
rpg|The Witcher 3: Wild Hunt – Songs of the Past
simulation|Timberborn
shooter|Touhou Gouyoku Ibun ~ Sunken Fossil World
rpg|Touhou Lost Word
other|Trombone Champ
adventure|Tsukihime: A piece of blue glass moon
puzzle|Tutankham
shooter|Twin Cobra
platformer|Ultimate Chicken Horse
rpg|Vampire: The Masquerade – Swansong
action|Veil of Darkness
rpg|Visions of Mana
rpg|Warcraft III Reforged: Forsaken Kingdom
strategy|Warcraft Rumble
strategy|Warfare 1917
sport|Windjammers 2
rpg|Ys X: Nordics
rpg|Zero Parades: For Dead Spies
adventure|1000xResist
action|1348 Ex Voto
action|1428: Shadows over Silesia
adventure|A Space for the Unbound
adventure|AI: The Somnium Files - nirvanA Initiative
rpg|Achilles: Legends Untold
other|Agreeee
action|Airborne Ranger
horror|Amanda the Adventurer
other|Another Crab's Treasure
action|Assassin's Creed Nexus VR
other|Assetto Corsa Rally
horror|Asylum
rpg|Atelier Ryza 2: Lost Legends & the Secret Fairy
rpg|Atelier Yumia: The Alchemist of Memories & the Envisioned Land
rpg|Atlas Fallen
action|Azure Striker Gunvolt 2
rpg|BROK the InvestiGator
action|Ball x Pit
shooter|Barettofiriatachi no Yami-Ichiba ~ 100th Black Market
adventure|Before Your Eyes
other|Behind the Frame: The Finest Scenery
adventure|Beyond a Steel Sky
adventure|Bokuhime Project
sport|Buggy
strategy|Builders of Egypt
other|Calculator
strategy|Carrier Command
shooter|Castle of Shikigami III
rpg|Chained Echoes
sport|Chocobo GP
adventure|Chronomaster
rpg|Citizen Sleeper 2: Starward Vector
adventure|Coffee Talk Tokyo
shooter|Contraband Police
rpg|Crystar
other|DNF Duel
shooter|Dangerous Seed
fighting|Dark Rift
horror|Deadly Premonition 2: A Blessing in Disguise
horror|Death Come True
action|Death's Door
shooter|DeathKeep
other|Diablo IV: Vessel of Hatred
shooter|DoDonPachi Saidaioujou
fighting|Double Dragon Advance
shooter|Dragon Blaze
rpg|Dragon Throne: Battle of Red Cliffs
rpg|Duet Night Abyss
rpg|Dungeons & Dragons: Dark Alliance
action|Dustborn
fighting|EA Sports UFC 5
rpg|Ender Lilies: Quietus of the Knights
sport|Everspace 2
simulation|Expeditions: A MudRunner Game
strategy|Farlanders
simulation|Farming Simulator 22
sport|Fast Fusion
other|Fate/EXTRA Record
rpg|Final Fantasy XIV: Endwalker
other|Flashback 2
platformer|Future Knight
rpg|Gamedec
adventure|Genesis Noir
action|Getsu Fūma Den: Undying Moon
other|Good Pizza, Great Pizza
platformer|Gorilla Tag
shooter|Gradius Origins
adventure|Hamidashi Creative
simulation|Harold Halibut
horror|Hello Neighbor 2
rpg|Hellpoint
platformer|Hextech Mayhem: A League of Legends Story
other|HoloCure - Save the Fans!
action|Hood: Outlaws & Legends
sport|Hot Wheels: Race Off+
puzzle|Immortality
rpg|In Stars and Time
shooter|Judas
rpg|Keep Driving
platformer|Kid Chaos
rpg|King Arthur: Knight's Tale
sport|Konami's Ping Pong
action|LEGO Voyagers
fighting|Lego Brawls
action|Little Witch Nobeta
puzzle|Lost Records: Bloom & Rage
rpg|Lost Soul Aside
sport|MLB: The Show 22
sport|Madden NFL 23
rpg|Madoka Magica Magia Exedra
adventure|Magical Girl Witch Trials
fighting|Marvel MaXimum Collection
shooter|Master of Weapon
fighting|Melty Blood: Type Lumina
action|Metro Awakening VR
other|Militsioner
other|Monopoly Go!
other|My Talking Angela 2
shooter|MyHouse.wad
sport|NBA 2K26
fighting|Naruto x Boruto: Ultimate Ninja Storm Connections
strategy|Nebuchadnezzar
rpg|Neural Cloud
platformer|Nickelodeon All-Star Brawl 2
rpg|Of Ash and Steel
sport|OlliOlli World
simulation|Ooblets
adventure|Open Roads
platformer|Osman
shooter|Out Zone
simulation|Planet Coaster 2
simulation|Planet Zoo 2
action|Planet of Lana II
puzzle|Pode
simulation|Police Simulator: Patrol Officers
puzzle|Potion Craft
action|Praey for the Gods
adventure|Raging Loop
adventure|Re:Zero − Starting Life in Another World: The Prophecy of the Throne
action|Relooted
platformer|Rivals of Aether II
shooter|Road to Vostok
simulation|RollerCoaster Tycoon Classic
fighting|Scott Pilgrim EX
rpg|Shadow Madness
rpg|Shiren the Wanderer: The Mystery Dungeon of Serpentcoil Island
rpg|Snowbreak: Containment Zone
strategy|Spartan
other|Splatoon 3: Side Order
strategy|Stacklands
strategy|Star Trek Voyager: Across the Unknown
strategy|Star Trek: Infinite
rpg|Steelrising
action|Steven Universe: Unleash the Light
rpg|Tainted Grail: The Fall of Avalon
shooter|The Dark Pictures: Switchback VR
rpg|The DioField Chronicle
adventure|The Drifter
rpg|The First Berserker: Khazan
rpg|The Hundred Line: Last Defense Academy
rpg|The Legend of Heroes: Trails Beyond the Horizon
rpg|The Legend of Heroes: Trails of Cold Steel III
rpg|The Legend of Heroes: Trails to Azure
action|The Legend of Zelda: Skyward Sword HD
action|The Midnight Walk
simulation|The Powder Toy
fighting|The Rumble Fish 2
simulation|The Sims 4: Cottage Living
action|The Stone of Madness
rpg|The Summoning
rpg|The Thaumaturge
other|Theatrhythm: Final Bar Line
sport|Tokyo Xtreme Racer
sport|Tony Hawk's Pro Skater 3 + 4
horror|Tormented Souls
shooter|Touhou Juuouen ~ Unfinished Dream of All Living Ghost
shooter|Touhou Kinjoukyou ~ Fossilized Wonders
shooter|Touhou Kouryuudou ~ Unconnected Marketeers
action|Trek to Yomi
shooter|Trepang2
rpg|Tribes of Midgard
rpg|Trickcal: Chibi Go
platformer|Trine 5: A Clockwork Conspiracy
rpg|Valkyrie Elysium
puzzle|Venba
rpg|Wartales
sport|What the Car?
action|World's End Club
rpg|Yakuza Kiwami 3 & Dark Ties
sport|Zany Golf
simulation|1 in 8 Billion
rpg|AFK Journey
adventure|Ace Attorney Investigations Collection
shooter|Active Matter
sport|Actua Golf
strategy|Age of Empires Mobile
other|Alentejo: Tinto's Law
platformer|Alex Kidd in Miracle World DX
adventure|Anemoi
platformer|Antonblast
action|Aphelion
fighting|Aquapazza: Aquaplus Dream Match
rpg|Ark: Survival Ascended
action|Atari 50: The Anniversary Celebration
rpg|Atelier Ryza 3: Alchemist of the End & the Secret Key
rpg|Atelier Sophie 2: The Alchemist of the Mysterious Dream
strategy|Attack of the Mutant Penguins
strategy|Backpack Battles
simulation|Balls of Steel
other|Banana
rpg|Bandle Tale: A League of Legends Story
action|Batora: Lost Haven
shooter|BattleBit Remastered
adventure|Beacon Pines
rpg|Bless Unleashed
rpg|Blue Protocol
adventure|Bluey: The Videogame
strategy|Broken Arrow
rpg|Brown Dust 2
platformer|Bubsy in: The Purrfect Collection
adventure|Bugsnax
simulation|Bus Bound
puzzle|Carto
platformer|Chained Together
sport|Circuit Superstars
action|Clash: Artifacts of Chaos
strategy|Close Combat
horror|Code Violet
shooter|Combat Master Mobile
platformer|Convergence: A League of Legends Story
simulation|Coral Island
adventure|Core Keeper
rpg|Crisis Core: Final Fantasy VII Reunion
other|Cruelty Squad
platformer|Cyber Shadow
action|Daemon X Machina: Titanic Scion
shooter|Dark Arena
shooter|Death Horizon: Reloaded
rpg|Death end re;Quest 2
action|Deliver At All Costs
action|Deliver Us Mars
simulation|Democracy 4
platformer|Demon Turf
platformer|Disney Illusion Island
rpg|Disney Mirrorverse
strategy|Dominions: Priests, Prophets and Pretenders
rpg|Dragon Quest Monsters: The Dark Prince
other|Dread Hunger
adventure|Drowned God
rpg|Dual Universe
rpg|ELEX 2
rpg|Eastward
rpg|Edge of Eternity
rpg|Eiyuden Chronicle: Rising
puzzle|Emeraldia
strategy|Empires of the Undergrowth
simulation|Endless Ocean Luminous
action|Endling: Extinction is Forever
shooter|Entropy: Zero 2
action|Eternal Strands
other|Everhood
other|Everybody 1-2-Switch!
sport|FIFA Heroes
rpg|Fantasian
rpg|Fantasy Empires
rpg|Final Fantasy XIV: Dawntrail
strategy|Fire Emblem Shadows
shooter|Fire Shark
rpg|Flintlock: The Siege of Dawn
sport|Football Manager 27
rpg|For the King II
shooter|FragPunk
adventure|Freddi Fish 4: The Case of the Hogfish Rustlers of Briny Gulch
platformer|Freedom Planet 2
shooter|Frenzy
other|Game & Watch: The Legend of Zelda
rpg|Gates of Skeldal
horror|Go Home Annie
sport|Goals
other|Granblue Fantasy Versus: Rising
rpg|Grime
action|Grounded 2
shooter|Gundam Evolution
horror|Gylt
simulation|Hardwar
rpg|Harvestella
other|Hello, Mario!
simulation|Hmmsim Metro
adventure|Hookah Haze
simulation|House Flipper 2
shooter|Hrot
adventure|Impostor Factory
action|Infernax
adventure|Invincible Presents: Atom Eve
strategy|Iris and the Giant
action|Jack the Nipper
action|Jeepney Simulator
other|John Carpenter's Toxic Commando
other|Jujutsu Kaisen: Cursed Clash
other|Kid A Mnesia Exhibition
platformer|Klonoa Phantasy Reverie Series
action|Laika: Aged Through Blood
rpg|Last Epoch
sport|Le Mans Ultimate
action|Legacy of Kain: Soul Reaver 1-2 Remastered
other|Lego Party
shooter|Lemnis Gate
platformer|Lil Gator Game
simulation|Little Kitty, Big City
rpg|Little Noah: Scion of Paradise
adventure|Little Orpheus
rpg|Little Witch in the Woods
adventure|Loopers
puzzle|Lorelei and the Laser Eyes
action|Lost in Random
sport|MLB: The Show 21
puzzle|Maquette
fighting|Marvel vs. Capcom Fighting Collection: Arcade Classics
puzzle|McPixel 3
strategy|Medieval Lords: Soldier Kings of Europe
rpg|Mega Man Star Force Legacy Collection
rpg|Megaton Musashi
fighting|Mirai Ninja
rpg|Monark
platformer|Monty on the Run
shooter|Moon Shuttle
action|Motorslice
platformer|Mouser
shooter|Mullet MadJack
adventure|Mundaun
sport|NASCAR Rivals
sport|NBA 2K24
sport|Necrodome
sport|Nickelodeon Kart Racers 3: Slime Speedway
adventure|No Case Should Remain Unsolved
sport|Omega Strikers
puzzle|Once Upon A Katamari
other|One Million Checkboxes
shooter|Outwars
simulation|Pacific Drive
adventure|Pajama Sam 3: You Are What You Eat from Your Head to Your Feet
puzzle|Patrick's Parabox
rpg|Pax Dei
platformer|Penny's Big Breakaway
rpg|Pinball Quest
simulation|Pools
shooter|Postal: Brain Damaged
rpg|Prince of Qin
sport|Project Motor Racing
simulation|Rail Route
platformer|Record of Lodoss War: Deedlit in Wonder Labyrinth
action|Romeo Is a Dead Man
shooter|Samurai Aces
horror|Sense: A Cyberpunk Ghost Story
platformer|Shantae Advance: Risky Revolution
fighting|Shingen Samurai-Fighter
rpg|Shiren the Wanderer: The Tower of Fortune and the Dice of Fate
simulation|Shuten Order
rpg|Sigma Star Saga
rpg|Silver Palace
horror|Silver Pines
other|Skate Story
action|Skull Island: Rise of Kong
shooter|Slordax: The Unknown Enemy
platformer|Solar Ash
platformer|Song of Nunu: A League of Legends Story
rpg|Spelljammer: Pirates of Realmspace
adventure|Spilled!
action|Star Wars: Hunters
rpg|Starbase
adventure|Stella of The End
simulation|Story of Seasons: Pioneers of Olive Town
strategy|Stranded: Alien Dawn
rpg|Stray Blade
shooter|Strikers 1945 II
rpg|Strinova
platformer|Super Monkey Ball: Banana Rumble
rpg|Super Robot Wars 30
strategy|Surviving the Aftermath
rpg|Sword of Aragon
strategy|Tactical Breach Wizards
rpg|Tales of the Neon Sea
simulation|Tales of the Shire: A The Lord of the Rings Game
adventure|Tamagotchi Plaza
sport|Taxi Chaos
action|Tchia
action|Teenage Mutant Ninja Turtles: Mutants Unleashed
strategy|Terra Invicta
adventure|The Excavation of Hob's Barrow
sport|The Final Round
puzzle|The House of Da Vinci
other|The Idolmaster SideM: Growing Stars
other|The King Is Watching
strategy|The Lamplighters League
rpg|The Legend of Heroes: Trails of Cold Steel IV
other|The Legend of Tianding
rpg|The Life and Suffering of Sir Brante
rpg|The Mageseeker: A League of Legends Story
strategy|The Outforce
puzzle|The Room: Old Sins
simulation|The Sims 4: For Rent
simulation|The Sims 4: High School Years
adventure|The Space Bar
rpg|Tiny Bookshop
puzzle|Topolon
action|Touken Ranbu Warriors
adventure|Towerborne
shooter|Truxton II
simulation|Ukrainian Fight Drone Simulator
sport|Uma Musume Pretty Derby: Party Dash
adventure|Unforeseen Incidents
action|Unknown 9: Awakening
puzzle|Urban Myth Dissolution Center
rpg|Various Daylife
action|Venus The Flytrap
simulation|Venus Vacation Prism: Dead or Alive Xtreme
simulation|Wanderstop
strategy|War Hospital
shooter|Warhammer 40,000: Boltgun
strategy|Warhammer 40,000: Mechanicus II
horror|Weird Dreams
action|White Day: A Labyrinth Named School
action|World of Demons
shooter|Wrath: Aeon of Ruin
other|Yunyun Syndrome!? Rhythm Psychosis
sport|despelote
rpg|171
action|20 Minutes Till Dawn
platformer|30XX
adventure|7'scarlet
adventure|A Juggler's Tale
puzzle|A Little to the Left
adventure|A Memoir Blue
sport|AFL 23
rpg|Abyssdia
sport|Ace Racer
sport|Actua Ice Hockey 2
sport|Actua Soccer 2
horror|Ad Infinitum
other|Aether Gazer
platformer|After Us
adventure|Afterlove EP
strategy|Age of History 3
shooter|Aimlabs
platformer|Airball
adventure|Alfred Hitchcock – Vertigo
shooter|Alien Hominid Invasion
adventure|An Alt Girl for Skoof
simulation|Animal Crossing: New Horizons – Happy Home Paradise
adventure|Another Code: Recollection
shooter|Apex Legends Mobile
simulation|Aquatico
rpg|Ar nosurge
rpg|Arboria
shooter|Arcadia
rpg|Ariana and the Elder Codex
adventure|Arzette: The Jewel of Faramore
rpg|Asgard's Wrath 2
rpg|Ashen Empires
strategy|Astral Masters
shooter|Astro Chase
rpg|Atelier Resleriana: Forgotten Alchemy & the Liberator of Polar Night
rpg|Atelier Resleriana: The Red Alchemist & the White Guardian
platformer|Avenging Spirit
rpg|Azur Promilia
platformer|Babbdi
sport|Backyard Baseball
platformer|Battle Kid: Fortress of Peril
strategy|Beecarbonize
horror|Bendy and the Dark Revival
puzzle|Big Brain Academy: Brain vs. Brain
sport|Bike Daisuki! Hashiriya Kon – Rider's Spirits
rpg|Blacktail
action|Blaster Master Zero 3
rpg|BlazBlue Alternative: Dark War
other|Bleach: Rebirth of Souls
sport|Blood Bowl 3
shooter|Blood Strike
action|Bounty Star
rpg|Boyfriend Dungeon
action|Buccaneer
adventure|Buddy Mission: Bond
rpg|COPS 2170: The Power of Law
rpg|Calamity Angels: Special Delivery
shooter|Caliber
sport|Car Mechanic Simulator 2021
rpg|Cassette Beasts
rpg|Cat Quest III
action|Caves of Qud
adventure|Chicory: A Colorful Tale
fighting|Cobra Kai: The Karate Kid Saga Continues
simulation|Coffee Talk Episode 2: Hibiscus & Butterfly
other|Consume Me
action|Cosmic Cruiser
other|Crashout Crew
sport|Crazy Cars
platformer|Crossy Road Castle
sport|Cruis'n Blast
strategy|Crying Suns
other|CryptoZoo
adventure|Cupid Parasite
action|Curse of the Dead Gods
action|Curse of the Sea Rats
other|Cytus II
shooter|D-Day
rpg|Danganronpa S: Ultimate Summer Camp
strategy|Dark Legions
horror|Dead Reset
other|Death Howl
rpg|Destiny 2: The Final Shape
rpg|Destiny: Rising
horror|Devour
other|Dissidia Duellum Final Fantasy
strategy|Distant Worlds 2
horror|Doki Doki Literature Club Plus!
rpg|Dolphin Wave
strategy|Dome Keeper
simulation|Doraemon Story of Seasons: Friends of the Great Kingdom
action|Dragon Ball: The Breakers
rpg|Dragon Quest Tact
rpg|Dragon Quest VII Reimagined
shooter|Dragon Saber
other|Draw & Guess
puzzle|Drop Duchy
simulation|Drums Rock
adventure|Duck Detective: The Secret Salami
simulation|Dungeon Village
action|Earth Defense Force 5
adventure|Easy Delivery Co.
strategy|Empire of the Ants
rpg|Encased
rpg|Ender Magnolia: Bloom in the Mist
other|Endless Dungeon
strategy|Endless Legend II
simulation|Epic Astro Story
shooter|Eschatos
sport|Everybody's Golf: Hot Shots
rpg|Ex Astris
rpg|Exstetra
platformer|F.I.S.T.: Forged In Shadow Torch
adventure|FAR: Changing Tides
other|Fae Farm
adventure|Fall of Porcupine
other|Fashion Dreamer
rpg|Felvidek
action|Fiendish Freddy's Big Top O'Fun
shooter|Fighting Hawk
action|Fights in Tight Spaces
shooter|Final Fantasy VII: The First Soldier
simulation|Flotsam
simulation|Flying Corps
shooter|Foamstars
adventure|Foolish Mortals
strategy|Gambonanza
other|Ganbare Goemon Daishuugo!
rpg|Garden Story
shooter|Gates of Zendocon
shooter|Gears of War: Reloaded
sport|Gensou SkyDrift
fighting|GigaBash
sport|Golf Club: Wasteland
adventure|Goodnight Universe
strategy|Goose Goose Duck
shooter|Graven
horror|Greyhill Incident
platformer|Grimace's Birthday
other|Guilty as Sock!
puzzle|Guzzler
action|Hardspace: Shipbreaker
adventure|Harmony: The Fall of Reverie
platformer|Have a Nice Death
other|He Fucked The Girl Out of Me
horror|Heartworm
shooter|Hell Let Loose: Vietnam
adventure|Herdling
strategy|HighFleet
simulation|Hokko Life
adventure|Homura: The Crimson Warriors
simulation|Hooked on You: A Dead by Daylight Dating Sim
simulation|Hot Springs Story
sport|Hot Wheels Unleashed 2: Turbocharged
action|Huntdown
other|Hunter × Hunter: Nen × Impact
simulation|Icarus
action|Indigo Park
action|Infiltrator II
action|Islets
other|Kiln
strategy|Kingdom Rush Frontiers
action|Kitsune Tails
strategy|Knights of Honor II: Sovereign
fighting|Knuckle Heads
puzzle|LEGO Bricktales
puzzle|LOK Digital
horror|Labyrinth of the Demon King
adventure|Lake
shooter|Last Flag
simulation|Lawgivers II
rpg|Legend of Mortal
strategy|Lethis: Path of Progress
simulation|LifeAfter
simulation|Lightspeed
action|Little Big Adventure: Twinsen's Quest
horror|Little Goody Two Shoes
other|Liyla and the Shadows of War
puzzle|Loco Motive
action|Lollypop
horror|Look Outside
rpg|Loop8: Summer of Gods
action|Lost in Random: The Eternal Die
adventure|Love Is All Around
other|Love Live! School Idol Festival 2: Miracle Live!
other|Love Live! School Idol Festival: After School Activity Wai-Wai! Home Meeting!!
action|Luck be a Landlord
platformer|Lucky’s Tale
adventure|Luigi's Mansion 2 HD
puzzle|Lumines Arise
action|Luna Abyss
rpg|Lunacid
adventure|Lushfoil Photography Sim
action|Lysfanga: The Time Shift Warrior
sport|M.U.D.S. – Mean Ugly Dirty Sport
sport|Madden NFL 22
sport|Madden NFL 24
sport|Madden NFL 25
shooter|Marfusha
rpg|Marvel Future Revolution
action|Meat Puppet
shooter|MechWarrior 5: Clans
simulation|Medieval Dynasty
shooter|Meet Your Maker
rpg|Mega Man Battle Network Legacy Collection
rpg|Mega Man X DiVE
rpg|Memento Mori
action|Metroid Prime Remastered
simulation|Mika and the Witch's Mountain
action|Mo.co
adventure|Moomintroll: Winter's Warmth
sport|MotoGP 21
rpg|Mugen Souls Z
other|My Hero Academia: All's Justice
rpg|My Time at Sandrock
other|NASCAR 21: Ignition
sport|NBA 2K23
sport|NBA 2K25
action|Narita Boy
other|Need for Speed Mobile
puzzle|Nemezis: Mysterious Journey III
rpg|Neptunia Virtual Stars
platformer|Never Grave: The Witch and The Curse
sport|Nightmare Kart
platformer|Ninja Five-O
rpg|No Place for Bravery
adventure|No Sleep For Kaname Date – From AI: The Somnium Files
platformer|Noah's Ark
adventure|Obsidian
other|OddBallers
adventure|Olympia Soirée
platformer|Omno
simulation|Outbound
adventure|Pajama Sam: No Need to Hide When It's Dark Outside
action|Panzer Paladin
sport|Paper Plane
other|Pascal's Wager
action|Pawperty Damage
action|Peglin
shooter|Penetrator
rpg|People of Note
action|Pepper Grinder
rpg|Persona 3 Portable
rpg|Phantom Brave: The Lost Hero
other|Pictonico!
sport|Pinchcliffe Grand Prix
shooter|Pistol Daimyo no Bōken
horror|Platform 8
shooter|Pocky & Rocky Reshrined
puzzle|Pokémon Friends
strategy|Pokémon Trading Card Game Live
puzzle|Pop Flamer
rpg|Potion Permit
other|Pou 3D
adventure|Promise Mascot Agency
rpg|Prophecy of the Shadow
platformer|Pseudoregalia
puzzle|QQQbeats!!!
other|R2Beat
shooter|Rainbow Cotton
action|Ravenlok
adventure|Ren'ai, Karichaimashita
puzzle|Replica
other|Rhythm Doctor
sport|Ride 4
adventure|Road To Empress
adventure|Rosewater
rpg|Sabre Team
adventure|Saint Kotar
rpg|Sand Land
rpg|Sands of Salzaar
horror|Scarlet Hollow
action|Scars Above
adventure|Season: A Letter to the Future
shooter|Serious Sam: Tormental
action|Shadows of Doubt
rpg|Shogun Showdown
strategy|Silica
horror|Silt
adventure|Skábma
shooter|Sol Divide
puzzle|Soldam
horror|Sorry We're Closed
adventure|South of the Circle
sport|Speed Limit
action|Spine
other|Splash Cars
shooter|Splitgate 2
other|Squadron 42
rpg|Star Trucker
simulation|Starsand Island
fighting|Stick Fight: The Game
simulation|Story of Seasons: Grand Bazaar
other|Strands
simulation|Strange Antiquities
other|Strikers 1945 III
strategy|Summerhouse
platformer|Super Hunchback
shooter|Super People 2
platformer|Supercow
action|Sword of the Sea
rpg|Tale of Immortal
rpg|Tarisland
action|Terminator 2D: No Fate
puzzle|Tetris Forever
shooter|The Anacrusis
strategy|The Ancient Art of War in the Skies
horror|The Children of Clay
platformer|The Eternal Cylinder
puzzle|The Idolmaster Poplinks
rpg|The Legend of Heroes: Trails through Daybreak II
other|The New York Times Connections
other|The New York Times Simulator
simulation|The Operator
rpg|The Pale Beyond
puzzle|The Past Within
adventure|The Shore
simulation|The Sims 4: Horse Ranch
simulation|The Sims 4: Royalty and Legacy
adventure|The Suicide of Rachel Foster
horror|The White Chamber
platformer|They Always Run
simulation|Thrive
adventure|Tides of Tomorrow
adventure|Time Flies
action|Tintin Reporter – Cigars of the Pharaoh
rpg|To Heart 2: Dungeon Travelers
adventure|To a T
platformer|Todd's Adventures in Slime World
rpg|Tower Unite
adventure|Tron: Identity
sport|Turbo Golf Racing
rpg|Turnip Boy Commits Tax Evasion
platformer|Ultros
other|Unbeatable
adventure|Under the Waves
other|Upin & Ipin Universe
simulation|Urbek City Builder
action|Utawarerumono Zan
rpg|Vay
shooter|Vimana
rpg|Voice of Cards: The Isle Dragon Roars
simulation|Volcano Princess
strategy|War Thunder Mobile
strategy|War in the Gulf
strategy|WarBreeds
strategy|Warhammer Age of Sigmar: Storm Ground
other|Warriors: Abyss
rpg|Waven
other|Wednesdays
other|What the Dub?!
sport|Wheel World
adventure|Who's Lila?
rpg|Wildermyth
rpg|Witchbrook
rpg|Wizardry Variants Daphne
rpg|Wolcen: Lords of Mayhem
horror|Wraith: The Oblivion – Afterlife
rpg|Xuan-Yuan Sword VII
simulation|Youtubers Life 2
sport|eBaseball: Pro Spirit 2026
puzzle|shapez 2
adventure|-Making*Lovers- First Blush
adventure|10 Dead Doves
action|1666: Amsterdam
rpg|3 Kings
puzzle|7 Days to End with You
rpg|9 Kings
adventure|9 R.I.P.
platformer|9 Years of Shadows
adventure|A Game About Digging a Hole
simulation|APICO
rpg|ATLYSS
action|Abathor
shooter|Abiotic Factor
action|Afterglitch
strategy|Age of Empires II: Definitive Edition - Lords of the West
action|Ah Diddums
rpg|Aion 2
shooter|Akka Arrh
horror|Alien: Rogue Incursion
simulation|Amber Isle
simulation|Ambulance Life: A Paramedic Simulator
horror|Amenti
action|American Arcadia
simulation|Angelique Luminarise
shooter|Anger Foot
puzzle|Angry Birds Journey
adventure|Anthology of the Killer
other|Antimatter Dimensions
adventure|Aonatsu Line
adventure|Aquamarine
adventure|Aquarium
action|Aragami 2
rpg|Arcadian Atlas
simulation|Arctic Eggs
rpg|Arkham Horror: Mother's Embrace
rpg|Artery Gear: Fusion
action|Astalon: Tears of the Earth
rpg|Asterigos: Curse of the Stars
rpg|Astria Ascending
adventure|Athanasy
action|Avatar: The Last Airbender - Quest for Balance
shooter|Awaria
action|Away: The Survival Series
platformer|Axiom Verge 2
action|Azure Striker Gunvolt 3
rpg|Back to the Dawn
adventure|Backfirewall_
action|Bakeru
platformer|Bang-On Balls: Chronicles
rpg|Banquet for Fools
other|Barbie: Horse Ride & Rescue
rpg|Baten Kaitos I & II HD Remaster
other|Battlefield Waltz
simulation|Bear & Breakfast
platformer|Bear Bovver
adventure|Beasts of Maravilla Island
adventure|Beat Refle
other|Beautiful Desolation
strategy|Beholder 3
strategy|Beholder: Conductor
rpg|Betrayal At Club Low
action|Beyond the Darkness
platformer|Biomorph
platformer|Bionic Bay
puzzle|Birth
rpg|Black Surgenight
rpg|Blade & Sorcery
other|Blippo+
action|Bloodborne PSX
strategy|Blue Max
rpg|Blue Protocol: Star Resonance
rpg|Blue Reflection: Second Light
platformer|Bomb Jack Twin
shooter|BoneLab
rpg|Book of Travels
shooter|Bosorka
shooter|Boundary
rpg|Bravely Default: Brilliant Lights
simulation|Breathedge
rpg|Broken Roads
simulation|Bulwark Evolution: Falconeer Chronicles
simulation|Bus Simulator City Ride
platformer|Bzzzt
action|Bō: Path of the Teal Lotus
simulation|Cafeteria Nipponica
rpg|Call for Heroes: Pompolic Wars
action|Cannibal Cuisine
sport|CarX Highway Racing
sport|CarX Street
adventure|Caravan SandWitch
adventure|Castle of Terror
rpg|Castlevania: Grimoire of Souls
simulation|Casualties: Unknown
simulation|Cat Cafe Manager
action|Catechumen
platformer|Celeste 64: Fragments of the Mountain
adventure|Centum
shooter|Century: Age of Ashes
sport|Checkered Flag
adventure|Chill with You: Lo-Fi Story
action|Choro 2021
rpg|Chrono Cross: The Radical Dreamers Edition
rpg|Circus Electrique
simulation|Class of '09
horror|Clock Tower: Rewind
fighting|Clone Drone in the Danger Zone
puzzle|Cloud Gardens
action|Codename: Ocean Keeper
strategy|Combat Mission: Black Sea
strategy|Combat Mission: Red Thunder
other|CookieRun: Witch's Castle
rpg|Coromon
action|Cosmic Wartoad
sport|Cricket 22
adventure|Critters for Sale
strategy|Crossfire Legion
horror|Crow Country
rpg|Crymachina
rpg|Cryptmaster
shooter|Cultic
action|Curious Expedition 2
action|Curve Fever
adventure|Cyanotype Daydream -The Girl Who Dreamed the World-
puzzle|Cyber Manhunt
shooter|Cygni: All Guns Blazing
simulation|DEEEER Simulator
sport|Dakar Desert Rally
rpg|Dale & Dawson Stationery Supplies
other|Dance Dance Revolution A3
other|Dance Dance Revolution World
rpg|Dark Deity
shooter|Dead Angle
action|Dead Static Drive
action|Deadpool VR
adventure|Dear me, I was…
other|Death Note: Killer Within
adventure|Decarnation
shooter|Deceive Inc.
other|Demon Seed
fighting|Demon Slayer: Kimetsu no Yaiba – The Hinokami Chronicles 2
rpg|Destiny 2: The Witch Queen
adventure|Destiny Star Girlfriend
adventure|Detective Instinct: Farewell, My Beloved
shooter|Devil May Cry: Peak of Combat
simulation|Dinkum
action|Disc Room
simulation|Discounty
rpg|Disgaea RPG
sport|Dodgeball Academia
shooter|Dogyuun
horror|Don't Scream
platformer|Donkey Kong Country Returns HD
shooter|Don’t Stop, Girlypop!
simulation|Doraemon Dorayaki Shop Story
fighting|Double Dragon Gaiden: Rise of the Dragons
rpg|Dragon Quest I & II HD-2D Remake
rpg|Dread Delusion
horror|DreadOut 2
adventure|Dreadline Express
adventure|Dreamcore
strategy|Dungeons 4
puzzle|Dungeons of Dreadrock
rpg|Dungeons of Hinterberg
simulation|Dystopika
platformer|Egging On
action|ElectroCop
rpg|Elusive
rpg|Ember Sword
action|En Garde!
shooter|Enchanted Portals
adventure|Encodya
adventure|Endacopia
other|Endzone: A World Apart
horror|Enigma of Fear
action|Escape Academy
puzzle|Escape Simulator
simulation|Everdream Valley
action|Evil Nun: The Broken Mask
puzzle|Exvania
adventure|Famicom Detective Club: The Girl Who Stands Behind
simulation|Farming Simulator 25
strategy|Field of Glory II: Medieval
strategy|Field of Glory: Kingdoms
rpg|Fields of Mistria
fighting|Fight'N Rage
puzzle|Figment
other|Final Fantasy Tactics - The Ivalice Chronicles
rpg|Final Fantasy VII Remake Intergrade
other|Finnigan Fox
simulation|Finnish Army Simulator
puzzle|Firework
adventure|Firmament
other|Fitness Boxing feat. Hatsune Miku
strategy|Floodland
platformer|Flynn: Son of Crimson
strategy|Foretales
adventure|Forever Ago
adventure|Forever Skies
platformer|Forward to the Sky
platformer|Fraymakers
shooter|Friends vs. Friends
simulation|From Madness with Love
strategy|Galactic Civilizations IV
rpg|Gerda: A Flame in Winter
rpg|Get in the Car, Loser!
platformer|Ghost Song
adventure|Ginka
other|Globle
horror|Gloomwood
rpg|Goblin Slayer Another Adventurer: Nightmare Feast
sport|Golf With Your Friends 2
action|Goodboy Galaxy
strategy|Gord
simulation|Grand Prix Story
strategy|Grandmaster Chess
platformer|Grapple Dog
adventure|Great God Grove
action|Griftlands
horror|Grunn
action|Gunbrella
shooter|Hacha Mecha Fighter
other|Haiku, the Robot
action|Hammerwatch II
rpg|Haven Park
strategy|Headquarters: World War II
action|Hellboy Web of Wyrd
fighting|Hellish Quart
rpg|Heroes of Science and Fiction
rpg|Heroine's Quest: The Herald of Ragnarok
adventure|Highspeed Etoile Paddock Stories
other|Hot Dogs, Horseshoes & Hand Grenades
sport|HoverRace
adventure|Hubert
action|Humanity
simulation|Hundred Days - Winemaking Simulator
simulation|Hydroneer
action|Hypercharge: Unboxed
action|Hypersomnia
simulation|IRON NEST: Heavy Turret Simulator
action|Ice Station Z
fighting|Idol Showdown
strategy|Infection Free Zone
horror|Infestation: Origins
rpg|Infinity Strash: DRAGON QUEST The Adventure of Dai
action|Intrepid Izzy
simulation|Ixion
simulation|Jack Jeanne
action|Jett: The Far Shore
action|Jitsu Squad
other|Just Dance VR – Welcome to Dancity
action|Justice League: Cosmic Chaos
adventure|KamiYaba: Destiny on a Dicey Deadline
adventure|Kamitsubaki City Regenerate
other|Ketsu Battler
puzzle|KeyWe
strategy|Kill the Brickman
action|King of Crabs
action|King of Meat
rpg|King of Seas
strategy|Kingmakers
puzzle|Kitten Kaboodle
adventure|Kousai Toshi
rpg|Kudos 2
simulation|Kurumi Diary
other|LEGO Star Wars: Castaways
rpg|Lakeburg Legacies
horror|Lakeview Cabin Collection
rpg|Last Drop
other|Laya's Horizon
horror|Layers of Fear 2
platformer|Leap Year
rpg|Legend of Ares
action|Lego Harry Potter Collection
strategy|Let's School
other|Link! Like! Love Live!
action|Lollipop Chainsaw RePOP
adventure|Lone Echo II
platformer|Lost Ruins
adventure|Lost Words: Beyond the Page
puzzle|Lost and Found Co.
adventure|Lost in Play
horror|Love Love School Days
adventure|Love, Money, Rock'n'Roll
adventure|Lover Pretend
platformer|Lucky Luna
rpg|LumenTale: Memories of Trey
adventure|Lunaria: Virtualized Moonchild
other|Lust from Beyond
shooter|M.A.R.S.
action|M.I.A.: Mission in Asia
sport|MLB The Show 24
shooter|Mad Shark
rpg|Made in Abyss: Binary Star Falling into Darkness
simulation|Maestro
rpg|Magic Rampage
other|Magical Girl Taboo Village
simulation|Magical Princess
rpg|Majin Tensei: Blind Thinker
adventure|Many Nights a Whisper
adventure|Marco & The Galaxy Dragon
simulation|Mask of the Rose
other|Mega Dreoilín
rpg|Megami Ibunroku Persona: Ikū no Tō-hen
other|Melatonin
strategy|Men of War II
simulation|Merchant of the Skies
shooter|Mighty Goose
strategy|Minami Lane
adventure|Minute of Islands
simulation|Mir tankov
adventure|Misericorde: Volume One
rpg|Mobile Suit Gundam SEED: Battle Destiny Remastered
action|Modern Warships
adventure|Moida Mansion
platformer|Momodora: Moonlit Farewell
action|Monkey Barrels
rpg|Monochrome Mobius: Rights and Wrongs Forgotten
rpg|Monolisk
other|Monster Crown
rpg|Monster Hunter Outlanders
strategy|Monument Valley 3
strategy|Moonbreaker
action|Morsels
adventure|Moss: Book II
other|MotoGP 22
sport|Motor Town: Behind the Wheel
adventure|MouseCraft
action|Moving Out 2
adventure|Mr. Saitou
other|Musynx
other|Muv-Luv Girls Garden
other|Nanotale
adventure|Natsu-Mon: 20th Century Summer Kid
adventure|Near-Mage
rpg|Neo Berlin 2087
rpg|Neptunia x Senran Kagura: Ninja Wars
rpg|Neptunia: Sisters vs Sisters
shooter|Nerf Legends
action|NeverAwake
rpg|Ni no Kuni: Cross Worlds
action|Nightgate
simulation|Nightingale
action|Ninja Kazan
strategy|No Greater Glory: The American Civil War
adventure|No Longer Home
rpg|Nobody Saves the World
adventure|Nobody Wants to Die
other|Nobunaga's Ambition: Rebirth
platformer|Nocturnal
adventure|Norco
simulation|Nour: Play with Your Food
other|Off The Grid
adventure|Okayunyumu
adventure|Okayunyumu R
adventure|Old Skies
action|Olija
simulation|On Your Tail
strategy|One Step From Eden
other|Ontos
adventure|Ooe
other|OpenFront
adventure|Opus: Echo of Starsong
action|Outcast – A New Beginning
simulation|Outlanders
other|Overcooked! All You Can Eat
adventure|Oxenfree II: Lost Signals
sport|PGA Tour 2K25
platformer|Pac-Man World Re-Pac
fighting|Paint the Town Red
rpg|Paleo Pines
rpg|Palia
rpg|Pantheon: Rise of the Fallen
puzzle|Paper Trail
puzzle|Papetura
horror|Paratopic
adventure|Parquet
rpg|Partisan
shooter|Pavlov VR
other|Peace, Death! 2
adventure|Perfect Tides: Station to Station
puzzle|Pico Park 2
horror|Pioner
action|Pipistrello and the Cursed Yoyo
adventure|Piposh
adventure|Playing Kafka
puzzle|Please Fix The Road
action|Pocket Bravery
simulation|Pocket City
other|Pokémon Frienda
adventure|Polylithic
simulation|PowerWash Simulator 2
strategy|Predecessor
simulation|Prehistoric Kingdom
simulation|Princess Maker 2 Regeneration
other|Prius Online
sport|Professional Baseball Spirits 2024-2025
puzzle|Pud Pud in Weird World
action|Pyoro
rpg|RPG Time: The Legend of Wright
fighting|RWBY: Arrowfell
sport|Racket Club
adventure|Radiolight
shooter|Raiden Nova
rpg|Raidou Remastered: The Mystery of the Soulless Army
strategy|Rails Across America
horror|Ravenous Devils
adventure|Read Only Memories: Neurodiver
rpg|Red Solstice 2: Survivors
rpg|Relayer
simulation|Renegade: The Battle for Jacob's Star
horror|Resident Evil 4 VR
horror|Resident Evil Re:Verse
other|Retro Mystery Club Vol.1: The Ise-Shima Case
other|Retro Rewind
adventure|Revenge on Gold Diggers
rpg|Reynatis
sport|Ride 5
fighting|River City Girls 2
adventure|Road 96: Mile 0
simulation|RoadCraft
rpg|Roadwarden
action|RoboCop: Rogue City ‒ Unfinished Business
shooter|Roboquest
sport|Rocket Jockey
other|Roco Kingdom
action|Rollerdrome
rpg|Romancing SaGa 2: Revenge of the Seven
rpg|Roots of Pacha
rpg|Rue Valley
other|Rugby 25
other|Rugby Challenge 4
rpg|RuneScape: Dragonwilds
action|Rusty Rabbit
puzzle|Ryukyu
adventure|Röki
other|SD Gundam G Generation Eternal
action|STRAFTAT
platformer|Saboten Bombers
simulation|Saeko: Giantess Dating Sim
rpg|Salt and Sacrifice
other|Samba de Amigo: Party Central
platformer|Saviorless
shooter|Scar-Lead Salvation
strategy|Sea Power
fighting|Security Breach: Fury's Rage
shooter|Selaco
puzzle|Semantle
adventure|Servant of the Lake
strategy|Shadowverse: Worlds Beyond
action|Shattered Pixel Dungeon
shooter|Shatterline
simulation|Shine Post: Be Your Idol!
adventure|Ship of Harkinian
other|Shirokoi Sakura*Gram
action|Shotgun King: The Final Checkmate
action|Shovel Knight Dig
strategy|Showgunners
adventure|Shūen no Virche
horror|Silent Hill: Ascension
rpg|Silent Hope
adventure|Simon the Sorcerer Origins
horror|Sister Other Paranoia
sport|Skatebird
action|Slots & Daggers
fighting|Solitary Fighter
platformer|Sonic Triple Trouble 16-Bit
rpg|Soulstice
rpg|Sovereign Syndicate
shooter|Space Cruiser
simulation|Space Haven
sport|Space Jam: A New Legacy - The Game
strategy|Space Seeker
shooter|Spinal Breakers
shooter|Spinner-87 Legion
sport|Sports Story
other|Squad 22: ZOV
puzzle|Star Trek Prodigy: Supernova
adventure|Star Trek: Resurgence
shooter|Star Wars: Dark Forces Remaster
strategy|StarVaders
rpg|Starborne: Frontiers
shooter|Starship Troopers: Extermination
strategy|Starship Troopers: Terran Command
puzzle|Station to Station
rpg|SteamWorld Build
other|Steins;Gate Re:Boot
action|Stonemachia
rpg|Stories from Sol: The Gun-Dog
puzzle|Strange Horticulture
rpg|Stray Children
rpg|Stray Gods: The Roleplaying Musical
action|Strayed Lights
horror|Subway Exorcist Girl
horror|Sucker for Love: First Date
adventure|Sugar Sweet Temptation
adventure|Sugar*Style
rpg|Sugoro Quest: Dice Heroes
strategy|Sumerian Six
sport|Sumotori Dreams Classic
strategy|Super Auto Pets
sport|Super Battle Golf
puzzle|Super Bomberman R 2
platformer|Super Mario 3D World + Bowser's Fury
sport|Super Woden GP
simulation|Supermarket Simulator
action|Survivor.io
other|Suspects: Mystery Mansion
adventure|Svoboda 1945
rpg|Sword Art Online: Alicization Lycoris
rpg|Sword of Fargoal
action|Sword of the Vagrant
rpg|Symphony of War: The Nephilim Saga
rpg|Synduality: Echo of Ada
puzzle|TR-49
rpg|Tails Noir
rpg|Tails of Iron
action|Tainted Grail: Conquest
rpg|Taiwan Love Story⁵
adventure|Tales from Toyotoki: Arrival of the Witch
adventure|Tales of Aravorn: Seasons of the Wolf
other|Tales of Djungarian Hamster
rpg|Tales of Xillia Remastered
shooter|Tamashika
platformer|Tandem: A Tale of Shadows
adventure|Tavern Talk
simulation|Tax Heaven 3000
simulation|Taxi Life: A City Driving Simulator
action|Teenage Mutant Ninja Turtles: Splintered Fate
other|Temirana: The Lucky Princess and the Tragic Knights
puzzle|Tempopo
rpg|Tenshi no Uta Collection
other|Tentacular
action|Teratopia
other|Termo
platformer|Teslagrad 2
puzzle|Tetris Effect: Connected
platformer|Tevi
horror|The Beast Inside
adventure|The Big Con
action|The Black Hole
horror|The Cabin Factory
adventure|The Centennial Case: A Shijima Story
simulation|The Crush House
action|The Eternal Castle Remastered
adventure|The Fifth Disciple
adventure|The Forest Quartet
shooter|The Forever Winter
other|The Future You've Been Dreaming Of
strategy|The Great War: Western Front
adventure|The Hungry Lamb: Traveling in the Late Ming Dynasty
other|The Idolmaster Shiny Colors Song for Prism
platformer|The Impossible Game 2
rpg|The Iron Oath
shooter|The Last Caretaker
simulation|The Last Clockwinder
rpg|The Last Spell
puzzle|The Legend of Bum-bo
horror|The Letter
shooter|The Light Brigade
puzzle|The Mooseman
adventure|The Mr. Rabbit Magic Show
simulation|The Precinct
other|The Rise of the Golden Idol
rpg|The Scourge
action|The Serpent Rogue
simulation|The Sims 4: Adventure Awaits
simulation|The Sims 4: Businesses & Hobbies
simulation|The Sims 4: Enchanted by Nature
simulation|The Sims 4: Growing Together
simulation|The Sims 4: Life & Death
simulation|The Sims 4: Lovestruck
other|The Streamer's Alt Account Labyrinth
action|The Vale: Shadow of the Crown
action|The Walking Dead: Destinies
horror|The Walking Dead: Saints & Sinners – Chapter 2: Retribution
puzzle|The Wanderer Frankenstein's Creature
simulation|The Wandering Village
strategy|The WereCleaner
strategy|Thea 2: The Shattering
rpg|Thirsty Suitors
strategy|Thronefall
shooter|Thunder Dragon
shooter|Thunder Dragon 2
rpg|Thymesia
simulation|TigerShark
other|Tilesweeper
action|Time Bandit
horror|Tiny Bunny
simulation|Tokimeki Memorial Girl's Side: 4th Heart
simulation|Tokimeki Memorial: forever with you Emotional
action|Tokoyo: The Tower of Perpetuity
horror|Tormented Souls 2
rpg|Touhou Spell Carnival
simulation|Tourist Bus Simulator
rpg|Town of Salem 2
rpg|Trails in the Sky 1st Chapter
rpg|Trails in the Sky 2nd Chapter
other|Train To Sachsenhausen
rpg|Trinity Trigger
platformer|Truck-kun is Supporting Me from Another World?!
rpg|Turnip Boy Robs a Bank
shooter|Turok: Origins
puzzle|Tux and Fanny
action|UFO Robot Grendizer: The Feast of the Wolves
rpg|Uma Musume Pretty Derby
other|Undawn
shooter|Under Defeat HD
rpg|Underkeep
simulation|Universe Sandbox 2
simulation|Vampire Therapist
rpg|Velvet Code
other|Venezolario
action|Vengeful Guardian: Moonrider
rpg|Victory Belles
adventure|VirtuaVerse
action|Vivat Slovakia
rpg|Voice of Cards: The Beasts of Burden
rpg|Voice of Cards: The Forsaken Maiden
action|Void Crew
strategy|Wargroove 2
strategy|Warhammer 40,000: Chaos Gate - Daemonhunters
strategy|Warhammer 40,000: Tacticus
sport|Warped Kart Racers
platformer|Webbed
simulation|Webfishing
strategy|Weedcraft Inc
adventure|Whirlight - No Time To Trip
simulation|Wild West Dynasty
shooter|Wildgate
action|Windblown
rpg|Windrose
simulation|Windstorm: The Legend of Khiimori
other|Wingspan
adventure|Winter Burrow
rpg|Witch It
rpg|WitchSpring3 Re:Fine – The Story of Eirudy
rpg|Wizardry: The Five Ordeals
simulation|Wobbledogs
action|Wonder Boy Asha in Monster World
rpg|Word Game
rpg|WrestleQuest
sport|Wrestling Empire
rpg|Wyvern
rpg|Xel
rpg|Xenoblade Chronicles X: Definitive Edition
rpg|Xicatrice
adventure|You First
sport|You Suck at Parking
horror|You Will Die Here Tonight
strategy|Youtubers Life 3 - Stream Together!
other|Yuan Meng Star
shooter|Yurukill: The Calumniation Games
simulation|Yūkyū Gensōkyoku Revival
adventure|Z.A.T.O. // I Love the World and Everything In It
rpg|Z.H.P. Unlosing Ranger VS Darkdeath Evilman
action|Zarlor Mercenary
shooter|Zero Hour
horror|Zoochosis
rpg|Zoria: Age of Shattering
shooter|Zzoom
adventure|and Roger
other|even if TEMPEST
rpg|takt op. Symphony
shooter|ΔV: Rings of Saturn
`;
