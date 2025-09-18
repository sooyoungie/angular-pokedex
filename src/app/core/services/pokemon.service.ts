import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, forkJoin, map, switchMap } from 'rxjs';
import { Pokemon, PokemonListResponse, PokemonSpecies, EvolutionChain } from '../models/pokemon.model';

@Injectable({
  providedIn: 'root'
})
export class PokemonService {
  private readonly baseUrl = 'https://pokeapi.co/api/v2';

  constructor(private http: HttpClient) {}

  /**
   * Get list of Pokemon with pagination
   * @param limit Number of Pokemon to fetch
   * @param offset Starting point for pagination
   */
  getPokemonList(limit: number = 151, offset: number = 0): Observable<Pokemon[]> {
    return this.http.get<PokemonListResponse>(`${this.baseUrl}/pokemon?limit=${limit}&offset=${offset}`)
      .pipe(
        switchMap(response => {
          const pokemonRequests = response.results.map(pokemon => 
            this.getPokemonByName(pokemon.name)
          );
          return forkJoin(pokemonRequests);
        })
      );
  }

  /**
   * Get Pokemon details by name or ID
   * @param nameOrId Pokemon name or ID
   */
  getPokemonByName(nameOrId: string | number): Observable<Pokemon> {
    return this.http.get<Pokemon>(`${this.baseUrl}/pokemon/${nameOrId}`);
  }

  /**
   * Get Pokemon species information
   * @param pokemonId Pokemon ID
   */
  getPokemonSpecies(pokemonId: number): Observable<PokemonSpecies> {
    return this.http.get<PokemonSpecies>(`${this.baseUrl}/pokemon-species/${pokemonId}`);
  }

  /**
   * Get evolution chain data
   * @param evolutionChainUrl Evolution chain URL from species data
   */
  getEvolutionChain(evolutionChainUrl: string): Observable<EvolutionChain> {
    return this.http.get<EvolutionChain>(evolutionChainUrl);
  }

  /**
   * Get complete Pokemon data including species and evolution
   * @param pokemonId Pokemon ID
   */
  getCompletePokemonData(pokemonId: number): Observable<{
    pokemon: Pokemon;
    species: PokemonSpecies;
    evolutionChain: EvolutionChain;
  }> {
    return this.getPokemonByName(pokemonId).pipe(
      switchMap(pokemon => 
        forkJoin({
          pokemon: [pokemon],
          species: this.getPokemonSpecies(pokemon.id),
        }).pipe(
          switchMap(({ species }) =>
            forkJoin({
              pokemon: [pokemon],
              species: [species],
              evolutionChain: this.getEvolutionChain(species.evolution_chain.url)
            })
          )
        )
      )
    );
  }

  /**
   * Get Pokemon animated sprite URL
   * @param pokemonId Pokemon ID
   */
  getAnimatedSpriteUrl(pokemonId: number): string {
    return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/${pokemonId}.gif`;
  }
}