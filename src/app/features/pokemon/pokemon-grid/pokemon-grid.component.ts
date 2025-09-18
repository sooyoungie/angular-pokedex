import { Component, inject, output, signal, computed, HostListener } from '@angular/core';
import { Store } from '@ngrx/store';
import { PokemonCardComponent } from '@features/pokemon/pokemon-card/pokemon-card.component';
import { Pokemon } from '@core/models/pokemon.model';
import * as PokemonSelectors from '@core/store/pokemon.selectors';

@Component({
  selector: 'app-pokemon-grid',
  standalone: true,
  imports: [PokemonCardComponent],
  template: `
    <div class="p-4 sm:p-6">
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-3 gap-4">
        @for (pokemon of filteredPokemon(); track pokemon.id) {
          <app-pokemon-card 
            [pokemon]="pokemon"
            (cardClick)="pokemonSelect.emit($event)"
          />
        }
      </div>
      
      @if (pokemonCount() === 0) {
        <div class="text-center py-12">
          <p class="text-gray-600 dark:text-gray-400">Loading Pokemon data...</p>
        </div>
      }
    </div>
  `
})
export class PokemonGridComponent {
  private store = inject(Store);
  
  pokemonCount = this.store.selectSignal(PokemonSelectors.selectPokemonCount);
  filteredPokemon = this.store.selectSignal(PokemonSelectors.selectFilteredPokemon);

  pokemonSelect = output<Pokemon>();
}