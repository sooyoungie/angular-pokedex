import { Component, input, output } from '@angular/core';
import { Pokemon } from '@core/models/pokemon.model';
import { PokemonTypeBadgeComponent } from '../pokemon-type-badge/pokemon-type-badge.component';

/**
 * Pokemon card component displaying basic Pokemon information
 * Features hover effects and click handling for selection
 */
@Component({
  selector: 'app-pokemon-card',
  standalone: true,
  imports: [PokemonTypeBadgeComponent],
  template: `
    <div 
      class="pokemon-card group"
      (click)="onCardClick()"
      role="button"
      tabindex="0"
      (keydown.enter)="onCardClick()"
      (keydown.space)="onCardClick()"
      [attr.aria-label]="'View details for ' + pokemon().name"
    >
      <div class="p-4">
        <div class="flex justify-between items-start mb-3">
          <span class="text-sm font-medium text-gray-500 dark:text-gray-400">
            #{{ pokemon().id.toString().padStart(3, '0') }}
          </span>
        </div>
        
        <div class="flex justify-center mb-4">
          <img
            [src]="pokemon().sprites.other['official-artwork'].front_default || pokemon().sprites.front_default"
            [alt]="pokemon().name"
            class="w-24 h-24 object-contain group-hover:scale-110 transition-transform duration-300"
            loading="lazy"
          />
        </div>
        
        <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-3 text-center capitalize">
          {{ pokemon().name }}
        </h3>
        
        <div class="flex flex-wrap gap-1 justify-center">
          @for (type of pokemon().types; track type.type.name) {
            <app-pokemon-type-badge [typeName]="type.type.name" />
          }
        </div>
      </div>
    </div>
  `
})
export class PokemonCardComponent {
  pokemon = input.required<Pokemon>();
  cardClick = output<Pokemon>();

  onCardClick(): void {
    this.cardClick.emit(this.pokemon());
  }
}