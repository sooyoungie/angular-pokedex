import { TestBed } from '@angular/core/testing';
import { provideMockStore } from '@ngrx/store/testing';
import { AppComponent } from './app.component';
import { HeaderComponent } from '@shared/components/header/header.component';
import { PokemonGridComponent } from '@features/pokemon/pokemon-grid/pokemon-grid.component';
import { PokemonDetailsComponent } from '@features/pokemon/pokemon-details/pokemon-details.component';
import { initialPokemonState } from '@core/store/pokemon.state';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent, HeaderComponent, PokemonGridComponent, PokemonDetailsComponent],
      providers: [
        provideMockStore({
          initialState: {
            pokemon: initialPokemonState
          }
        })
      ]
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render header component', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('app-header')).toBeTruthy();
  });
});