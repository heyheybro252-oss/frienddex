export const Abilities: import('../../../sim/dex-abilities').ModdedAbilityDataTable = {
	vindictive: {
		onModifyMove(move, pokemon) {
			let chance = 0;
			if (move.flags['sound']) {
				chance = 40;
			} else if (move.category === 'Physical') {
				chance = 30;
			} else if (move.category === 'Special') {
				chance = 10;
			}
			if (chance > 0) {
				if (!move.secondaries) move.secondaries = [];
				move.secondaries.push({
					chance,
					onHit(target, source) {
						if (!target.volatiles['curse']) {
							target.addVolatile('curse', source);
						}
						if (!source.volatiles['curse']) {
							source.addVolatile('curse', source);
						}
					},
				});
			}
		},
		flags: {},
		name: "Vindictive",
		shortDesc: "Moves have a chance to Curse both sides (40% Sound, 30% Physical, 10% Special).",
	},
	sleepparalysis: {
		onStart(pokemon) {
			if (pokemon.m.sleepParalysisBoosted) {
				this.add('-activate', pokemon, 'ability: Sleep Paralysis');
			}
		},
		onFoeModifyMove(move, source, target) {
			if (move.secondaries) {
				for (const secondary of move.secondaries) {
					if ((secondary.status === 'slp' || secondary.status === 'frz') && secondary.chance) {
						secondary.chance = Math.min(100, Math.round(secondary.chance * 1.5));
					}
				}
			}
		},
		onAfterSetStatus(status, target, source, effect) {
			if (status.id === 'slp') {
				target.m.hadSleepOrFreeze = true;
				if (target.statusState.time > 2) {
					target.statusState.time = 2;
					target.statusState.startTime = 2;
				}
			} else if (status.id === 'frz') {
				target.m.hadSleepOrFreeze = true;
				target.m.frzTurns = 0;
			}
		},
		onBeforeMovePriority: 10,
		onBeforeMove(pokemon, target, move) {
			if (pokemon.status === 'frz') {
				pokemon.m.frzTurns = (pokemon.m.frzTurns || 0) + 1;
				if (pokemon.m.frzTurns >= 2) {
					pokemon.cureStatus();
				}
			}
		},
		onUpdate(pokemon) {
			if (pokemon.m.hadSleepOrFreeze && pokemon.status !== 'slp' && pokemon.status !== 'frz') {
				pokemon.m.hadSleepOrFreeze = false;
				pokemon.m.frzTurns = 0;
				pokemon.m.sleepParalysisBoosted = true;
				this.add('-activate', pokemon, 'ability: Sleep Paralysis');
				this.add('-message', `${pokemon.name}'s Sleep Paralysis wore off! Its moves gained a permanent +10% BP boost!`);
			}
		},
		onBasePowerPriority: 21,
		onBasePower(basePower, attacker, defender, move) {
			if (attacker.m.sleepParalysisBoosted) {
				return this.chainModify(1.1);
			}
		},
		flags: {},
		name: "Sleep Paralysis",
		shortDesc: "50% higher chance to be frozen/slept (2 turns max); waking up or thawing grants +10% BP.",
	},
	instigator: {
		onModifyMove(move) {
			if (move.category === 'Status' && move.target === 'normal') {
				if (!move.secondaries) move.secondaries = [];
				move.secondaries.push({
					chance: 40,
					volatileStatus: 'confusion',
				});
			}
		},
		flags: {},
		name: "Instigator",
		shortDesc: "40% chance to confuse the target when using a single-target status move.",
	},
	mediator: {
		onStart(pokemon) {
			if (!pokemon.side.faintedLastTurn) return;
			const foes = pokemon.foes();
			if (!foes.length) return;
			const foeHasBench = foes.some(foe => foe.side.pokemon.some(p => !p.fainted && !p.isActive));
			if (foeHasBench) {
				this.add('-ability', pokemon, 'Mediator');
				for (const foe of foes) {
					foe.addVolatile('trapped', pokemon, this.effect, 'trapper');
					foe.addVolatile('mediator', pokemon);
				}
			} else {
				this.add('-ability', pokemon, 'Mediator');
				this.heal(pokemon.baseMaxhp / 3, pokemon);
			}
		},
		condition: {
			duration: 1,
			onResidualOrder: 28,
			onResidual(foe) {
				if (foe.side.pokemon.some(p => !p.fainted && !p.isActive)) {
					this.add('-message', `${foe.name} was forced out by Mediator!`);
					foe.forceSwitchFlag = true;
				}
			},
		},
		flags: {},
		name: "Mediator",
		shortDesc: "On revenge entry, traps opposing foe and forces them out at turn end (or heals 1/3 HP if no bench).",
	},
	redirector: {
		onTryHit(target, source, move) {
			if (target !== source && move.category === 'Status') {
				this.add('-immune', target, '[from] ability: Redirector');
				const stats: ('atk' | 'def' | 'spa' | 'spd' | 'spe')[] = ['atk', 'def', 'spa', 'spd', 'spe'];
				const randomStat = this.sample(stats);
				this.boost({[randomStat]: 1}, source, target);
				return null;
			}
		},
		flags: {breakable: 1},
		name: "Redirector",
		shortDesc: "Status moves targeting this Pokemon fail and give the user a random +1 stat boost.",
	},
	precise: {
		onTryAddVolatile(status, pokemon) {
			if (status.id === 'flinch') return null;
		},
		onStart(pokemon) {
			const foes = pokemon.foes();
			if (!foes.length) return;
			const stats: ('atk' | 'def' | 'spa' | 'spd' | 'spe')[] = ['atk', 'def', 'spa', 'spd', 'spe'];
			const boosts: SparseBoostsTable = {};
			for (const stat of stats) {
				const myBase = pokemon.species.baseStats[stat];
				for (const foe of foes) {
					if (myBase < foe.species.baseStats[stat]) {
						boosts[stat] = 1;
						break;
					}
				}
			}
			if (Object.keys(boosts).length > 0) {
				this.boost(boosts, pokemon, pokemon);
			}
		},
		flags: {},
		name: "Precise",
		shortDesc: "Immune to flinch. Gains +1 in each stat whose base value is less than the opponent's.",
	},
	artfuel: {
		onResidualOrder: 29,
		onResidual(pokemon) {
			if (pokemon.activeTurns % 2 === 0 && pokemon.lastAttackedBy) {
				const lastMove = pokemon.lastAttackedBy.move;
				const moveData = this.dex.moves.get(lastMove);
				if (moveData.exists && pokemon.moveSlots.length >= 4) {
					pokemon.moveSlots[3] = {
						move: moveData.name,
						id: moveData.id,
						pp: moveData.pp,
						maxpp: moveData.pp,
						target: moveData.target,
						disabled: false,
						used: false,
						virtual: true,
					};
					pokemon.baseMoveSlots[3] = pokemon.moveSlots[3];
					this.add('-ability', pokemon, 'Art Fuel');
					this.add('-message', `${pokemon.name} sketched ${moveData.name} into its 4th move slot!`);
				}
			}
		},
		flags: {},
		name: "Art Fuel",
		shortDesc: "Every other turn, replaces its 4th move with the last move used against it.",
	},
	secretive: {
		onTryHit(target, source, move) {
			if (target !== source && ['trick', 'switcheroo', 'bestow'].includes(move.id)) {
				this.add('-immune', target, '[from] ability: Secretive');
				source.addVolatile('torment', target);
				return null;
			}
		},
		onTakeItem(item, pokemon, source) {
			if (source && source !== pokemon) {
				source.addVolatile('torment', pokemon);
			}
			return false;
		},
		flags: {breakable: 1},
		name: "Secretive",
		shortDesc: "Blocks item-swapping moves and inflicts Torment on the user.",
	},
	prime: {
		onBasePowerPriority: 21,
		onBasePower(basePower, pokemon) {
			if (pokemon.hp === pokemon.maxhp) {
				return this.chainModify(1.2);
			}
		},
		onSourceModifyAccuracyPriority: 9,
		onSourceModifyAccuracy(accuracy, target, source) {
			if (source.hp === source.maxhp && typeof accuracy === 'number') {
				return this.chainModify(1.2);
			}
		},
		flags: {},
		name: "Prime",
		shortDesc: "At 100% HP, moves gain +20% power and +20% accuracy.",
	},
	badmouthed: {
		onPrepareHit(source, target, move) {
			if (move.flags['sound'] && move.category !== 'Status' && !move.multihit) {
				move.multihit = 3;
				this.effectState.isBadMouthed = true;
			}
		},
		onTryHit(target, source, move) {
			if (target !== source && move.flags['sound'] && move.category !== 'Status' && !move.multihit) {
				move.multihit = 3;
				this.effectState.isBadMouthed = true;
			}
		},
		onBasePowerPriority: 21,
		onBasePower(basePower, pokemon, target, move) {
			if (move.flags['sound'] && move.multihit === 3) {
				if (move.hit === 2) return this.chainModify(0.5);
				if (move.hit === 3) return this.chainModify(0.25);
			}
		},
		flags: {},
		name: "Bad-Mouthed",
		shortDesc: "Sound moves used by or against this Pokemon hit 3 times (100% / 50% / 25% power).",
	},
};
