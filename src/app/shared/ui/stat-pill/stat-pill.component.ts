import { Component, input, computed } from '@angular/core';

/**
 * Pokemon stat pill component displaying stat name and value
 * Uses color-coded circles for different stat types
 */
@Component({
  selector: 'app-stat-pill',
  standalone: true,
  template: `
    <div class="stat-pill bg-gray-100 dark:bg-gray-700 rounded-full px-1 pt-1 pb-2">
      <div 
        class="stat-circle"
        [style.background-color]="statColor()"
      >
        {{ statAbbreviation() }}
      </div>
      <span class="text-sm font-medium text-gray-700 dark:text-gray-300">
        {{ statValue() }}
      </span>
    </div>
  `
})
export class StatPillComponent {
  statName = input.required<string>();
  statValue = input.required<number>();
  
  private statConfig: Record<string, { color: string; abbr: string }> = {
    hp: { color: '#df2140', abbr: 'HP' },
    attack: { color: '#ff994d', abbr: 'ATK' },
    defense: { color: '#eecd3d', abbr: 'DEF' },
    'special-attack': { color: '#85ddff', abbr: 'SpA' },
    'special-defense': { color: '#96da83', abbr: 'SpD' },
    speed: { color: '#fb94a8', abbr: 'SPD' },
    total: { color: '#7195dc', abbr: 'TOT' }
  };

  statColor = computed(() => 
    this.statConfig[this.statName().toLowerCase()]?.color || '#6B7280'
  );

  statAbbreviation = computed(() => 
    this.statConfig[this.statName().toLowerCase()]?.abbr || this.statName().slice(0, 3).toUpperCase()
  );
}