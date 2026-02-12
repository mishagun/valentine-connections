import type { GuessResult, GameConfig, CategoryId } from '../types/game';
import { SELECTION_SIZE } from '../config/gameConfig';

export function validateGuess(selectedItemIds: string[], config: GameConfig): GuessResult {
  if (selectedItemIds.length !== SELECTION_SIZE) {
    throw new Error('Must select exactly 4 items');
  }

  const itemMap = new Map(config.items.map(item => [item.id, item.categoryId]));

  const categoryMatches = new Map<string, number>();

  selectedItemIds.forEach(itemId => {
    const categoryId = itemMap.get(itemId);
    if (categoryId) {
      const count = categoryMatches.get(categoryId) || 0;
      categoryMatches.set(categoryId, count + 1);
    }
  });

  for (const [categoryId, count] of categoryMatches.entries()) {
    if (count === SELECTION_SIZE) {
      return {
        isCorrect: true,
        isOneAway: false,
        matchedCategoryId: categoryId as CategoryId
      };
    }
  }

  const hasThreeMatch = Array.from(categoryMatches.values()).some(count => count === 3);

  return {
    isCorrect: false,
    isOneAway: hasThreeMatch
  };
}
