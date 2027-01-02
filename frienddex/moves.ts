export const Moves: {[k: string]: ModdedMoveData} = {
	highc: {
		num: 9001,
		accuracy: 100,
		basePower: 100,
		category: "Special",
		name: "High C",
		pp: 18,
		priority: 0,
		flags: {protect: 1, mirror: 1, sound: 1, bypasssub: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[anim] Roar of Time');
		},
		onAfterMove(source, target, move) {
			if (source.hasAbility('liquidvoice') || move.type === 'Water') {
				for (const ally of source.alliesAndSelf()) {
					if (!ally.volatiles['aquaring']) ally.addVolatile('aquaring');
				}
			}
		},
		secondary: null,
		target: "allAdjacentFoes",
		type: "Normal",
		shortDesc: "Hits adjacent foes. Sets Aqua Ring on allies if Liquid Voice is active.",
	},
	powernap: {
		num: 9002,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Power Nap",
		pp: 10,
		priority: 0,
		flags: {snatch: 1, heal: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[anim] Rest');
		},
		onTry(source) {
			if (source.status === 'slp' || source.hasAbility('comatose')) return false;
			if (source.hp === source.maxhp) return false;
		},
		onHit(target) {
			if (!target.setStatus('slp')) return false;
			target.statusState.time = 3;
			target.statusState.startTime = 3;
			target.volatiles['powernapboost'] = {turns: 0};
			this.heal(target.maxhp);
		},
		secondary: null,
		target: "self",
		type: "Normal",
		shortDesc: "Heals to full HP and sleeps for 2 turns; boosts Attack if full 2 turns are completed.",
	},
	balldrive: {
		num: 9003,
		accuracy: 90,
		basePower: 150,
		category: "Physical",
		name: "Ball Drive",
		pp: 10,
		priority: 0,
		flags: {contact: 1, charge: 1, mirror: 1},
		breaksProtect: true,
		onPrepareHit(target, source, move) {
			this.attrLastMove('[anim] Headlong Rush');
		},
		onTryMove(attacker, defender, move) {
			if (attacker.removeVolatile(move.id)) {
				return;
			}
			this.add('-prepare', attacker, move.name);
			if (!this.runEvent('ChargeMove', attacker, defender, move)) {
				return;
			}
			attacker.addVolatile('twoturnmove', defender);
			return null;
		},
		secondary: null,
		target: "normal",
		type: "Ground",
		shortDesc: "Charges turn 1 (can be flinched out of), slams target turn 2. Bypasses Protect.",
	},
	ironmaiden: {
		num: 9004,
		accuracy: 100,
		basePower: 100,
		category: "Physical",
		name: "Iron Maiden",
		pp: 10,
		priority: 0,
		flags: {contact: 1, protect: 1, mirror: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[anim] Heavy Slam');
		},
		volatileStatus: 'partiallytrapped',
		secondary: null,
		target: "normal",
		type: "Steel",
		shortDesc: "Traps and damages the target for 4-5 turns (1/16 max HP per turn).",
	},
	luckystrike: {
		num: 9005,
		accuracy: 90,
		basePower: 75,
		category: "Special",
		name: "Lucky Strike",
		pp: 16,
		priority: 0,
		flags: {protect: 1, mirror: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[anim] Smart Strike');
		},
		onHit(target, source) {
			if (!source.side.luckyStrikeUsed) {
				source.side.luckyStrikeUsed = [];
			}
			const pool: StatusName[] = (['slp', 'par', 'brn', 'frz'] as StatusName[]).filter(
				s => !source.side.luckyStrikeUsed.includes(s)
			);
			if (pool.length > 0 && this.randomChance(30, 100)) {
				const chosen = this.sample(pool);
				if (target.trySetStatus(chosen, source)) {
					source.side.luckyStrikeUsed.push(chosen);
				}
			}
		},
		secondary: null,
		target: "normal",
		type: "Fairy",
		shortDesc: "30% chance to inflict Sleep, Paralyze, Burn, or Freeze (each usable once per battle).",
	},
	artblock: {
		num: 9006,
		accuracy: true,
		basePower: 0,
		category: "Status",
		name: "Art Block",
		pp: 10,
		priority: 0,
		flags: {protect: 1, mirror: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[anim] Wonder Room');
		},
		onHit(target, source) {
			target.addVolatile('artblock', source);
			source.addVolatile('artblock', target);
		},
		secondary: null,
		target: "normal",
		type: "Psychic",
		shortDesc: "Traps both Pokemon and forces both to use Doodle for 2 turns.",
	},
	digitization: {
		num: 9007,
		accuracy: 85,
		basePower: 70,
		category: "Special",
		name: "Digitization",
		pp: 16,
		priority: 0,
		flags: {protect: 1, mirror: 1},
		onPrepareHit(target, source, move) {
			this.attrLastMove('[anim] Signal Beam');
		},
		onHit(target) {
			if (target.getTypes().join() === 'Electric' || !target.setType('Electric')) return;
			this.add('-start', target, 'typechange', 'Electric');
		},
		secondary: null,
		target: "normal",
		type: "Electric",
		shortDesc: "Changes the target's type to Electric.",
	},
};
