import { Component, output, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

/**
 * Reactive search bar component with real-time search capabilities
 * Emits search term changes on every keystroke for instant filtering
 */
@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="relative w-full max-w-md mx-auto">
      <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <svg class="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>
      <input
        type="text"
        [(ngModel)]="searchValue"
        (input)="onSearchChange($event)"
        [placeholder]="placeholder()"
        class="w-full pl-10 pr-4 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 
               rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent 
               text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400
               transition-colors duration-200"
        [attr.aria-label]="placeholder()"
      />
    </div>
  `
})
export class SearchBarComponent {
  placeholder = input('Search Pokemon...');
  searchChange = output<string>();
  
  searchValue = signal('');

  onSearchChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.searchValue.set(target.value);
    this.searchChange.emit(target.value);
  }
}