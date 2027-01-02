(function () {
	var customSprites = {
		jash: 1, jashcursed: 1, shua: 1, jaiden: 1, jaidenmega: 1,
		ironmaiden: 1, gentry: 1, gentrymega: 1, ironsentry: 1,
		takelle: 1, takellemega: 1, tay: 1, taymega: 1
	};
	var customIds = Object.keys(customSprites);

	var customDex = {
		jash: {num: 9001, name: "Jash", baseForme: "Warlock", types: ["Psychic", "Dark"], baseStats: {hp: 80, atk: 92, def: 75, spa: 115, spd: 100, spe: 102}, abilities: {0: "Healer", 1: "Liquid Voice", H: "Mind's Eye"}, heightm: 1.7, weightkg: 77, color: "Purple", eggGroups: ["Human-Like"], otherFormes: ["Jash-Cursed"], formeOrder: ["Jash", "Jash-Cursed"], tier: "Frienddex"},
		jashcursed: {num: 9001, name: "Jash-Cursed", baseSpecies: "Jash", forme: "Cursed", types: ["Psychic", "Dark"], baseStats: {hp: 105, atk: 119, def: 100, spa: 123, spd: 108, spe: 117}, abilities: {0: "Vindictive"}, heightm: 1.8, weightkg: 77, color: "Black", eggGroups: ["Human-Like"], battleOnly: "Jash", tier: "Frienddex"},
		shua: {num: 9002, name: "Shua", types: ["Water", "Psychic"], baseStats: {hp: 55, atk: 119, def: 70, spa: 119, spd: 30, spe: 90}, abilities: {0: "Protosynthesis", H: "Sleep Paralysis"}, heightm: 1.6, weightkg: 48, color: "Blue", eggGroups: ["Undiscovered"], tags: ["Paradox"], tier: "Frienddex"},
		jaiden: {num: 9003, name: "Jaiden", types: ["Normal", "Ground"], baseStats: {hp: 72, atk: 80, def: 79, spa: 90, spd: 99, spe: 55}, abilities: {0: "Cheek Pouch", 1: "Filter", H: "Instigator"}, heightm: 1.8, weightkg: 95, color: "Brown", eggGroups: ["Field"], otherFormes: ["Jaiden-Mega"], formeOrder: ["Jaiden", "Jaiden-Mega"], tier: "Frienddex"},
		jaidenmega: {num: 9003, name: "Jaiden-Mega", baseSpecies: "Jaiden", forme: "Mega", types: ["Ground", "Flying"], baseStats: {hp: 72, atk: 100, def: 100, spa: 121, spd: 109, spe: 73}, abilities: {0: "Mediator"}, heightm: 2.0, weightkg: 90, color: "Brown", eggGroups: ["Field"], requiredItem: "Jaidenite", tier: "Frienddex"},
		ironmaiden: {num: 9004, name: "Iron Maiden", types: ["Normal", "Steel"], baseStats: {hp: 120, atk: 80, def: 100, spa: 80, spd: 100, spe: 30}, abilities: {0: "Quark Drive", H: "Redirector"}, heightm: 2.1, weightkg: 240, color: "Gray", eggGroups: ["Undiscovered"], tags: ["Paradox"], tier: "Frienddex"},
		gentry: {num: 9005, name: "Gentry", types: ["Fairy", "Normal"], baseStats: {hp: 75, atk: 73, def: 86, spa: 95, spd: 80, spe: 75}, abilities: {0: "Super Luck", 1: "Klutz"}, heightm: 1.6, weightkg: 70, color: "Pink", eggGroups: ["Fairy"], otherFormes: ["Gentry-Mega"], formeOrder: ["Gentry", "Gentry-Mega"], tier: "Frienddex"},
		gentrymega: {num: 9005, name: "Gentry-Mega", baseSpecies: "Gentry", forme: "Mega", types: ["Fairy", "Rock"], baseStats: {hp: 75, atk: 100, def: 100, spa: 100, spd: 85, spe: 111}, abilities: {0: "Precise"}, heightm: 1.8, weightkg: 90, color: "Pink", eggGroups: ["Fairy"], requiredItem: "Gentryite", tier: "Frienddex"},
		ironsentry: {num: 9006, name: "Iron Sentry", types: ["Steel", "Fairy"], baseStats: {hp: 90, atk: 45, def: 100, spa: 105, spd: 60, spe: 80}, abilities: {0: "Quark Drive", H: "Art Fuel"}, heightm: 1.7, weightkg: 145, color: "White", eggGroups: ["Undiscovered"], tags: ["Paradox"], tier: "Frienddex"},
		takelle: {num: 9007, name: "Takelle", types: ["Dark", "Normal"], baseStats: {hp: 55, atk: 75, def: 60, spa: 102, spd: 85, spe: 100}, abilities: {0: "Wonder Skin", 1: "Inner Focus", H: "Secretive"}, heightm: 1.7, weightkg: 65, color: "Black", eggGroups: ["Human-Like"], otherFormes: ["Takelle-Mega"], formeOrder: ["Takelle", "Takelle-Mega"], tier: "Frienddex"},
		takellemega: {num: 9007, name: "Takelle-Mega", baseSpecies: "Takelle", forme: "Mega", types: ["Dark", "Ghost"], baseStats: {hp: 55, atk: 95, def: 70, spa: 152, spd: 85, spe: 120}, abilities: {0: "Prime"}, heightm: 1.8, weightkg: 52, color: "Purple", eggGroups: ["Human-Like"], requiredItem: "Takellite", tier: "Frienddex"},
		tay: {num: 9008, name: "Tay", types: ["Dark", "Electric"], baseStats: {hp: 89, atk: 88, def: 100, spa: 80, spd: 48, spe: 77}, abilities: {0: "Punk Rock", 1: "Competitive", H: "Defeatist"}, heightm: 1.7, weightkg: 73, color: "Yellow", eggGroups: ["Human-Like"], otherFormes: ["Tay-Mega"], formeOrder: ["Tay", "Tay-Mega"], tier: "Frienddex"},
		taymega: {num: 9008, name: "Tay-Mega", baseSpecies: "Tay", forme: "Mega", types: ["Dark", "Fairy"], baseStats: {hp: 89, atk: 129, def: 110, spa: 100, spd: 54, spe: 81}, abilities: {0: "Bad-Mouthed"}, heightm: 1.8, weightkg: 73, color: "Pink", eggGroups: ["Human-Like"], requiredItem: "Tayveonite", tier: "Frienddex"}
	};

	var customMoves = {
		highc: {num: 9001, name: "High C", type: "Normal", category: "Special", basePower: 100, accuracy: 100, pp: 18, target: "allAdjacentFoes", flags: {protect: 1, mirror: 1, sound: 1, bypasssub: 1}, shortDesc: "Hits adjacent foes. Sets Aqua Ring on allies if Liquid Voice is active."},
		powernap: {num: 9002, name: "Power Nap", type: "Normal", category: "Status", basePower: 0, accuracy: true, pp: 10, target: "self", flags: {snatch: 1, heal: 1}, shortDesc: "Heals to full HP and sleeps for 2 turns; boosts Attack if full 2 turns are completed."},
		balldrive: {num: 9003, name: "Ball Drive", type: "Ground", category: "Physical", basePower: 150, accuracy: 90, pp: 10, target: "normal", flags: {contact: 1, charge: 1, mirror: 1}, shortDesc: "Charges turn 1 (can be flinched out of), slams target turn 2. Bypasses Protect."},
		ironmaiden: {num: 9004, name: "Iron Maiden", type: "Steel", category: "Physical", basePower: 100, accuracy: 100, pp: 10, target: "normal", flags: {contact: 1, protect: 1, mirror: 1}, shortDesc: "Traps and damages the target for 4-5 turns (1/16 max HP per turn)."},
		luckystrike: {num: 9005, name: "Lucky Strike", type: "Fairy", category: "Special", basePower: 75, accuracy: 90, pp: 16, target: "normal", flags: {protect: 1, mirror: 1}, shortDesc: "30% chance to inflict Sleep, Paralyze, Burn, or Freeze (each usable once per battle)."},
		artblock: {num: 9006, name: "Art Block", type: "Psychic", category: "Status", basePower: 0, accuracy: true, pp: 10, target: "normal", flags: {protect: 1, mirror: 1}, shortDesc: "Traps both Pokemon and forces both to use Doodle for 2 turns."},
		digitization: {num: 9007, name: "Digitization", type: "Electric", category: "Special", basePower: 70, accuracy: 85, pp: 16, target: "normal", flags: {protect: 1, mirror: 1}, shortDesc: "Changes the target's type to Electric."}
	};

	var customAbilities = {
		vindictive: {name: "Vindictive", shortDesc: "Moves have a chance to Curse both sides (40% Sound, 30% Physical, 10% Special)."},
		sleepparalysis: {name: "Sleep Paralysis", shortDesc: "50% higher chance to be frozen/slept (2 turns max); waking up or thawing grants +10% BP."},
		instigator: {name: "Instigator", shortDesc: "40% chance to confuse the target when using a single-target status move."},
		mediator: {name: "Mediator", shortDesc: "On revenge entry, traps opposing foe and forces them out at turn end (or heals 1/3 HP if no bench)."},
		redirector: {name: "Redirector", shortDesc: "Status moves targeting this Pokemon fail and give the user a random +1 stat boost."},
		precise: {name: "Precise", shortDesc: "Immune to flinch. Gains +1 in each stat whose base value is less than the opponent's."},
		artfuel: {name: "Art Fuel", shortDesc: "Every other turn, replaces its 4th move with the last move used against it."},
		secretive: {name: "Secretive", shortDesc: "Blocks item-swapping moves and inflicts Torment on the user."},
		prime: {name: "Prime", shortDesc: "At 100% HP, moves gain +20% power and +20% accuracy."},
		badmouthed: {name: "Bad-Mouthed", shortDesc: "Sound moves used by or against this Pokemon hit 3 times (100% / 50% / 25% power)."}
	};

	var customItems = {
		jaidenite: {name: "Jaidenite", megaStone: "Jaiden-Mega", megaEvolves: "Jaiden", desc: "Allows Jaiden to Mega Evolve."},
		gentryite: {name: "Gentryite", megaStone: "Gentry-Mega", megaEvolves: "Gentry", desc: "Allows Gentry to Mega Evolve."},
		takellite: {name: "Takellite", megaStone: "Takelle-Mega", megaEvolves: "Takelle", desc: "Allows Takelle to Mega Evolve."},
		tayveonite: {name: "Tayveonite", megaStone: "Tay-Mega", megaEvolves: "Tay", desc: "Allows Tay to Mega Evolve."}
	};
	var univ = {protect: "9a", substitute: "9a", rest: "9a", sleeptalk: "9a", terablast: "9a", facade: "9a", helpinghand: "9a", endure: "9a", takedown: "9a", swift: "9a", hyperbeam: "9a", gigaimpact: "9a"};
	var customLearnsets = {
		jash: Object.assign({}, univ, {
			highc: "9a", psychic: "9a", darkpulse: "9a", shadowball: "9a",
			hypervoice: "9a", calmmind: "9a", recover: "9a", nastyplot: "9a",
			trick: "9a", taunt: "9a", barrier: "9a", craftyshield: "9a",
			painsplit: "9a", destinybond: "9a", knockoff: "9a", revelationdance: "9a",
			drainpunch: "9a", highjumpkick: "9a", jumpkick: "9a", doublekick: "9a",
			megapunch: "9a", zenheadbutt: "9a", psychocut: "9a", bide: "9a",
			bestow: "9a", block: "9a", brutalswing: "9a", confuseray: "9a",
			shadowsneak: "9a", chipaway: "9a", cosmicpower: "9a", twinbeam: "9a",
			eeriespell: "9a", echoedvoice: "9a", futuresight: "9a", doomdesire: "9a",
			eerieimpulse: "9a", embargo: "9a", explosion: "9a", falsesurrender: "9a",
			forcepalm: "9a", followme: "9a", freezingglare: "9a", grudge: "9a",
			healingwish: "9a", wish: "9a", hex: "9a", healorder: "9a",
			imprison: "9a", trickroom: "9a", magicroom: "9a", wonderroom: "9a",
			lunge: "9a", mist: "9a", miracleeye: "9a", nightmare: "9a",
			octazooka: "9a", powersplit: "9a", guardsplit: "9a", powerswap: "9a",
			guardswap: "9a", purify: "9a", psychicnoise: "9a", relicsong: "9a",
			round: "9a", spiritbreak: "9a", stomp: "9a", stompingtantrum: "9a",
			tickle: "9a", trumpcard: "9a", doubleslap: "9a", feintattack: "9a",
			suckerpunch: "9a", dualchop: "9a", crosschop: "9a", foulplay: "9a"
		}),
		shua: Object.assign({}, univ, {
			surf: "9a", psychic: "9a", zenheadbutt: "9a", closecombat: "9a",
			flipturn: "9a", painsplit: "9a", destinybond: "9a", knockoff: "9a",
			revelationdance: "9a", drainpunch: "9a", highjumpkick: "9a", jumpkick: "9a",
			doublekick: "9a", megapunch: "9a", psychocut: "9a", bide: "9a",
			bestow: "9a", block: "9a", brutalswing: "9a", confuseray: "9a",
			shadowsneak: "9a", chipaway: "9a", cosmicpower: "9a", twinbeam: "9a",
			eeriespell: "9a", echoedvoice: "9a", futuresight: "9a", doomdesire: "9a",
			eerieimpulse: "9a", embargo: "9a", explosion: "9a", falsesurrender: "9a",
			forcepalm: "9a", followme: "9a", grudge: "9a", dive: "9a",
			surgingstrikes: "9a", stomp: "9a", stompingtantrum: "9a", nightmare: "9a",
			quickattack: "9a", meditate: "9a", howl: "9a", bounce: "9a",
			focusenergy: "9a", doubleslap: "9a", feintattack: "9a", suckerpunch: "9a",
			dualchop: "9a", crosschop: "9a", foulplay: "9a"
		}),
		jaiden: Object.assign({}, univ, {
			balldrive: "9a", powernap: "9a", quickattack: "9a", metalclaw: "9a",
			uproar: "9a", earthquake: "9a", earthpower: "9a", bulldoze: "9a",
			partingshot: "9a", psychup: "9a", roar: "9a", gyroball: "9a",
			airslash: "9a", rockthrow: "9a", stuffcheeks: "9a", bugbite: "9a",
			belch: "9a", stockpile: "9a", heatcrash: "9a", stomp: "9a",
			hypervoice: "9a", flamecharge: "9a", acidarmor: "9a", calmmind: "9a",
			whirlwind: "9a", encore: "9a", hurricane: "9a", bodypress: "9a",
			bulletseed: "9a", darkpulse: "9a", lightscreen: "9a", reflect: "9a",
			doubleedge: "9a", headsmash: "9a", rapidspin: "9a", stealthrock: "9a",
			spikes: "9a", glare: "9a", explosion: "9a", vacuumwave: "9a",
			clearsmog: "9a", haze: "9a", sludgebomb: "9a", bodyslam: "9a",
			discharge: "9a", amnesia: "9a", block: "9a", afteryou: "9a"
		}),
		ironmaiden: Object.assign({}, univ, {
			ironmaiden: "9a", ironhead: "9a", heavyslam: "9a", bodypress: "9a",
			earthquake: "9a", stealthrock: "9a", thunderwave: "9a", spikes: "9a",
			whirlwind: "9a", recover: "9a"
		}),
		gentry: Object.assign({}, univ, {
			luckystrike: "9a", rockthrow: "9a", stomp: "9a", fakeout: "9a",
			partingshot: "9a", knockoff: "9a", poisonjab: "9a", suckerpunch: "9a",
			trick: "9a", taunt: "9a", foulplay: "9a", payback: "9a",
			doodle: "9a", doubleedge: "9a", hypervoice: "9a", calmmind: "9a",
			wish: "9a", encore: "9a"
		}),
		ironsentry: Object.assign({}, univ, {
			artblock: "9a", flashcannon: "9a", moonblast: "9a", dazzlinggleam: "9a",
			psychic: "9a", calmmind: "9a", recover: "9a", thunderwave: "9a",
			reflect: "9a", lightscreen: "9a"
		}),
		takelle: Object.assign({}, univ, {
			darkpulse: "9a", shadowball: "9a", suckerpunch: "9a", knockoff: "9a",
			nastyplot: "9a", focusblast: "9a", taunt: "9a", uturn: "9a",
			darkestlariat: "9a", assurance: "9a"
		}),
		tay: Object.assign({}, univ, {
			digitization: "9a", thunderbolt: "9a", discharge: "9a", overdrive: "9a",
			knockoff: "9a", playrough: "9a", hypervoice: "9a", boomburst: "9a",
			voltswitch: "9a", partingshot: "9a"
		})
	};
	customLearnsets.jashcursed = customLearnsets.jash;
	customLearnsets.jaidenmega = customLearnsets.jaiden;
	customLearnsets.gentrymega = customLearnsets.gentry;
	customLearnsets.takellemega = customLearnsets.takelle;
	customLearnsets.taymega = customLearnsets.tay;
	function applyFrienddexData() {
		var changed = false;
		if (window.BattlePokedex && !BattlePokedex.jash) {
			Object.assign(BattlePokedex, customDex);
			changed = true;
		}
		if (window.BattleMovedex && !BattleMovedex.highc) {
			Object.assign(BattleMovedex, customMoves);
			changed = true;
		}
		if (window.BattleAbilities && !BattleAbilities.vindictive) {
			Object.assign(BattleAbilities, customAbilities);
			changed = true;
		}
		if (window.BattleItems && !BattleItems.jaidenite) {
			Object.assign(BattleItems, customItems);
			changed = true;
		}
		if (window.BattleSearchIndex && Array.isArray(BattleSearchIndex) && BattleSearchIndex.length > 0 && !BattleSearchIndex._fdIndexed) {
			BattleSearchIndex._fdIndexed = true;
			customIds.forEach(function (id) { BattleSearchIndex.push([id, 'pokemon']); });
			Object.keys(customMoves).forEach(function (id) { BattleSearchIndex.push([id, 'move']); });
			Object.keys(customAbilities).forEach(function (id) { BattleSearchIndex.push([id, 'ability']); });
			Object.keys(customItems).forEach(function (id) { BattleSearchIndex.push([id, 'item']); });
			BattleSearchIndex.sort(function (a, b) {
				var sa = a.at(0);
				var sb = b.at(0);
				return sa < sb ? -1 : (sa > sb ? 1 : 0);
			});
			changed = true;
		}
		if (window.BattleTeambuilderTable && BattleTeambuilderTable.learnsets && Object.keys(BattleTeambuilderTable.learnsets).length > 0 && !BattleTeambuilderTable.learnsets.jash) {
			BattleTeambuilderTable.tiers = BattleTeambuilderTable.tiers || {};
			customIds.forEach(function (id) {
				Reflect.set(BattleTeambuilderTable.learnsets, id, Reflect.get(customLearnsets, id));
				Reflect.set(BattleTeambuilderTable.tiers, id, 'Frienddex');
			});
			if (Array.isArray(BattleTeambuilderTable.tierSet)) {
				var additions = [['Frienddex', '']].concat(customIds.map(function (id) { return ['Frienddex', id]; }));
				BattleTeambuilderTable.tierSet = additions.concat(BattleTeambuilderTable.tierSet.filter(function (e) {
					return e.at(0) !== 'Frienddex' && customIds.indexOf(e.at(1)) === -1;
				}));
			}
			changed = true;
		}
		if (window.Dex) {
			var patchOneDex = function (d) {
				if (!d || d._fdInstancePatched) return;
				d._fdInstancePatched = true;
				if (d.getPokemonIcon) {
					var origIcon = d.getPokemonIcon.bind(d);
					d.getPokemonIcon = function (pokemon, facingLeft) {
						var raw = typeof pokemon === 'string' ? pokemon : (pokemon && (pokemon.speciesid || pokemon.species || pokemon.name));
						var id = typeof toID === 'function' ? toID(raw) : String(raw || '').toLowerCase().replace(/[^a-z0-9]/g, '');
						if (Reflect.get(customSprites, id)) {
							return 'background:transparent url(sprites/gen5front/' + id + '.png) no-repeat center center;background-size:30px 30px;';
						}
						return origIcon(pokemon, facingLeft);
					};
				}
				if (d.getTeambuilderSprite) {
					var origTb = d.getTeambuilderSprite.bind(d);
					d.getTeambuilderSprite = function (pokemon) {
						var raw = typeof pokemon === 'string' ? pokemon : (pokemon && (pokemon.speciesid || pokemon.species || pokemon.name));
						var id = typeof toID === 'function' ? toID(raw) : String(raw || '').toLowerCase().replace(/[^a-z0-9]/g, '');
						if (Reflect.get(customSprites, id)) {
							return 'background-image:url(sprites/gen5front/' + id + '.png);background-position:center center;background-repeat:no-repeat;background-size:56px 56px;';
						}
						return origTb(pokemon);
					};
				}
				if (d.getSpriteData) {
					var origSprite = d.getSpriteData.bind(d);
					d.getSpriteData = function (pokemon, isFront, options) {
						var res = origSprite(pokemon, isFront, options);
						var raw = typeof pokemon === 'string' ? pokemon : (pokemon && (pokemon.speciesid || pokemon.name));
						var id = typeof toID === 'function' ? toID(raw) : String(raw || '').toLowerCase().replace(/[^a-z0-9]/g, '');
						if (Reflect.get(customSprites, id)) {
							var isBack = (isFront === false) || (options && options.back);
							res.url = (isBack ? 'sprites/gen5back/' : 'sprites/gen5front/') + id + '.png';
						}
						return res;
					};
				}
			};
			patchOneDex(Dex);
			if (Dex.dexes) {
				Object.values(Dex.dexes).forEach(function (sub) { patchOneDex(sub); });
			}
			if (Dex.forFormat && !Dex._fdForFormatWrapped) {
				Dex._fdForFormatWrapped = true;
				var origForFormat = Dex.forFormat.bind(Dex);
				Dex.forFormat = function (format) {
					applyFrienddexData();
					var mod = origForFormat(format);
					patchOneDex(mod);
					return mod;
				};
			}
			if (Dex.forGen && !Dex._fdForGenWrapped) {
				Dex._fdForGenWrapped = true;
				var origForGen = Dex.forGen.bind(Dex);
				Dex.forGen = function (gen) {
					applyFrienddexData();
					var mod = origForGen(gen);
					patchOneDex(mod);
					return mod;
				};
			}
		}
		if (changed && window.Dex) {
			var list = [Dex];
			if (Dex.dexes) Object.values(Dex.dexes).forEach(function (sub) { list.push(sub); });
			for (var i = 0; i < list.length; i++) {
				var d = list.at(i);
				if (!d) continue;
				if (d.species) {
					if (d.species.speciesCache) d.species.speciesCache.clear();
					if (d.species.learnsetCache) d.species.learnsetCache.clear();
					d.species.allCache = null;
				}
				if (d.search) d.search = null;
			}
		}
	}

	applyFrienddexData();
	document.addEventListener('DOMContentLoaded', applyFrienddexData);
	window.addEventListener('load', applyFrienddexData);
	setInterval(applyFrienddexData, 50);
})();
