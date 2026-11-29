import { Link } from 'react-router-dom';
import { MinesweeperBoard } from './components/MinesweeperBoard';
import { MinesweeperHeader } from './components/MinesweeperHeader';
import { useMinesweeper } from './hooks/useMinesweeper';
import './MinesweeperGame.css';

export default function MinesweeperGame() {
  const {
    preset,
    board,
    status,
    seconds,
    remainingMines,
    flagMode,
    setFlagMode,
    handleCellClick,
    toggleFlag,
    resetGame,
  } = useMinesweeper();

  return (
    <div className="ms-page">
      <header className="ms-topbar">
        <Link to="/" className="ms-back-btn">
          ← Canales
        </Link>
        <h1 style={{ fontSize: '1.35rem', letterSpacing: '0.04em' }}>BUSCAMINAS</h1>
        <span style={{ fontSize: '0.85rem', color: '#94a3b8' }}>Estrategia</span>
      </header>

      <MinesweeperHeader
        preset={preset}
        remainingMines={remainingMines}
        seconds={seconds}
        status={status}
        flagMode={flagMode}
        onToggleFlagMode={() => setFlagMode((prev) => !prev)}
        onChangePreset={(newPreset) => resetGame(newPreset)}
        onReset={() => resetGame()}
      />

      <div className="ms-board-scroll">
        <MinesweeperBoard
          board={board}
          onCellClick={handleCellClick}
          onCellRightClick={toggleFlag}
        />
      </div>

      {(status === 'won' || status === 'lost') && (
        <div className="ms-banner">
          <p style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.65rem' }}>
            {status === 'won'
              ? `¡Tablero despejado en ${seconds} segundos!`
              : '¡Detonaste una mina! Inténtalo de nuevo.'}
          </p>
          <button
            type="button"
            className="ms-preset-btn active"
            style={{ padding: '0.65rem 1.5rem', fontSize: '0.95rem' }}
            onClick={() => resetGame()}
          >
            Jugar otra vez
          </button>
        </div>
      )}
    </div>
  );
}
