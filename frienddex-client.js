(function () {
	var customSprites = {
		jash: true, jashcursed: true, shua: true, jaiden: true, jaidenmega: true,
		ironmaiden: true, gentry: true, gentrymega: true, ironsentry: true,
		takelle: true, takellemega: true, tay: true, taymega: true
	};

	var timer = setInterval(function () {
		if (
			typeof BattlePokedex !== 'undefined' &&
			typeof BattleMovedex !== 'undefined' &&
			typeof BattleAbilities !== 'undefined' &&
			typeof BattleItems !== 'undefined' &&
			typeof BattleTeambuilderTable !== 'undefined'
		) {
			clearInterval(timer);

			Object.assign(BattlePokedex, {
				jash: {
					num: 9001, name: "Jash", baseForme: "Warlock", types: ["Psychic", "Dark"],
					baseStats: {hp: 80, atk: 92, def: 75, spa: 115, spd: 100, spe: 102},
					abilities: {0: "Healer", 1: "Liquid Voice", H: "Mind's Eye"},
					heightm: 1.7, weightkg: 77, color: "Purple", eggGroups: ["Human-Like"],
					otherFormes: ["Jash-Cursed"], formeOrder: ["Jash", "Jash-Cursed"]
				},
				jashcursed: {
					num: 9001, name: "Jash-Cursed", baseSpecies: "Jash", forme: "Cursed",
					types: ["Psychic", "Dark"],
					baseStats: {hp: 105, atk: 119, def: 100, spa: 123, spd: 108, spe: 117},
					abilities: {0: "Vindictive"}, heightm: 1.8, weightkg: 77, color: "Black",
					eggGroups: ["Human-Like"], battleOnly: "Jash"
				},
				shua: {
					num: 9002, name: "Shua", types: ["Water", "Psychic"],
					baseStats: {hp: 55, atk: 119, def: 70, spa: 119, spd: 30, spe: 90},
					abilities: {0: "Protosynthesis", H: "Sleep Paralysis"},
					heightm: 1.6, weightkg: 48, color: "Blue", eggGroups: ["Undiscovered"], tags: ["Paradox"]
				},
				jaiden: {
					num: 9003, name: "Jaiden", types: ["Normal", "Ground"],
					baseStats: {hp: 72, atk: 80, def: 79, spa: 90, spd: 99, spe: 55},
					abilities: {0: "Cheek Pouch", 1: "Filter", H: "Instigator"},
					heightm: 1.8, weightkg: 95, color: "Brown", eggGroups: ["Field"],
					otherFormes: ["Jaiden-Mega"], formeOrder: ["Jaiden", "Jaiden-Mega"]
				},
				jaidenmega: {
					num: 9003, name: "Jaiden-Mega", baseSpecies: "Jaiden", forme: "Mega",
					types: ["Ground", "Flying"],
					baseStats: {hp: 72, atk: 100, def: 100, spa: 121, spd: 109, spe: 73},
					abilities: {0: "Mediator"}, heightm: 2.0, weightkg: 90, color: "Brown",
					eggGroups: ["Field"], requiredItem: "Jaidenite"
				},
				ironmaiden: {
					num: 9004, name: "Iron Maiden", types: ["Normal", "Steel"],
					baseStats: {hp: 120, atk: 80, def: 100, spa: 80, spd: 100, spe: 30},
					abilities: {0: "Quark Drive", H: "Redirector"},
					heightm: 2.1, weightkg: 240, color: "Gray", eggGroups: ["Undiscovered"], tags: ["Paradox"]
				},
				gentry: {
					num: 9005, name: "Gentry", types: ["Fairy", "Normal"],
					baseStats: {hp: 75, atk: 73, def: 86, spa: 95, spd: 80, spe: 75},
					abilities: {0: "Super Luck", 1: "Klutz"},
					heightm: 1.6, weightkg: 70, color: "Pink", eggGroups: ["Fairy"],
					otherFormes: ["Gentry-Mega"], formeOrder: ["Gentry", "Gentry-Mega"]
				},
				gentrymega: {
					num: 9005, name: "Gentry-Mega", baseSpecies: "Gentry", forme: "Mega",
					types: ["Fairy", "Rock"],
					baseStats: {hp: 75, atk: 100, def: 100, spa: 100, spd: 85, spe: 111},
					abilities: {0: "Precise"}, heightm: 1.8, weightkg: 90, color: "Pink",
					eggGroups: ["Fairy"], requiredItem: "Gentryite"
				},
				ironsentry: {
					num: 9006, name: "Iron Sentry", types: ["Steel", "Fairy"],
					baseStats: {hp: 90, atk: 45, def: 100, spa: 105, spd: 60, spe: 80},
					abilities: {0: "Quark Drive", H: "Art Fuel"},
					heightm: 1.7, weightkg: 145, color: "White", eggGroups: ["Undiscovered"], tags: ["Paradox"]
				},
				takelle: {
					num: 9007, name: "Takelle", types: ["Dark", "Normal"],
					baseStats: {hp: 55, atk: 75, def: 60, spa: 102, spd: 85, spe: 100},
					abilities: {0: "Wonder Skin", 1: "Inner Focus", H: "Secretive"},
					heightm: 1.7, weightkg: 65, color: "Black", eggGroups: ["Human-Like"],
					otherFormes: ["Takelle-Mega"], formeOrder: ["Takelle", "Takelle-Mega"]
				},
				takellemega: {
					num: 9007, name: "Takelle-Mega", baseSpecies: "Takelle", forme: "Mega",
					types: ["Dark", "Ghost"],
					baseStats: {hp: 55, atk: 95, def: 70, spa: 152, spd: 85, spe: 120},
					abilities: {0: "Prime"}, heightm: 1.8, weightkg: 52, color: "Purple",
					eggGroups: ["Human-Like"], requiredItem: "Takellite"
				},
				tay: {
					num: 9008, name: "Tay", types: ["Dark", "Electric"],
					baseStats: {hp: 89, atk: 88, def: 100, spa: 80, spd: 48, spe: 77},
					abilities: {0: "Punk Rock", 1: "Competitive", H: "Defeatist"},
					heightm: 1.7, weightkg: 73, color: "Yellow", eggGroups: ["Human-Like"],
					otherFormes: ["Tay-Mega"], formeOrder: ["Tay", "Tay-Mega"]
				},
				taymega: {
					num: 9008, name: "Tay-Mega", baseSpecies: "Tay", forme: "Mega",
					types: ["Dark", "Fairy"],
					baseStats: {hp: 89, atk: 129, def: 110, spa: 100, spd: 54, spe: 81},
					abilities: {0: "Bad-Mouthed"}, heightm: 1.8, weightkg: 73, color: "Pink",
					eggGroups: ["Human-Like"], requiredItem: "Tayveonite"
				}
			});
			Object.assign(BattleMovedex, {
				highc: {
					num: 9001, name: "High C", type: "Normal", category: "Special", basePower: 100,
					accuracy: 100, pp: 18, target: "allAdjacentFoes", flags: {protect: 1, mirror: 1, sound: 1, bypasssub: 1},
					shortDesc: "Hits adjacent foes. Sets Aqua Ring on allies if Liquid Voice is active."
				},
				powernap: {
					num: 9002, name: "Power Nap", type: "Normal", category: "Status", basePower: 0,
					accuracy: true, pp: 10, target: "self", flags: {snatch: 1, heal: 1},
					shortDesc: "Heals to full HP and sleeps for 2 turns; boosts Attack if full 2 turns are completed."
				},
				balldrive: {
					num: 9003, name: "Ball Drive", type: "Ground", category: "Physical", basePower: 150,
					accuracy: 90, pp: 10, target: "normal", flags: {contact: 1, charge: 1, mirror: 1},
					shortDesc: "Charges turn 1 (can be flinched out of), slams target turn 2. Bypasses Protect."
				},
				ironmaiden: {
					num: 9004, name: "Iron Maiden", type: "Steel", category: "Physical", basePower: 100,
					accuracy: 100, pp: 10, target: "normal", flags: {contact: 1, protect: 1, mirror: 1},
					shortDesc: "Traps and damages the target for 4-5 turns (1/16 max HP per turn)."
				},
				luckystrike: {
					num: 9005, name: "Lucky Strike", type: "Fairy", category: "Special", basePower: 75,
					accuracy: 90, pp: 16, target: "normal", flags: {protect: 1, mirror: 1},
					shortDesc: "30% chance to inflict Sleep, Paralyze, Burn, or Freeze (each usable once per battle)."
				},
				artblock: {
					num: 9006, name: "Art Block", type: "Psychic", category: "Status", basePower: 0,
					accuracy: true, pp: 10, target: "normal", flags: {protect: 1, mirror: 1},
					shortDesc: "Traps both Pokemon and forces both to use Doodle for 2 turns."
				},
				digitization: {
					num: 9007, name: "Digitization", type: "Electric", category: "Special", basePower: 70,
					accuracy: 85, pp: 16, target: "normal", flags: {protect: 1, mirror: 1},
					shortDesc: "Changes the target's type to Electric."
				}
			});

			Object.assign(BattleAbilities, {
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
			});

			Object.assign(BattleItems, {
				jaidenite: {name: "Jaidenite", megaStone: "Jaiden-Mega", megaEvolves: "Jaiden", desc: "Allows Jaiden to Mega Evolve."},
				gentryite: {name: "Gentryite", megaStone: "Gentry-Mega", megaEvolves: "Gentry", desc: "Allows Gentry to Mega Evolve."},
				takellite: {name: "Takellite", megaStone: "Takelle-Mega", megaEvolves: "Takelle", desc: "Allows Takelle to Mega Evolve."},
				tayveonite: {name: "Tayveonite", megaStone: "Tay-Mega", megaEvolves: "Tay", desc: "Allows Tay to Mega Evolve."}
			});

			window.BattleLearnsets = window.BattleLearnsets || {};
			var universalMoves = {
				protect: ["9L1"], substitute: ["9L1"], rest: ["9L1"], sleeptalk: ["9L1"],
				terablast: ["9L1"], facade: ["9L1"], helpinghand: ["9L1"], endure: ["9L1"],
				takedown: ["9L1"], swift: ["9L1"], hyperbeam: ["9L1"], gigaimpact: ["9L1"]
			};
			var customLearnsets = {
				jash: Object.assign({}, universalMoves, {highc: ["9L1"], psychic: ["9L1"], darkpulse: ["9L1"], shadowball: ["9L1"], hypervoice: ["9L1"], calmmind: ["9L1"], recover: ["9L1"], nastyplot: ["9L1"], trick: ["9L1"], taunt: ["9L1"]}),
				shua: Object.assign({}, universalMoves, {powernap: ["9L1"], liquidation: ["9L1"], surf: ["9L1"], psychic: ["9L1"], zenheadbutt: ["9L1"], icebeam: ["9L1"], closecombat: ["9L1"], swordsdance: ["9L1"], aquajet: ["9L1"], flipturn: ["9L1"]}),
				jaiden: Object.assign({}, universalMoves, {balldrive: ["9L1"], earthquake: ["9L1"], earthpower: ["9L1"], bodyslam: ["9L1"], hurricane: ["9L1"], airslash: ["9L1"], roost: ["9L1"], bulkup: ["9L1"], stealthrock: ["9L1"], uturn: ["9L1"]}),
				ironmaiden: Object.assign({}, universalMoves, {ironmaiden: ["9L1"], ironhead: ["9L1"], heavyslam: ["9L1"], bodypress: ["9L1"], earthquake: ["9L1"], stealthrock: ["9L1"], thunderwave: ["9L1"], spikes: ["9L1"], whirlwind: ["9L1"], recover: ["9L1"]}),
				gentry: Object.assign({}, universalMoves, {luckystrike: ["9L1"], moonblast: ["9L1"], dazzlinggleam: ["9L1"], powergem: ["9L1"], hypervoice: ["9L1"], calmmind: ["9L1"], wish: ["9L1"], encore: ["9L1"], thunderwave: ["9L1"], psychic: ["9L1"]}),
				ironsentry: Object.assign({}, universalMoves, {artblock: ["9L1"], flashcannon: ["9L1"], moonblast: ["9L1"], dazzlinggleam: ["9L1"], psychic: ["9L1"], calmmind: ["9L1"], recover: ["9L1"], thunderwave: ["9L1"], reflect: ["9L1"], lightscreen: ["9L1"]}),
				takelle: Object.assign({}, universalMoves, {darkpulse: ["9L1"], shadowball: ["9L1"], suckerpunch: ["9L1"], knockoff: ["9L1"], nastyplot: ["9L1"], focusblast: ["9L1"], sludgewave: ["9L1"], taunt: ["9L1"], destinybond: ["9L1"], uturn: ["9L1"]}),
				tay: Object.assign({}, universalMoves, {digitization: ["9L1"], thunderbolt: ["9L1"], discharge: ["9L1"], overdrive: ["9L1"], knockoff: ["9L1"], playrough: ["9L1"], hypervoice: ["9L1"], boomburst: ["9L1"], voltswitch: ["9L1"], partingshot: ["9L1"]})
			};
			Object.keys(customLearnsets).forEach(function (mon) {
				BattleLearnsets[mon] = {learnset: customLearnsets[mon]};
			});

			var customIds = Object.keys(customSprites);
			for (var i = 0; i < customIds.length; i++) {
				var id = customIds[i];
				if (window.BattlePokedex && BattlePokedex[id]) {
					BattlePokedex[id].tier = 'Frienddex';
					BattlePokedex[id].isNonstandard = null;
					if (window.BattleSearchIndex && BattleSearchIndex.indexOf(id) === -1) {
						BattleSearchIndex.push(id);
						if (window.BattleSearchIndexType) BattleSearchIndexType.push('pokemon');
						if (window.BattleSearchIndexOffset) {
							var off = '';
							for (var c = 0; c < id.length; c++) off += '0';
							BattleSearchIndexOffset.push(off);
						}
					}
				}
			}

			if (window.BattleSearchIndex && window.BattleSearchIndexOffset) {
				var combined = [];
				for (var j = 0; j < BattleSearchIndex.length; j++) {
					combined.push({
						id: BattleSearchIndex[j],
						type: BattleSearchIndexType ? BattleSearchIndexType[j] : 'pokemon',
						offset: BattleSearchIndexOffset[j] || ''
					});
				}
				combined.sort(function (a, b) { return a.id < b.id ? -1 : (a.id > b.id ? 1 : 0); });
				for (var k = 0; k < combined.length; k++) {
					BattleSearchIndex[k] = combined[k].id;
					if (BattleSearchIndexType) BattleSearchIndexType[k] = combined[k].type;
					BattleSearchIndexOffset[k] = combined[k].offset;
				}
			}

			if (window.BattleTeambuilderTable) {
				var additions = [['Frienddex', '']];
				for (var m = 0; m < customIds.length; m++) {
					if (window.BattlePokedex && BattlePokedex[customIds[m]]) {
						additions.push(['Frienddex', customIds[m]]);
					}
				}
				var tbKeys = Object.keys(BattleTeambuilderTable);
				for (var t = 0; t < tbKeys.length; t++) {
					var tbl = BattleTeambuilderTable[tbKeys[t]];
					if (tbl && Array.isArray(tbl.tierSet)) {
						var filtered = tbl.tierSet.filter(function (entry) {
							return entry[0] !== 'Frienddex' && customIds.indexOf(entry[1]) === -1;
						});
						tbl.tierSet = additions.concat(filtered);
					}
				}
			}

									var patchDexObj = function (d) {
				if (!d) return;
				if (d.species) {
					if (d.species.speciesCache) d.species.speciesCache.clear();
					d.species.allCache = null;
				}
				if (d.data && window.BattleLearnsets) {
					d.data.Learnsets = Object.assign(d.data.Learnsets || {}, BattleLearnsets);
				}
				if (d.search) d.search = null;
				if (d.teambuilderTable && Array.isArray(d.teambuilderTable.tierSet) && window.BattleTeambuilderTable && BattleTeambuilderTable.gen9) {
					d.teambuilderTable.tierSet = BattleTeambuilderTable.gen9.tierSet;
				}
			};

			if (window.Dex) {
				var proto = Object.getPrototypeOf(Dex);
				if (proto && !proto._fdProtoPatched) {
					proto._fdProtoPatched = true;
					var origIcon = proto.getPokemonIcon;
					proto.getPokemonIcon = function (pokemon, facingLeft) {
						var raw = typeof pokemon === 'string' ? pokemon : (pokemon && (pokemon.speciesid || pokemon.species || pokemon.name));
						var speciesid = typeof toID === 'function' ? toID(raw) : String(raw || '').toLowerCase().replace(/[^a-z0-9]/g, '');
						if (customSprites[speciesid]) {
							return 'background:transparent url(sprites/gen5front/' + speciesid + '.png) no-repeat center center;background-size:30px 30px;';
						}
						return origIcon.call(this, pokemon, facingLeft);
					};
					var origSprite = proto.getSpriteData;
					proto.getSpriteData = function (pokemon, isFront, options) {
						var res = origSprite.call(this, pokemon, isFront, options);
						var raw = typeof pokemon === 'string' ? pokemon : (pokemon && (pokemon.speciesid || pokemon.name));
						var speciesid = typeof toID === 'function' ? toID(raw) : String(raw || '').toLowerCase().replace(/[^a-z0-9]/g, '');
						if (customSprites[speciesid]) {
							var folder = (isFront === false) ? 'sprites/gen5back/' : 'sprites/gen5front/';
							res.url = folder + speciesid + '.png';
						}
						return res;
					};
				}
				patchDexObj(Dex);
				if (Dex.dexes) {
					Object.keys(Dex.dexes).forEach(function (k) { patchDexObj(Dex.dexes[k]); });
				}
				if (Dex.forFormat && !Dex._fdForFormatPatched) {
					Dex._fdForFormatPatched = true;
					var origForFormat = Dex.forFormat.bind(Dex);
					Dex.forFormat = function (format) {
						var modDex = origForFormat(format);
						patchDexObj(modDex);
						return modDex;
					};
				}
			}
			if (window.BattleSearch) BattleSearch.index = null;
		}
	}, 100);
})();
