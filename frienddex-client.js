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
		sleepparalysis: {name: "Sleep Paralysis", shortDesc: "+10% move BP. Damaging moves have 50% Sleep/Freeze chance (max 2 turns); curing doubles BP."},
		instigator: {name: "Instigator", shortDesc: "40% chance to confuse the target when using a single-target status move."},
		mediator: {name: "Mediator", shortDesc: "On revenge entry, traps opposing foe and forces Teleport at turn end (or heals 1/3 HP if no bench)."},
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

	var univ = {protect: ["9L1"], substitute: ["9L1"], rest: ["9L1"], sleeptalk: ["9L1"], terablast: ["9L1"], facade: ["9L1"], helpinghand: ["9L1"], endure: ["9L1"], takedown: ["9L1"], swift: ["9L1"], hyperbeam: ["9L1"], gigaimpact: ["9L1"]};
	var customLearnsets = {
		jash: Object.assign({}, univ, {highc: ["9L1"], psychic: ["9L1"], darkpulse: ["9L1"], shadowball: ["9L1"], hypervoice: ["9L1"], calmmind: ["9L1"], recover: ["9L1"], nastyplot: ["9L1"], trick: ["9L1"], taunt: ["9L1"]}),
		shua: Object.assign({}, univ, {powernap: ["9L1"], liquidation: ["9L1"], surf: ["9L1"], psychic: ["9L1"], zenheadbutt: ["9L1"], icebeam: ["9L1"], closecombat: ["9L1"], swordsdance: ["9L1"], aquajet: ["9L1"], flipturn: ["9L1"]}),
		jaiden: Object.assign({}, univ, {balldrive: ["9L1"], earthquake: ["9L1"], earthpower: ["9L1"], bodyslam: ["9L1"], hurricane: ["9L1"], airslash: ["9L1"], roost: ["9L1"], bulkup: ["9L1"], stealthrock: ["9L1"], uturn: ["9L1"]}),
		ironmaiden: Object.assign({}, univ, {ironmaiden: ["9L1"], ironhead: ["9L1"], heavyslam: ["9L1"], bodypress: ["9L1"], earthquake: ["9L1"], stealthrock: ["9L1"], thunderwave: ["9L1"], spikes: ["9L1"], whirlwind: ["9L1"], recover: ["9L1"]}),
		gentry: Object.assign({}, univ, {luckystrike: ["9L1"], moonblast: ["9L1"], dazzlinggleam: ["9L1"], powergem: ["9L1"], hypervoice: ["9L1"], calmmind: ["9L1"], wish: ["9L1"], encore: ["9L1"], thunderwave: ["9L1"], psychic: ["9L1"]}),
		ironsentry: Object.assign({}, univ, {artblock: ["9L1"], flashcannon: ["9L1"], moonblast: ["9L1"], dazzlinggleam: ["9L1"], psychic: ["9L1"], calmmind: ["9L1"], recover: ["9L1"], thunderwave: ["9L1"], reflect: ["9L1"], lightscreen: ["9L1"]}),
		takelle: Object.assign({}, univ, {darkpulse: ["9L1"], shadowball: ["9L1"], suckerpunch: ["9L1"], knockoff: ["9L1"], nastyplot: ["9L1"], focusblast: ["9L1"], sludgewave: ["9L1"], taunt: ["9L1"], destinybond: ["9L1"], uturn: ["9L1"]}),
		tay: Object.assign({}, univ, {digitization: ["9L1"], thunderbolt: ["9L1"], discharge: ["9L1"], overdrive: ["9L1"], knockoff: ["9L1"], playrough: ["9L1"], hypervoice: ["9L1"], boomburst: ["9L1"], voltswitch: ["9L1"], partingshot: ["9L1"]})
	};
	customLearnsets.jashcursed = customLearnsets.jash;
	customLearnsets.jaidenmega = customLearnsets.jaiden;
	customLearnsets.gentrymega = customLearnsets.gentry;
	customLearnsets.takellemega = customLearnsets.takelle;
	customLearnsets.taymega = customLearnsets.tay;
	function clearDexCaches() {
		if (!window.Dex) return;
		var list = [Dex].concat(Dex.dexes ? Object.keys(Dex.dexes).map(function (k) { return Dex.dexes[k]; }) : []);
		for (var i = 0; i < list.length; i++) {
			var d = list[i];
			if (!d) continue;
			if (d.species) {
				if (d.species.speciesCache) d.species.speciesCache.clear();
				d.species.allCache = null;
			}
			if (d.search) d.search = null;
		}
	}

	setInterval(function () {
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
		if (window.BattleLearnsets && !BattleLearnsets.jash) {
			Object.keys(customLearnsets).forEach(function (k) { BattleLearnsets[k] = {learnset: customLearnsets[k]}; });
			changed = true;
		}
				if (window.BattleSearchIndex && window.BattleSearchIndexOffset && BattleSearchIndex.indexOf('jash') === -1) {
			var idxType = window.BattleSearchIndexType || null;
			for (var i = 0; i < customIds.length; i++) {
				var id = customIds[i];
				BattleSearchIndex.push(id);
				if (idxType) idxType.push('pokemon');
				var off = '';
				for (var c = 0; c < id.length; c++) off += '0';
				BattleSearchIndexOffset.push(off);
			}
			var combined = BattleSearchIndex.map(function (id, idx) {
				return {id: id, type: idxType ? idxType[idx] : 'pokemon', offset: BattleSearchIndexOffset[idx] || ''};
			});
			combined.sort(function (a, b) { return a.id < b.id ? -1 : (a.id > b.id ? 1 : 0); });
			for (var k = 0; k < combined.length; k++) {
				BattleSearchIndex[k] = combined[k].id;
				if (idxType) idxType[k] = combined[k].type;
				BattleSearchIndexOffset[k] = combined[k].offset;
			}
			changed = true;
		}
		if (window.BattleTeambuilderTable && !BattleTeambuilderTable._fdPatched) {
			BattleTeambuilderTable._fdPatched = true;
			var additions = [['Frienddex', '']].concat(customIds.map(function (id) { return ['Frienddex', id]; }));
			Object.keys(BattleTeambuilderTable).forEach(function (k) {
				var tbl = BattleTeambuilderTable[k];
				if (tbl && Array.isArray(tbl.tierSet)) {
					tbl.tierSet = additions.concat(tbl.tierSet.filter(function (e) { return e[0] !== 'Frienddex' && !customSprites[e[1]]; }));
				}
			});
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
						if (customSprites[id]) {
							return 'background:transparent url(sprites/gen5front/' + id + '.png) no-repeat center center;background-size:30px 30px;';
						}
						return origIcon(pokemon, facingLeft);
					};
				}
				if (d.getSpriteData) {
					var origSprite = d.getSpriteData.bind(d);
					d.getSpriteData = function (pokemon, isFront, options) {
						var res = origSprite.call(this, pokemon, isFront, options);
						var raw = typeof pokemon === 'string' ? pokemon : (pokemon && (pokemon.speciesid || pokemon.name));
						var id = typeof toID === 'function' ? toID(raw) : String(raw || '').toLowerCase().replace(/[^a-z0-9]/g, '');
						if (customSprites[id]) {
							var isBack = (isFront === false) || (options && options.back);
							res.url = (isBack ? 'sprites/gen5back/' : 'sprites/gen5front/') + id + '.png';
						}
						return res;
					};
				}
			};
			patchOneDex(Dex);
			if (Dex.dexes) {
				Object.keys(Dex.dexes).forEach(function (k) { patchOneDex(Dex.dexes[k]); });
			}
			if (Dex.forFormat && !Dex._fdForFormatWrapped) {
				Dex._fdForFormatWrapped = true;
				var origForFormat = Dex.forFormat.bind(Dex);
				Dex.forFormat = function (format) {
					var mod = origForFormat(format);
					patchOneDex(mod);
					return mod;
				};
			}
		}
		if (changed) clearDexCaches();
	}, 250);
})();
