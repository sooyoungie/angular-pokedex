# Angular Pokédex

A modern, responsive Pokédex application built with Angular 20, TailwindCSS 4, and NgRx. Features real-time search, dark/light mode toggle, and detailed Pokemon information.

## Features

- 🔍 **Real-time Search**: Instant filtering by name, ID, or type
- 🌓 **Dark/Light Mode**: Dark/Light Mode capability
- 📱 **Responsive Design**: Mobile-first approach with adaptive layouts
- ⚡ **Performance**: SSR enabled, lazy loading, and optimized images
- 🎨 **Modern UI**: Type-based colors, smooth animations, and hover effects
- 📊 **Detailed Stats**: Comprehensive Pokemon information with visual stats
- 🧪 **Well Tested**: 80% test coverage with Jest

## Tech Stack

- **Framework**: Angular 20 with SSR (Angular Universal)
- **State Management**: NgRx with Effects
- **Styling**: TailwindCSS 4 with custom animations
- **API**: PokéAPI v2
- **Testing**: Jest with Angular Testing Library
- **Linting**: ESLint + Prettier

## Architecture

```
src/app/
├── core/                 # Core services and state management
│   ├── models/          # TypeScript interfaces
│   ├── services/        # API and utility services
│   └── store/           # NgRx store, actions, reducers, effects
├── shared/              # Reusable components and utilities
│   └── ui/              # Atomic UI components
├── features/            # Feature modules
│   └── pokemon/         # Pokemon-specific components
└── app.component.ts     # Root component
```

## Getting Started

### Prerequisites

- Node.js 22+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd angular-pokedex
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:4200`

### Available Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm run build:ssr` - Build with SSR
- `npm run serve:ssr` - Serve SSR build
- `npm test` - Run tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Run tests with coverage
- `npm run lint` - Lint code
- `npm run format` - Format code with Prettier

## Component Documentation

### Core Components

#### SearchBarComponent
Reactive search input with real-time filtering capabilities.

**Props:**
- `placeholder` - Input placeholder text
- `searchChange` - Event emitter for search term changes

#### PokemonCardComponent  
Individual Pokemon card with hover effects and click handling.

**Props:**
- `pokemon` - Pokemon data object
- `cardClick` - Event emitter for card selection

#### PokemonDetailsComponent
Detailed Pokemon information view with responsive mobile/desktop layouts.

**Features:**
- Type-based background colors
- Animated sprites
- Comprehensive stats display
- Evolution chain (when available)

### UI Components

All UI components follow atomic design principles and are fully reusable:

- `SearchBarComponent` - Search input with icon
- `ThemeToggleComponent` - Dark/light mode toggle
- `PokemonTypeBadgeComponent` - Type badges with official colors
- `StatPillComponent` - Stat display with color-coded circles
- `LoadingSpinnerComponent` - Loading indicator

## State Management

The application uses NgRx for state management with the following structure:

- **Actions**: Pokemon loading, selection, and search
- **Reducers**: Pure functions for state updates
- **Effects**: Async operations and API calls
- **Selectors**: Computed state queries with memoization

## Performance Optimizations

- **SSR**: Server-side rendering for faster initial load
- **Lazy Loading**: Code splitting for optimal bundle size
- **Image Optimization**: Lazy loading and proper sizing
- **Caching**: HTTP interceptors for API response caching
- **OnPush**: Change detection optimization

## Testing

The project maintains 80% test coverage with:

- **Unit Tests**: Components, services, and NgRx
- **Integration Tests**: API calls and user interactions
- **E2E Tests**: Critical user journeys

Run tests:
```bash
npm test                 # Single run
npm run test:watch      # Watch mode
npm run test:coverage   # With coverage report
```

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass
6. Submit a pull request

## License

MIT License - see LICENSE file for details.

## API Attribution

This project uses the [PokéAPI](https://pokeapi.co/) for Pokemon data. PokéAPI is a free and open API that provides comprehensive Pokemon information.