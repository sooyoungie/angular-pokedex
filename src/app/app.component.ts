import { Component, inject, OnInit, signal, computed, HostListener } from '@angular/core';
import { Store } from '@ngrx/store';
import { HeaderComponent } from '@shared/components/header/header.component';
import { PokemonGridComponent } from '@features/pokemon/pokemon-grid/pokemon-grid.component';
import { PokemonDetailsComponent } from '@features/pokemon/pokemon-details/pokemon-details.component';
import { Pokemon } from '@core/models/pokemon.model';
import * as PokemonActions from '@core/store/pokemon.actions';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponent, PokemonGridComponent, PokemonDetailsComponent],
  template: `
    <div class="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <app-header (searchChange)="onSearchChange($event)" />

      <main class="flex">
        <div [class]="gridContainerClass()">
          <app-pokemon-grid (pokemonSelect)="onPokemonSelect($event)" />
        </div>
        <app-pokemon-details />
      </main>
    </div>
  `
})
export class AppComponent implements OnInit {
  private store = inject(Store);
  
  screenWidth = signal(typeof window !== 'undefined' ? window.innerWidth : 1024);
  isDesktop = computed(() => this.screenWidth() >= 1024);
  
  gridContainerClass = computed(() => 
    this.isDesktop() ? 'flex-1' : 'w-full'
  );

  @HostListener('window:resize', ['$event'])
  onResize(event: Event): void {
    const target = event.target as Window;
    this.screenWidth.set(target.innerWidth);
  }
  
  ngOnInit(): void {
    this.store.dispatch(PokemonActions.loadPokemon());
  }
  
  onSearchChange(searchTerm: string): void {
    this.store.dispatch(PokemonActions.setSearchTerm({ searchTerm }));
  }
  
  onPokemonSelect(pokemon: Pokemon): void {
    this.store.dispatch(PokemonActions.selectPokemon({ pokemon }));
    this.store.dispatch(PokemonActions.loadPokemonDetails({ pokemonId: pokemon.id }));
  }
}