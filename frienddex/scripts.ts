export const Scripts: ModdedBattleScriptsData = {
	gen: 9,
	actions: {
		canMegaEvo(pokemon) {
			const species = pokemon.baseSpecies;
			const altForme = species.otherFormes && this.dex.species.get(species.otherFormes[0]);
			const item = pokemon.getItem();
			if (altForme?.isMega && altForme?.requiredItem === item.name) {
				return altForme.name;
			}
			return null;
		},
	},
	pokemon: {
		damage(d, source, effect) {
			const result = Object.getPrototypeOf(this).damage.call(this, d, source, effect);
			if (
				this.baseSpecies.baseSpecies === 'Jash' &&
				this.species.forme !== 'Cursed' &&
				this.hp > 0 &&
				this.hp <= this.maxhp / 2
			) {
				this.formeChange('Jash-Cursed', effect, true);
			}
			return result;
		},
	},
};
