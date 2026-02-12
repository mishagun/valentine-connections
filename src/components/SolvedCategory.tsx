import type { Category } from '../types/game';
import { GAME_CONFIG } from '../config/gameConfig';
import styles from '../styles/GameBoard.module.css';

interface SolvedCategoryProps {
  category: Category;
}

export function SolvedCategory({ category }: SolvedCategoryProps) {
  const categoryItems = category.itemIds
    .map(itemId => GAME_CONFIG.items.find(item => item.id === itemId))
    .filter(Boolean);

  return (
    <div className={`${styles.solvedCategory} ${styles[category.difficulty]}`}>
      <div className={styles.categoryName}>{category.name}</div>
      <div className={styles.solvedItems}>
        {categoryItems.map(item => (
          <div key={item!.id} className={styles.solvedItem}>
            {item!.type === 'picture' ? (
              <img
                src={item!.content}
                alt={item!.id}
                className={styles.solvedItemImage}
              />
            ) : (
              <span className={styles.solvedItemText}>{item!.content}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
