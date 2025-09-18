import { Component, output } from '@angular/core';
import { SearchBarComponent } from '@shared/ui/search-bar/search-bar.component';
import { ThemeToggleComponent } from '@shared/ui/theme-toggle/theme-toggle.component';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [SearchBarComponent, ThemeToggleComponent],
  template: `
    <header class="sticky top-0 z-40 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-b border-gray-200 dark:border-gray-700">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div class="flex items-center justify-between">
          <img src="assets/pokedex-logo2.png" alt="Pokedex" class="h-12 mx-3 h-xs-8" />
          <!-- <h1 class="text-2xl font-bold text-gray-900 dark:text-white">Pokédex</h1> -->
          <div class="flex items-center space-x-4">
            <app-search-bar 
              (searchChange)="searchChange.emit($event)"
              placeholder="Search Pokemon..."
            />
            <app-theme-toggle />
          </div>
        </div>
      </div>
    </header>
  `
})
export class HeaderComponent {
  searchChange = output<string>();
}