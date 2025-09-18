import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { map, catchError, switchMap } from 'rxjs/operators';
import { PokemonService } from '../services/pokemon.service';
import * as PokemonActions from './pokemon.actions';

@Injectable()
export class PokemonEffects {
  private actions$ = inject(Actions);
  private pokemonService = inject(PokemonService);
  
  loadPokemon$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PokemonActions.loadPokemon),
      switchMap(() =>
        this.pokemonService.getPokemonList().pipe(
          map(pokemon => PokemonActions.loadPokemonSuccess({ pokemon })),
          catchError(error => of(PokemonActions.loadPokemonFailure({ 
            error: error.message || 'Failed to load Pokemon' 
          })))
        )
      )
    )
  );

  loadPokemonDetails$ = createEffect(() =>
    this.actions$.pipe(
      ofType(PokemonActions.loadPokemonDetails),
      switchMap(({ pokemonId }) =>
        this.pokemonService.getCompletePokemonData(pokemonId).pipe(
          map(({ species, evolutionChain }) => 
            PokemonActions.loadPokemonDetailsSuccess({ pokemonId, species, evolutionChain })
          ),
          catchError(error => of(PokemonActions.loadPokemonDetailsFailure({ 
            error: error.message || 'Failed to load Pokemon details' 
          })))
        )
      )
    )
  );
}