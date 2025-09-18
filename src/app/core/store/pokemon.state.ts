import { Pokemon } from '../models/pokemon.model';

export interface PokemonState {
  pokemon: Pokemon[];
  selectedPokemon: Pokemon | null;
  pokemonDetails: { [id: number]: { species: any; evolutionChain: any } };
  searchTerm: string;
  loading: boolean;
  error: string | null;
}

export const initialPokemonState: PokemonState = {
  pokemon: [],
  selectedPokemon: null,
  pokemonDetails: {},
  searchTerm: '',
  loading: false,
  error: null
};