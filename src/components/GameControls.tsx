import type { Dispatch } from 'react';
import type { GameState } from '../types/game';
import { SELECTION_SIZE } from '../config/gameConfig';
import styles from '../styles/GameBoard.module.css';

interface GameControlsProps {
  state: GameState;
  dispatch: Dispatch<any>;
}

export function GameControls({ state, dispatch }: GameControlsProps) {
  const canSubmit = state.selectedItemIds.length === SELECTION_SIZE && state.status === 'playing';
  const canDeselect = state.selectedItemIds.length > 0 && state.status === 'playing';
  const canShuffle = state.status === 'playing';

  return (
    <div className={styles.controls}>
      <button
        className={styles.button}
        onClick={() => dispatch({ type: 'SHUFFLE' })}
        disabled={!canShuffle}
        type="button"
      >
        Перемешать
      </button>
      <button
        className={styles.button}
        onClick={() => dispatch({ type: 'DESELECT_ALL' })}
        disabled={!canDeselect}
        type="button"
      >
        Отменить
      </button>
      <button
        className={`${styles.button} ${styles.submitButton}`}
        onClick={() => dispatch({ type: 'SUBMIT_GUESS' })}
        disabled={!canSubmit}
        type="button"
      >
        Отправить
      </button>
    </div>
  );
}
