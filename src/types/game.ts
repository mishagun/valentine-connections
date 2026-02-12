export type CategoryId = 'sport' | 'tongue' | 'travel' | 'bed';
export type Difficulty = 'yellow' | 'green' | 'blue' | 'purple';
export type GameStatus = 'playing' | 'won' | 'lost';
export type ItemType = 'picture' | 'text';

export interface GameItem {
  id: string;
  categoryId: CategoryId;
  type: ItemType;
  content: string;
}

export interface Category {
  id: CategoryId;
  name: string;
  difficulty: Difficulty;
  itemIds: [string, string, string, string];
}

export interface GameConfig {
  title: string;
  winMessage1: string;
  winMessage2: string;
  valentinePhoto?: string;
  categories: Category[];
  items: GameItem[];
}

export interface GameState {
  status: GameStatus;
  selectedItemIds: string[];
  solvedCategoryIds: CategoryId[];
  mistakeCount: number;
  isOneAway: boolean;
  shuffledItemIds: string[];
}

export interface GuessResult {
  isCorrect: boolean;
  isOneAway: boolean;
  matchedCategoryId?: CategoryId;
}
