import { createAction, props } from '@ngrx/store';
import { Pokemon } from '../models/pokemon.model';

export const loadPokemon = createAction('[Pokemon] Load Pokemon');

export const loadPokemonSuccess = createAction(
  '[Pokemon] Load Pokemon Success',
  props<{ pokemon: Pokemon[] }>()
);

export const loadPokemonFailure = createAction(
  '[Pokemon] Load Pokemon Failure',
  props<{ error: string }>()
);

export const selectPokemon = createAction(
  '[Pokemon] Select Pokemon',
  props<{ pokemon: Pokemon }>()
);

export const clearSelectedPokemon = createAction('[Pokemon] Clear Selected Pokemon');

export const setSearchTerm = createAction(
  '[Pokemon] Set Search Term',
  props<{ searchTerm: string }>()
);

export const loadPokemonDetails = createAction(
  '[Pokemon] Load Pokemon Details',
  props<{ pokemonId: number }>()
);

export const loadPokemonDetailsSuccess = createAction(
  '[Pokemon] Load Pokemon Details Success',
  props<{ pokemonId: number; species: any; evolutionChain: any }>()
);

export const loadPokemonDetailsFailure = createAction(
  '[Pokemon] Load Pokemon Details Failure',
  props<{ error: string }>()
);