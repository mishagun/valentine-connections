import type { Dispatch } from 'react';
import type { GameState } from '../types/game';
import { GAME_CONFIG } from '../config/gameConfig';
import { GameItem } from './GameItem';
import { SolvedCategory } from './SolvedCategory';
import { GameControls } from './GameControls';
import { MistakeTracker } from './MistakeTracker';
import styles from '../styles/GameBoard.module.css';

interface GameBoardProps {
  state: GameState;
  dispatch: Dispatch<any>;
}

export function GameBoard({ state, dispatch }: GameBoardProps) {
  const solvedItemIds = new Set(
    state.solvedCategoryIds.flatMap(catId => {
      const category = GAME_CONFIG.categories.find(c => c.id === catId);
      return category ? category.itemIds : [];
    })
  );

  const handleItemClick = (itemId: string) => {
    if (state.status !== 'playing') return;
    if (solvedItemIds.has(itemId)) return;
    dispatch({ type: 'TOGGLE_SELECTION', itemId });
  };

  const solvedCategories = state.solvedCategoryIds.map(catId =>
    GAME_CONFIG.categories.find(c => c.id === catId)
  ).filter(Boolean);

  const remainingItems = state.shuffledItemIds
    .filter(id => !solvedItemIds.has(id))
    .map(id => GAME_CONFIG.items.find(item => item.id === id))
    .filter(Boolean);

  return (
    <div className={styles.container}>
      <MistakeTracker mistakeCount={state.mistakeCount} isOneAway={state.isOneAway} />

      <div className={styles.board}>
        <div className={styles.grid}>
          {solvedCategories.map(category => (
            <SolvedCategory key={category!.id} category={category!} />
          ))}

          {remainingItems.map(item => (
            <GameItem
              key={item!.id}
              item={item!}
              isSelected={state.selectedItemIds.includes(item!.id)}
              onClick={() => handleItemClick(item!.id)}
            />
          ))}
        </div>
      </div>

      <GameControls
        state={state}
        dispatch={dispatch}
      />
    </div>
  );
}
