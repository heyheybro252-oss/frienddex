const universalMoves: {[k: string]: MoveSource[]} = {
	protect: ["9L1"], substitute: ["9L1"], rest: ["9L1"], sleeptalk: ["9L1"],
	terablast: ["9L1"], facade: ["9L1"], helpinghand: ["9L1"], endure: ["9L1"],
	takedown: ["9L1"], swift: ["9L1"], hyperbeam: ["9L1"], gigaimpact: ["9L1"],
};

export const Learnsets: import('../../../sim/dex-learnsets').ModdedLearnsetDataTable = {
	jash: {
		learnset: {
			...universalMoves,
			highc: ["9L1"], psychic: ["9L1"], darkpulse: ["9L1"], shadowball: ["9L1"],
			hypervoice: ["9L1"], calmmind: ["9L1"], recover: ["9L1"], nastyplot: ["9L1"],
			trick: ["9L1"], taunt: ["9L1"], barrier: ["9L1"], craftyshield: ["9L1"],
			painsplit: ["9L1"], destinybond: ["9L1"], knockoff: ["9L1"], revelationdance: ["9L1"],
			drainpunch: ["9L1"], highjumpkick: ["9L1"], jumpkick: ["9L1"], doublekick: ["9L1"],
			megapunch: ["9L1"], zenheadbutt: ["9L1"], psychocut: ["9L1"], bide: ["9L1"],
			bestow: ["9L1"], block: ["9L1"], brutalswing: ["9L1"], confuseray: ["9L1"],
			shadowsneak: ["9L1"], chipaway: ["9L1"], cosmicpower: ["9L1"], twinbeam: ["9L1"],
			eeriespell: ["9L1"], echoedvoice: ["9L1"], futuresight: ["9L1"], doomdesire: ["9L1"],
			eerieimpulse: ["9L1"], embargo: ["9L1"], explosion: ["9L1"], falsesurrender: ["9L1"],
			forcepalm: ["9L1"], followme: ["9L1"], freezingglare: ["9L1"], grudge: ["9L1"],
			healingwish: ["9L1"], wish: ["9L1"], hex: ["9L1"], healorder: ["9L1"],
			imprison: ["9L1"], trickroom: ["9L1"], magicroom: ["9L1"], wonderroom: ["9L1"],
			lunge: ["9L1"], mist: ["9L1"], miracleeye: ["9L1"], nightmare: ["9L1"],
			octazooka: ["9L1"], powersplit: ["9L1"], guardsplit: ["9L1"], powerswap: ["9L1"],
			guardswap: ["9L1"], purify: ["9L1"], psychicnoise: ["9L1"], relicsong: ["9L1"],
			round: ["9L1"], spiritbreak: ["9L1"], stomp: ["9L1"], stompingtantrum: ["9L1"],
			tickle: ["9L1"], trumpcard: ["9L1"], doubleslap: ["9L1"], feintattack: ["9L1"],
			suckerpunch: ["9L1"], dualchop: ["9L1"], crosschop: ["9L1"], foulplay: ["9L1"],
		},
	},
	shua: {
		learnset: {
			...universalMoves,
			surf: ["9L1"], psychic: ["9L1"], zenheadbutt: ["9L1"], closecombat: ["9L1"],
			flipturn: ["9L1"], painsplit: ["9L1"], destinybond: ["9L1"], knockoff: ["9L1"],
			revelationdance: ["9L1"], drainpunch: ["9L1"], highjumpkick: ["9L1"], jumpkick: ["9L1"],
			doublekick: ["9L1"], megapunch: ["9L1"], psychocut: ["9L1"], bide: ["9L1"],
			bestow: ["9L1"], block: ["9L1"], brutalswing: ["9L1"], confuseray: ["9L1"],
			shadowsneak: ["9L1"], chipaway: ["9L1"], cosmicpower: ["9L1"], twinbeam: ["9L1"],
			eeriespell: ["9L1"], echoedvoice: ["9L1"], futuresight: ["9L1"], doomdesire: ["9L1"],
			eerieimpulse: ["9L1"], embargo: ["9L1"], explosion: ["9L1"], falsesurrender: ["9L1"],
			forcepalm: ["9L1"], followme: ["9L1"], grudge: ["9L1"], dive: ["9L1"],
			surgingstrikes: ["9L1"], stomp: ["9L1"], stompingtantrum: ["9L1"], nightmare: ["9L1"],
			quickattack: ["9L1"], meditate: ["9L1"], howl: ["9L1"], bounce: ["9L1"],
			focusenergy: ["9L1"], doubleslap: ["9L1"], feintattack: ["9L1"], suckerpunch: ["9L1"],
			dualchop: ["9L1"], crosschop: ["9L1"], foulplay: ["9L1"],
		},
	},
	jaiden: {
		learnset: {
			...universalMoves,
			balldrive: ["9L1"], powernap: ["9L1"], quickattack: ["9L1"], metalclaw: ["9L1"],
			uproar: ["9L1"], earthquake: ["9L1"], earthpower: ["9L1"], bulldoze: ["9L1"],
			partingshot: ["9L1"], psychup: ["9L1"], roar: ["9L1"], gyroball: ["9L1"],
			airslash: ["9L1"], rockthrow: ["9L1"], stuffcheeks: ["9L1"], bugbite: ["9L1"],
			belch: ["9L1"], stockpile: ["9L1"], heatcrash: ["9L1"], stomp: ["9L1"],
			hypervoice: ["9L1"], flamecharge: ["9L1"], acidarmor: ["9L1"], calmmind: ["9L1"],
			whirlwind: ["9L1"], encore: ["9L1"], hurricane: ["9L1"], bodypress: ["9L1"],
			bulletseed: ["9L1"], darkpulse: ["9L1"], lightscreen: ["9L1"], reflect: ["9L1"],
			doubleedge: ["9L1"], headsmash: ["9L1"], rapidspin: ["9L1"], stealthrock: ["9L1"],
			spikes: ["9L1"], glare: ["9L1"], explosion: ["9L1"], vacuumwave: ["9L1"],
			clearsmog: ["9L1"], haze: ["9L1"], sludgebomb: ["9L1"], bodyslam: ["9L1"],
			discharge: ["9L1"], amnesia: ["9L1"], block: ["9L1"], afteryou: ["9L1"],
		},
	},
	ironmaiden: {
		learnset: {
			...universalMoves,
			ironmaiden: ["9L1"], ironhead: ["9L1"], heavyslam: ["9L1"], bodypress: ["9L1"],
			earthquake: ["9L1"], stealthrock: ["9L1"], thunderwave: ["9L1"], spikes: ["9L1"],
			whirlwind: ["9L1"], recover: ["9L1"],
		},
	},
	gentry: {
		learnset: {
			...universalMoves,
			luckystrike: ["9L1"], rockthrow: ["9L1"], stomp: ["9L1"], fakeout: ["9L1"],
			partingshot: ["9L1"], knockoff: ["9L1"], poisonjab: ["9L1"], suckerpunch: ["9L1"],
			trick: ["9L1"], taunt: ["9L1"], foulplay: ["9L1"], payback: ["9L1"],
			doodle: ["9L1"], doubleedge: ["9L1"], hypervoice: ["9L1"], calmmind: ["9L1"],
			wish: ["9L1"], encore: ["9L1"],
		},
	},
	ironsentry: {
		learnset: {
			...universalMoves,
			artblock: ["9L1"], flashcannon: ["9L1"], moonblast: ["9L1"], dazzlinggleam: ["9L1"],
			psychic: ["9L1"], calmmind: ["9L1"], recover: ["9L1"], thunderwave: ["9L1"],
			reflect: ["9L1"], lightscreen: ["9L1"],
		},
	},
	takelle: {
		learnset: {
			...universalMoves,
			darkpulse: ["9L1"], shadowball: ["9L1"], suckerpunch: ["9L1"], knockoff: ["9L1"],
			nastyplot: ["9L1"], focusblast: ["9L1"], taunt: ["9L1"], uturn: ["9L1"],
			darkestlariat: ["9L1"], assurance: ["9L1"],
		},
	},
	tay: {
		learnset: {
			...universalMoves,
			digitization: ["9L1"], thunderbolt: ["9L1"], discharge: ["9L1"], overdrive: ["9L1"],
			knockoff: ["9L1"], playrough: ["9L1"], hypervoice: ["9L1"], boomburst: ["9L1"],
			voltswitch: ["9L1"], partingshot: ["9L1"],
		},
	},
};
