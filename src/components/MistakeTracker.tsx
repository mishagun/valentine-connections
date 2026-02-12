import { MAX_MISTAKES } from '../config/gameConfig';
import styles from '../styles/GameBoard.module.css';

interface MistakeTrackerProps {
  mistakeCount: number;
  isOneAway: boolean;
}

export function MistakeTracker({ mistakeCount, isOneAway }: MistakeTrackerProps) {
  const remainingMistakes = MAX_MISTAKES - mistakeCount;

  return (
    <div className={styles.mistakeTracker}>
      <div className={styles.mistakes}>
        Попыток осталось: {remainingMistakes}
      </div>
      {isOneAway && (
        <div className={styles.oneAway}>
          Почти! Одна картинка неверная
        </div>
      )}
    </div>
  );
}
