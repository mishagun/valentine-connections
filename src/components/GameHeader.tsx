import type { GameState } from '../types/game';
import { GAME_CONFIG } from '../config/gameConfig';
import styles from '../styles/App.module.css';

interface GameHeaderProps {
  state: GameState;
}

export function GameHeader({ state }: GameHeaderProps) {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>{GAME_CONFIG.title}</h1>
      {state.status === 'lost' && (
        <div className={styles.lostMessage}>
          Игра окончена. Попробуй еще раз!
        </div>
      )}
    </header>
  );
}
