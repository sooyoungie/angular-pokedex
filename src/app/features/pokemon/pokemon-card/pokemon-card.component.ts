import { Component, input, output } from '@angular/core';
import { PokemonTypeBadgeComponent } from '@shared/ui/pokemon-type-badge/pokemon-type-badge.component';
import { Pokemon } from '@core/models/pokemon.model';

@Component({
  selector: 'app-pokemon-card',
  standalone: true,
  imports: [PokemonTypeBadgeComponent],
  template: `
    <div 
      class="pokemon-card bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer border border-gray-200 dark:border-gray-700 p-4 group"
      (click)="cardClick.emit(pokemon())"
    >
      <img 
        [src]="pokemon().sprites.front_default" 
        [alt]="pokemon().name"
        class="w-20 h-20 mx-auto mb-3 group-hover:scale-110 transition-transform duration-300"
      >
      <h3 class="text-lg font-semibold text-center capitalize mb-2 text-gray-900 dark:text-white">{{ pokemon().name }}</h3>
      <p class="text-sm text-gray-500 dark:text-gray-400 text-center mb-2">#{{ pokemon().id.toString().padStart(3, '0') }}</p>
      <div class="flex flex-wrap justify-center gap-1">
        @for (type of pokemon().types; track type.type.name) {
          <app-pokemon-type-badge [typeName]="type.type.name" />
        }
      </div>
    </div>
  `
})
export class PokemonCardComponent {
  pokemon = input.required<Pokemon>();
  cardClick = output<Pokemon>();
}