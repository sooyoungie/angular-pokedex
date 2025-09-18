import { createSelector, createFeatureSelector } from '@ngrx/store';
import { PokemonState } from './pokemon.state';

export const selectPokemonState = createFeatureSelector<PokemonState>('pokemon');

export const selectAllPokemon = createSelector(
  selectPokemonState,
  (state: PokemonState) => state.pokemon
);

export const selectSelectedPokemon = createSelector(
  selectPokemonState,
  (state: PokemonState) => state.selectedPokemon
);

export const selectSearchTerm = createSelector(
  selectPokemonState,
  (state: PokemonState) => state.searchTerm
);

export const selectLoading = createSelector(
  selectPokemonState,
  (state: PokemonState) => state.loading
);

export const selectError = createSelector(
  selectPokemonState,
  (state: PokemonState) => state.error
);

export const selectFilteredPokemon = createSelector(
  selectAllPokemon,
  selectSearchTerm,
  (pokemon, searchTerm) => {
    if (!searchTerm.trim()) {
      return pokemon;
    }
    
    const term = searchTerm.toLowerCase().trim();
    return pokemon.filter(p => 
      p.name.toLowerCase().includes(term) ||
      p.id.toString().includes(term) ||
      p.types.some(type => type.type.name.toLowerCase().includes(term))
    );
  }
);

export const selectPokemonCount = createSelector(
  selectAllPokemon,
  (pokemon) => pokemon.length
);

export const selectPokemonDetails = createSelector(
  selectPokemonState,
  (state: PokemonState) => state.pokemonDetails
);

export const selectSelectedPokemonDetails = createSelector(
  selectSelectedPokemon,
  selectPokemonDetails,
  (selectedPokemon, pokemonDetails) => {
    if (!selectedPokemon) return null;
    return pokemonDetails[selectedPokemon.id] || null;
  }
);