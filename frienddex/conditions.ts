export const Conditions: {[k: string]: ModdedConditionData} = {
	mediatortrap: {
		duration: 1,
		onTrapPokemon(pokemon) {
			pokemon.tryTrap();
		},
		onResidualOrder: 28,
		onResidual(pokemon) {
			if (!pokemon.fainted && pokemon.isActive) {
				this.add('-message', `${pokemon.name} was forced to switch out by Mediator!`);
				pokemon.switchFlag = true;
			}
		},
	},
	artblock: {
		duration: 2,
		onTrapPokemon(pokemon) {
			pokemon.tryTrap();
		},
		onOverrideAction(pokemon) {
			return 'doodle';
		},
	},
	powernapboost: {
		onResidual(pokemon) {
			if (pokemon.status === 'slp') {
				this.effectState.turns = (this.effectState.turns || 0) + 1;
			} else {
				if ((this.effectState.turns || 0) >= 2) {
					this.boost({atk: 1}, pokemon);
				}
				pokemon.removeVolatile('powernapboost');
			}
		},
	},
};
