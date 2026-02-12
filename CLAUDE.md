# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A personalized NYT Connections-style game built with React 18 + TypeScript for Valentine's Day. Players select 4 items that belong to the same category, with 4 mistakes allowed. The game uses pictures but supports text items as well.

## Development Commands

```bash
# Start development server (runs on port 5173)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Type checking (runs automatically during build)
npx tsc --noEmit
```

## Architecture

### State Management Pattern
- **Central hook**: `useGame` (src/hooks/useGame.ts) uses React's `useReducer` for state management
- **Immutable updates**: All state transitions return new state objects
- **Actions**: TOGGLE_SELECTION, SUBMIT_GUESS, DESELECT_ALL, SHUFFLE, RESET
- **Single source of truth**: `GAME_CONFIG` in src/config/gameConfig.ts defines all game data

### Core Logic Separation
```
src/lib/
  ├── gameLogic.ts    - Pure game state transformations (initialize, toggle, submit, shuffle)
  └── validation.ts   - Guess validation and "one away" detection
```

### Component Structure
- **App.tsx**: Root component, connects `useGame` hook to UI
- **GameBoard**: Main game grid, handles item rendering and user interactions
- **GameHeader**: Displays title, mistakes, and one-away feedback
- **GameControls**: Submit, Deselect, Shuffle buttons
- **WinModal**: Victory screen with custom messages and photo
- Components use CSS Modules (*.module.css) for styling

### Type System
- All types defined in `src/types/game.ts`
- Strict TypeScript configuration enabled (noUnusedLocals, noUnusedParameters)
- Type-safe state transitions and component props

### Game Configuration
Edit `src/config/gameConfig.ts` to customize:
- Category names and difficulties (yellow/green/blue/purple)
- Item types (picture or text) and content paths
- Win messages and valentine photo
- Game constants (MAX_MISTAKES, SELECTION_SIZE)

### Key Architectural Patterns
1. **Reducer pattern**: All game logic flows through a single reducer function
2. **Pure functions**: Game logic functions are pure and testable
3. **Type safety**: CategoryId, GameStatus, ItemType use string literal types
4. **Immutability**: State updates never mutate, always return new objects
5. **Separation of concerns**: UI components separate from game logic

### Styling
- Global styles in `src/styles/valentine.css`
- Component-specific styles use CSS Modules
- Optimized for mobile (iPhone 16: 393px, Pixel 8: 412px)

## Project Structure
```
src/
├── components/     - React UI components
├── config/         - Game configuration and constants
├── hooks/          - useGame reducer hook
├── lib/            - Pure game logic and validation
├── styles/         - CSS and CSS Modules
└── types/          - TypeScript type definitions
```

## Important Notes
- Game state is immutable - always create new objects when updating
- Validation logic in lib/validation.ts handles "one away" (3 correct items)
- Shuffle preserves solved categories at the top of the grid
- Image paths in gameConfig.ts reference public/images/
