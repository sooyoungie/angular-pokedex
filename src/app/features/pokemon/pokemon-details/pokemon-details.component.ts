import { Component, signal, computed, HostListener, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { PokemonDetailsDesktopComponent } from '@features/pokemon/pokemon-details-desktop/pokemon-details-desktop.component';
import { PokemonDetailsMobileComponent } from '@features/pokemon/pokemon-details-mobile/pokemon-details-mobile.component';
import * as PokemonSelectors from '@core/store/pokemon.selectors';

@Component({
  selector: 'app-pokemon-details',
  standalone: true,
  imports: [PokemonDetailsDesktopComponent, PokemonDetailsMobileComponent],
  template: `
    @if (isDesktop()) {
      <app-pokemon-details-desktop />
    }
    
    @if (isMobile()) {
      <app-pokemon-details-mobile />
    }
  `
})
export class PokemonDetailsComponent {
  private store = inject(Store);
  
  screenWidth = signal(typeof window !== 'undefined' ? window.innerWidth : 1024);
  isDesktop = computed(() => this.screenWidth() >= 1024);
  isMobile = computed(() => this.screenWidth() < 1024);
  
  selectedPokemon = this.store.selectSignal(PokemonSelectors.selectSelectedPokemon);
  previousScreenMode = signal<'desktop' | 'mobile'>(this.screenWidth() >= 1024 ? 'desktop' : 'mobile');

  @HostListener('window:resize', ['$event'])
  onResize(event: Event): void {
    const target = event.target as Window;
    const newWidth = target.innerWidth;
    const currentMode = newWidth >= 1024 ? 'desktop' : 'mobile';
    const previousMode = this.previousScreenMode();
    
    this.screenWidth.set(newWidth);
    
    // If switching from mobile to desktop and Pokemon is selected, keep it selected
    if (previousMode === 'mobile' && currentMode === 'desktop' && this.selectedPokemon()) {
      // Pokemon remains selected for desktop view
    }
    
    this.previousScreenMode.set(currentMode);
  }
}