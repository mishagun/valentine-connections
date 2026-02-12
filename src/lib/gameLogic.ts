import type { GameState, GameConfig } from '../types/game';
import { validateGuess } from './validation';
import { MAX_MISTAKES } from '../config/gameConfig';

export function initializeGame(config: GameConfig): GameState {
  const allItemIds = config.items.map(item => item.id);

  return {
    status: 'playing',
    selectedItemIds: [],
    solvedCategoryIds: [],
    mistakeCount: 0,
    isOneAway: false,
    shuffledItemIds: shuffleArray(allItemIds)
  };
}

export function toggleItemSelection(
  state: GameState,
  itemId: string,
  maxSelection: number = 4
): GameState {
  const isSelected = state.selectedItemIds.includes(itemId);

  if (isSelected) {
    return {
      ...state,
      selectedItemIds: state.selectedItemIds.filter(id => id !== itemId),
      isOneAway: false
    };
  }

  if (state.selectedItemIds.length >= maxSelection) {
    return state;
  }

  return {
    ...state,
    selectedItemIds: [...state.selectedItemIds, itemId],
    isOneAway: false
  };
}

export function submitGuess(state: GameState, config: GameConfig): GameState {
  const result = validateGuess(state.selectedItemIds, config);

  if (result.isCorrect && result.matchedCategoryId) {
    const newSolvedCategories = [...state.solvedCategoryIds, result.matchedCategoryId];

    const hasWon = newSolvedCategories.length === config.categories.length;

    return {
      ...state,
      selectedItemIds: [],
      solvedCategoryIds: newSolvedCategories,
      status: hasWon ? 'won' : 'playing',
      isOneAway: false
    };
  }

  const newMistakeCount = state.mistakeCount + 1;
  const hasLost = newMistakeCount >= MAX_MISTAKES;

  return {
    ...state,
    selectedItemIds: [],
    mistakeCount: newMistakeCount,
    status: hasLost ? 'lost' : 'playing',
    isOneAway: result.isOneAway
  };
}

export function shuffleRemaining(state: GameState, config: GameConfig): GameState {
  const solvedItemIds = new Set(
    state.solvedCategoryIds.flatMap(catId => {
      const category = config.categories.find(c => c.id === catId);
      return category ? category.itemIds : [];
    })
  );

  const remainingIds = state.shuffledItemIds.filter(id => !solvedItemIds.has(id));

  const solvedIds = state.shuffledItemIds.filter(id => solvedItemIds.has(id));

  return {
    ...state,
    shuffledItemIds: [...solvedIds, ...shuffleArray(remainingIds)],
    selectedItemIds: [],
    isOneAway: false
  };
}

export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}
