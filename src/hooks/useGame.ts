import { useReducer } from 'react';
import type { GameState } from '../types/game';
import { GAME_CONFIG } from '../config/gameConfig';
import { initializeGame, toggleItemSelection, submitGuess, shuffleRemaining } from '../lib/gameLogic';

type GameAction =
  | { type: 'TOGGLE_SELECTION'; itemId: string }
  | { type: 'SUBMIT_GUESS' }
  | { type: 'DESELECT_ALL' }
  | { type: 'SHUFFLE' }
  | { type: 'RESET' };

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'TOGGLE_SELECTION':
      return toggleItemSelection(state, action.itemId);
    case 'SUBMIT_GUESS':
      return submitGuess(state, GAME_CONFIG);
    case 'DESELECT_ALL':
      return { ...state, selectedItemIds: [], isOneAway: false };
    case 'SHUFFLE':
      return shuffleRemaining(state, GAME_CONFIG);
    case 'RESET':
      return initializeGame(GAME_CONFIG);
    default:
      return state;
  }
}

export function useGame() {
  const [state, dispatch] = useReducer(gameReducer, GAME_CONFIG, initializeGame);

  return { state, dispatch };
}
