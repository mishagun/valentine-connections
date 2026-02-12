import type { GameItem as GameItemType } from '../types/game';
import styles from '../styles/GameBoard.module.css';

interface GameItemProps {
  item: GameItemType;
  isSelected: boolean;
  onClick: () => void;
}

export function GameItem({ item, isSelected, onClick }: GameItemProps) {
  return (
    <button
      className={`${styles.item} ${isSelected ? styles.selected : ''}`}
      onClick={onClick}
      type="button"
    >
      {item.type === 'picture' ? (
        <img src={item.content} alt={item.id} className={styles.itemImage} />
      ) : (
        <span className={styles.itemText}>{item.content}</span>
      )}
    </button>
  );
}
