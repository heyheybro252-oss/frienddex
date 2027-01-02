export const Items: {[k: string]: ModdedItemData} = {
	jaidenite: {
		name: "Jaidenite",
		spritenum: 578,
		megaStone: "Jaiden-Mega",
		megaEvolves: "Jaiden",
		itemUser: ["Jaiden"],
		onTakeItem(item, source) {
			if (item.megaEvolves === source.baseSpecies.baseSpecies) return false;
			return true;
		},
		num: 9001,
		gen: 9,
		desc: "If held by a Jaiden, this item allows it to Mega Evolve in battle.",
	},
	gentryite: {
		name: "Gentryite",
		spritenum: 578,
		megaStone: "Gentry-Mega",
		megaEvolves: "Gentry",
		itemUser: ["Gentry"],
		onTakeItem(item, source) {
			if (item.megaEvolves === source.baseSpecies.baseSpecies) return false;
			return true;
		},
		num: 9002,
		gen: 9,
		desc: "If held by a Gentry, this item allows it to Mega Evolve in battle.",
	},
	takellite: {
		name: "Takellite",
		spritenum: 578,
		megaStone: "Takelle-Mega",
		megaEvolves: "Takelle",
		itemUser: ["Takelle"],
		onTakeItem(item, source) {
			if (item.megaEvolves === source.baseSpecies.baseSpecies) return false;
			return true;
		},
		num: 9003,
		gen: 9,
		desc: "If held by a Takelle, this item allows it to Mega Evolve in battle.",
	},
	tayveonite: {
		name: "Tayveonite",
		spritenum: 578,
		megaStone: "Tay-Mega",
		megaEvolves: "Tay",
		itemUser: ["Tay"],
		onTakeItem(item, source) {
			if (item.megaEvolves === source.baseSpecies.baseSpecies) return false;
			return true;
		},
		num: 9004,
		gen: 9,
		desc: "If held by a Tay, this item allows it to Mega Evolve in battle.",
	},
};
