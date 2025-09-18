import { createReducer, on } from '@ngrx/store';
import { PokemonState, initialPokemonState } from './pokemon.state';
import * as PokemonActions from './pokemon.actions';

export const pokemonReducer = createReducer(
  initialPokemonState,
  
  on(PokemonActions.loadPokemon, (state): PokemonState => ({
    ...state,
    loading: true,
    error: null
  })),
  
  on(PokemonActions.loadPokemonSuccess, (state, { pokemon }): PokemonState => ({
    ...state,
    pokemon,
    loading: false,
    error: null
  })),
  
  on(PokemonActions.loadPokemonFailure, (state, { error }): PokemonState => ({
    ...state,
    loading: false,
    error
  })),
  
  on(PokemonActions.selectPokemon, (state, { pokemon }): PokemonState => ({
    ...state,
    selectedPokemon: pokemon
  })),
  
  on(PokemonActions.clearSelectedPokemon, (state): PokemonState => ({
    ...state,
    selectedPokemon: null
  })),
  
  on(PokemonActions.setSearchTerm, (state, { searchTerm }): PokemonState => ({
    ...state,
    searchTerm
  })),
  
  on(PokemonActions.loadPokemonDetailsSuccess, (state, { pokemonId, species, evolutionChain }): PokemonState => ({
    ...state,
    pokemonDetails: {
      ...state.pokemonDetails,
      [pokemonId]: { species, evolutionChain }
    }
  }))
);