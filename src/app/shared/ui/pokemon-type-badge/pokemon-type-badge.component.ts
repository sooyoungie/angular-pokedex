import { Component, input, computed } from '@angular/core';
import { TitleCasePipe } from '@angular/common';

/**
 * Pokemon type badge component with type-specific colors
 * Displays Pokemon types as colored badges with proper styling
 */
@Component({
  selector: 'app-pokemon-type-badge',
  standalone: true,
  imports: [TitleCasePipe],
  template: `
    <span 
      class="pokemon-type-badge"
      [style.background-color]="typeColor()"
    >
      {{ typeName() | titlecase }}
    </span>
  `
})
export class PokemonTypeBadgeComponent {
  typeName = input.required<string>();
  
  private typeColors: Record<string, string> = {
    // normal: '#A8A878',
    // fire: '#F08030',
    // water: '#6890F0',
    // electric: '#F8D030',
    // grass: '#78C850',
    // ice: '#98D8D8',
    // fighting: '#C03028',
    // poison: '#A040A0',
    // ground: '#E0C068',
    // flying: '#A890F0',
    // psychic: '#F85888',
    // bug: '#A8B820',
    // rock: '#B8A038',
    // ghost: '#705898',
    // dragon: '#7038F8',
    // dark: '#705848',
    // steel: '#B8B8D0',
    // fairy: '#EE99AC'
    normal: '#A8A77A',
    fire: '#EE8130',
    water: '#6390F0',
    electric: '#F7D02C',
    grass: '#7AC74C',
    ice: '#96D9D6',
    fighting: '#C22E28',
    poison: '#A33EA1',
    ground: '#E2BF65',
    flying: '#A98FF3',
    psychic: '#F95587',
    bug: '#A6B91A',
    rock: '#B6A136',
    ghost: '#735797',
    dragon: '#6F35FC',
    dark: '#705746',
    steel: '#B7B7CE',
    fairy: '#D685AD',
  };

  typeColor = computed(() => 
    this.typeColors[this.typeName().toLowerCase()] || '#68A090'
  );
}