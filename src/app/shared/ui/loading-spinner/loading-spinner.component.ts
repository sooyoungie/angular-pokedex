import { Component, input } from '@angular/core';

/**
 * Loading spinner component with customizable size
 * Used throughout the app for loading states
 */
@Component({
  selector: 'app-loading-spinner',
  standalone: true,
  template: `
    <div class="flex justify-center items-center" [class]="containerClass()">
      <div 
        class="animate-spin rounded-full border-4 border-gray-300 border-t-blue-600"
        [class]="spinnerClass()"
      ></div>
    </div>
  `
})
export class LoadingSpinnerComponent {
  size = input<'sm' | 'md' | 'lg'>('md');
  containerClass = input('p-4');

  spinnerClass = () => {
    const sizeClasses = {
      sm: 'h-6 w-6',
      md: 'h-8 w-8', 
      lg: 'h-12 w-12'
    };
    return sizeClasses[this.size()];
  };
}