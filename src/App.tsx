import { GameBoard } from './components/GameBoard';
import { GameHeader } from './components/GameHeader';
import { WinModal } from './components/WinModal';
import { useGame } from './hooks/useGame';
import './styles/valentine.css';
import styles from './styles/App.module.css';

export function App() {
  const { state, dispatch } = useGame();

  return (
    <div className={styles.app}>
      <GameHeader state={state} />
      <GameBoard state={state} dispatch={dispatch} />
      {state.status === 'won' && <WinModal onRestart={() => dispatch({ type: 'RESET' })} />}
    </div>
  );
}
