import { Component, inject, signal, HostListener } from '@angular/core';
import { Store } from '@ngrx/store';
import { PokemonTypeBadgeComponent } from '@shared/ui/pokemon-type-badge/pokemon-type-badge.component';
import { StatPillComponent } from '@shared/ui/stat-pill/stat-pill.component';
import * as PokemonActions from '@core/store/pokemon.actions';
import * as PokemonSelectors from '@core/store/pokemon.selectors';

@Component({
  selector: 'app-pokemon-details-mobile',
  standalone: true,
  imports: [PokemonTypeBadgeComponent, StatPillComponent],
  template: `
    @if (selectedPokemon()) {
      <div class="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-end" (click)="onCloseDetails()">
        <div 
          class="w-full bg-white dark:bg-gray-800 rounded-t-3xl max-h-[90vh] overflow-y-auto"
          [class.animate-slide-up]="!isClosing()"
          [class.animate-slide-down-out]="isClosing()"
          (click)="$event.stopPropagation()"
        >
          <div class="p-6 text-white" [style.background]="getPrimaryTypeColor(selectedPokemon()!.types[0].type.name)">
            <div class="flex justify-end items-center mb-6">
              <button (click)="onCloseDetails()" class="text-white/80 hover:text-white">
                <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
              </button>
            </div>
            
            <div class="text-center">
              <img 
                [src]="getAnimatedSpriteUrl(selectedPokemon()!.id)"
                [alt]="selectedPokemon()!.name"
                class="w-40 h-40 mx-auto mb-4"
                (error)="$event.target.src = selectedPokemon()!.sprites.front_default"
              >
              <h2 class="text-3xl my-4 font-bold capitalize">{{ selectedPokemon()!.name }}</h2>
              <p class="text-2xl opacity-90">#{{ selectedPokemon()!.id.toString().padStart(3, '0') }}</p>
            </div>
          </div>

          <div class="p-6 bg-white dark:bg-gray-800 text-center">
            <div class="mb-6">
              <h3 class="text-xl font-semibold mb-3 text-gray-900 dark:text-white">Description</h3>
              <p class="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                {{ getPokemonDescription() }}
              </p>
            </div>

            <div class="mb-6">
              <h3 class="text-xl font-semibold mb-3 text-gray-900 dark:text-white">Types</h3>
              <div class="flex gap-2 justify-center">
                @for (type of selectedPokemon()!.types; track type.type.name) {
                  <app-pokemon-type-badge [typeName]="type.type.name" />
                }
              </div>
            </div>

            <div class="mb-6">
              <h3 class="text-xl font-semibold mb-3 text-gray-900 dark:text-white">Abilities</h3>
              <div class="flex flex-wrap gap-2 justify-center">
                @for (ability of selectedPokemon()!.abilities; track ability.ability.name) {
                  <span class="px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-full text-sm capitalize text-gray-900 dark:text-white">
                    {{ ability.ability.name.replace('-', ' ') }}
                    @if (ability.is_hidden) {
                      <span class="text-xs text-gray-500 dark:text-gray-400 ml-1">(Hidden)</span>
                    }
                  </span>
                }
              </div>
            </div>

            <div class="mb-6">
              <h3 class="text-xl font-semibold mb-3 text-gray-900 dark:text-white">Stats</h3>
              <div class="flex flex-wrap gap-3 justify-center">
                @for (stat of selectedPokemon()!.stats; track stat.stat.name) {
                  <app-stat-pill [statName]="stat.stat.name" [statValue]="stat.base_stat" />
                }
                <app-stat-pill 
                  statName="total" 
                  [statValue]="getTotalStats(selectedPokemon()!.stats)"
                />
              </div>
            </div>

            <div class="grid grid-cols-2 gap-4 mb-6">
              <div class="bg-gray-100 dark:bg-gray-700 rounded-lg p-4 text-center">
                <p class="text-sm text-gray-600 dark:text-gray-300">Height</p>
                <p class="text-xl font-semibold text-gray-900 dark:text-white">{{ selectedPokemon()!.height / 10 }}m</p>
              </div>
              <div class="bg-gray-100 dark:bg-gray-700 rounded-lg p-4 text-center">
                <p class="text-sm text-gray-600 dark:text-gray-300">Weight</p>
                <p class="text-xl font-semibold text-gray-900 dark:text-white">{{ selectedPokemon()!.weight / 10 }}kg</p>
              </div>
            </div>

            <div class="mb-6">
              <h3 class="text-xl font-semibold mb-3 text-gray-900 dark:text-white">Evolution Chain</h3>
              @if (getEvolutionChain().length > 1) {
                <div class="flex items-center gap-3 overflow-x-auto justify-center">
                  @for (evolution of getEvolutionChain(); track evolution.id; let i = $index) {
                    <div class="flex items-center gap-3">
                      <div class="text-center flex-shrink-0">
                        <img 
                          [src]="evolution.sprite"
                          [alt]="evolution.name"
                          class="w-16 h-16 mx-auto mb-1"
                        >
                        <p class="text-xs capitalize text-gray-600 dark:text-gray-300">{{ evolution.name }}</p>
                      </div>
                      @if (i < getEvolutionChain().length - 1) {
                        <div class="text-center flex-shrink-0">
                          @if (getEvolutionChain()[i + 1].minLevel) {
                            <div class="text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">
                              Lv. {{ getEvolutionChain()[i + 1].minLevel }}
                            </div>
                          } @else {
                            <!-- <svg class="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                              <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd"/>
                            </svg> -->
                            <span class="text-sm py-1 px-2 bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 rounded" fill="currentColor" viewBox="0 0 20 20">
                              <!-- <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd"/> -->
                               ?
                            </span>
                          }
                        </div>
                      }
                    </div>
                  }
                </div>
              } @else {
                <div class="text-sm text-gray-600 dark:text-gray-300">
                  {{ getEvolutionChain().length === 0 ? 'Loading evolution data...' : 'This Pokémon does not evolve.' }}
                </div>
              }
            </div>
          </div>
        </div>
      </div>
    }
  `
})
export class PokemonDetailsMobileComponent {
  private store = inject(Store);
  
  isClosing = signal(false);
  selectedPokemon = this.store.selectSignal(PokemonSelectors.selectSelectedPokemon);
  selectedPokemonDetails = this.store.selectSignal(PokemonSelectors.selectSelectedPokemonDetails);

  @HostListener('window:resize', ['$event'])
  onResize(): void {
    // Only clear selection if switching from mobile to desktop is not desired
    // This component now preserves selection when switching modes
  }

  onCloseDetails(): void {
    this.isClosing.set(true);
    setTimeout(() => {
      this.store.dispatch(PokemonActions.clearSelectedPokemon());
      this.isClosing.set(false);
    }, 300);
  }

  getPrimaryTypeColor(typeName: string): string {
    const typeColors: Record<string, string> = {
      normal: '#A8A878', fire: '#F08030', water: '#6890F0', electric: '#F8D030',
      grass: '#78C850', ice: '#98D8D8', fighting: '#C03028', poison: '#A040A0',
      ground: '#E0C068', flying: '#A890F0', psychic: '#F85888', bug: '#A8B820',
      rock: '#B8A038', ghost: '#705898', dragon: '#7038F8', dark: '#705848',
      steel: '#B8B8D0', fairy: '#EE99AC'
    };
    return typeColors[typeName.toLowerCase()] || '#68A090';
  }

  getTotalStats(stats: any[]): number {
    return stats.reduce((total, stat) => total + stat.base_stat, 0);
  }

  getPokemonDescription(): string {
    const details = this.selectedPokemonDetails();
    if (!details?.species?.flavor_text_entries) return 'Loading description...';
    
    const englishEntry = details.species.flavor_text_entries.find(
      (entry: any) => entry.language.name === 'en'
    );
    return englishEntry?.flavor_text.replace(/\f/g, ' ') || 'No description available.';
  }

  getAnimatedSpriteUrl(pokemonId: number): string {
    return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/${pokemonId}.gif`;
  }

  getEvolutionChain(): any[] {
    const details = this.selectedPokemonDetails();
    if (!details?.evolutionChain?.chain) return [];
    
    const chain = [];
    let current = details.evolutionChain.chain;
    
    while (current) {
      const pokemonId = this.extractPokemonIdFromUrl(current.species.url);
      const evolutionDetails = current.evolution_details[0];
      
      chain.push({
        name: current.species.name,
        id: pokemonId,
        sprite: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemonId}.png`,
        minLevel: evolutionDetails?.min_level || null,
        trigger: evolutionDetails?.trigger?.name || null
      });
      current = current.evolves_to[0];
    }
    
    return chain;
  }

  private extractPokemonIdFromUrl(url: string): number {
    const matches = url.match(/\/pokemon-species\/(\d+)\//);
    return matches ? parseInt(matches[1]) : 0;
  }
}