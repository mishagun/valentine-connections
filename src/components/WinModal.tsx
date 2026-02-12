import { useState } from 'react';
import { GAME_CONFIG } from '../config/gameConfig';
import styles from '../styles/App.module.css';

interface WinModalProps {
  onRestart: () => void;
}

export function WinModal({ onRestart }: WinModalProps) {
  const [answer, setAnswer] = useState<'pending' | 'yes' | 'no'>('pending');
  const [noClickCount, setNoClickCount] = useState(0);
  const [showDisco, setShowDisco] = useState(false);

  const handleYes = () => {
    setAnswer('yes');
    setShowDisco(true);
    setTimeout(() => {
      setShowDisco(false);
    }, 4000);
  };

  const handleNo = () => {
    setAnswer('no');
    setNoClickCount(prev => prev + 1);
  };

  const getNoMessage = () => {
    if (noClickCount === 0) return 'Ты уверена?';
    if (noClickCount === 1) return 'Точно уверена?';
    if (noClickCount === 2) return 'Совсем уверена?';
    return 'Может подумаешь еще раз? 🥺';
  };

  return (
    <div className={styles.modalOverlay}>
      <div className={`${styles.modal} ${showDisco ? styles.discoMode : ''}`}>
        <div className={styles.valentinePhoto}>
          <img
            src="/images/valentine-photo.jpg"
            alt="Valentine"
            className={styles.photoImage}
          />
        </div>

        <div className={`${styles.hearts} ${showDisco ? styles.discoHearts : ''}`}>
          💕
        </div>

        <h2 className={styles.winMessage}>{GAME_CONFIG.winMessage1}</h2>

        {answer === 'pending' && (
          <>
            <h3 className={styles.winMessage2}>{GAME_CONFIG.winMessage2}</h3>
            <div className={styles.proposalButtons}>
              <button
                className={styles.yesButton}
                onClick={handleYes}
                type="button"
              >
                Да! 💖
              </button>
              <button
                className={styles.noButton}
                onClick={handleNo}
                type="button"
              >
                Нет
              </button>
            </div>
          </>
        )}

        {answer === 'yes' && !showDisco && (
          <>
            <h3 className={styles.successMessage}>Ура! Я так счастлив! 💖</h3>
            <button className={styles.restartButton} onClick={onRestart} type="button">
              Играть еще раз
            </button>
          </>
        )}

        {answer === 'yes' && showDisco && (
          <h3 className={styles.discoMessage}>💖✨🎉✨💖</h3>
        )}

        {answer === 'no' && (
          <>
            <h3 className={styles.pleadingMessage}>{getNoMessage()}</h3>
            <div className={styles.proposalButtons}>
              <button
                className={styles.yesButton}
                onClick={handleYes}
                type="button"
              >
                Хорошо, Да! 💖
              </button>
              <button
                className={styles.noButton}
                onClick={handleNo}
                type="button"
              >
                Все равно Нет
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
