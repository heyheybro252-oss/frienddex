		if (window.BattleTeambuilderTable) {
			window.BattleLearnsets = window.BattleLearnsets || {};
			BattleTeambuilderTable.learnsets = BattleTeambuilderTable.learnsets || {};
			BattleTeambuilderTable.tiers = BattleTeambuilderTable.tiers || {};
			if (!BattleTeambuilderTable.learnsets.jash || !BattleLearnsets.jash) {
				customIds.forEach(function (id) {
					var lsObj = Reflect.get(customLearnsets, id);
					Reflect.set(BattleTeambuilderTable.learnsets, id, lsObj);
					Reflect.set(BattleLearnsets, id, {learnset: lsObj});
					Reflect.set(BattleTeambuilderTable.tiers, id, 'Frienddex');
				});
				changed = true;
			}
			if (Array.isArray(BattleTeambuilderTable.tierSet) && !BattleTeambuilderTable._fdTierPatched) {
				BattleTeambuilderTable._fdTierPatched = true;
				var additions = [['Frienddex', '']].concat(customIds.map(function (id) { return ['Frienddex', id]; }));
				BattleTeambuilderTable.tierSet = additions.concat(BattleTeambuilderTable.tierSet.filter(function (e) {
					return e.at(0) !== 'Frienddex' && !Reflect.get(customSprites, e.at(1));
				}));
				changed = true;
			}
		}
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
	function syncAllDexes() {
		if (!window.Dex) return;
		var list = [Dex];
		if (Dex.dexes) {
			Object.values(Dex.dexes).forEach(function (sub) { list.push(sub); });
		}
		for (var i = 0; i < list.length; i++) {
			var d = list.at(i);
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
		if (window.BattleTeambuilderTable) {
			window.BattleLearnsets = window.BattleLearnsets || {};
			BattleTeambuilderTable.learnsets = BattleTeambuilderTable.learnsets || {};
			BattleTeambuilderTable.tiers = BattleTeambuilderTable.tiers || {};
			if (!BattleTeambuilderTable.learnsets.jash || !BattleLearnsets.jash) {
				customIds.forEach(function (id) {
					var lsObj = Reflect.get(customLearnsets, id);
					Reflect.set(BattleTeambuilderTable.learnsets, id, lsObj);
					Reflect.set(BattleLearnsets, id, {learnset: lsObj});
					Reflect.set(BattleTeambuilderTable.tiers, id, 'Frienddex');
				});
				changed = true;
			}
			if (Array.isArray(BattleTeambuilderTable.tierSet) && !BattleTeambuilderTable._fdTierPatched) {
				BattleTeambuilderTable._fdTierPatched = true;
				var additions = [['Frienddex', '']].concat(customIds.map(function (id) { return ['Frienddex', id]; }));
				BattleTeambuilderTable.tierSet = additions.concat(BattleTeambuilderTable.tierSet.filter(function (e) {
					return e.at(0) !== 'Frienddex' && !Reflect.get(customSprites, e.at(1));
				}));
				changed = true;
			}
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
							return 'background-image:url(sprites/gen5front/' + id + '.png);background-position:center center;background-repeat:no-repeat;background-size:80px 80px;';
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
					var mod = origForFormat(format);
					patchOneDex(mod);
					syncAllDexes();
					return mod;
				};
			}
		}
		if (changed) syncAllDexes();
	}, 250);
})();
