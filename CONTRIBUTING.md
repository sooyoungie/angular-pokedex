# Contributing to Angular Pokédex

## Development Setup

1. Fork the repository
2. Clone your fork: `git clone <your-fork-url>`
3. Install dependencies: `npm install`
4. Start development server: `npm start`

## Code Standards

- Follow existing Angular and TypeScript conventions
- Use TailwindCSS for styling
- Maintain 80%+ test coverage
- Run `npm run lint` before committing
- Format code with `npm run format`

## Pull Request Process

1. Create a feature branch from `develop`
2. Make your changes with tests
3. Ensure all tests pass: `npm test`
4. Update documentation if needed
5. Submit PR to `develop` branch

## Component Guidelines

- Create reusable components for elements used in 2+ places
- Follow atomic design principles
- Include JSDoc comments for props and methods
- Use OnPush change detection when possible

## Testing

- Write unit tests for new components/services
- Maintain existing test coverage
- Use Angular Testing Library patterns
- Mock external dependencies