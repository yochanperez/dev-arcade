import { Link } from 'react-router-dom';
import { Match3Board } from './components/Match3Board';
import { useMatch3Game } from './hooks/useMatch3Game';
import './Match3Game.css';

export default function Match3Game() {
  const {
    board,
    selected,
    matchedCells,
    score,
    highScore,
    movesLeft,
    combo,
    gameOver,
    handleCellSelect,
    trySwap,
    resetGame,
  } = useMatch3Game();

  return (
    <div className="m3-page">
      <header className="m3-topbar">
        <Link to="/" className="m3-back-btn">
          ← Canales
        </Link>
        <h1 style={{ fontSize: '1.35rem', letterSpacing: '0.04em' }}>GEM CRUSH</h1>
        <span style={{ fontSize: '0.85rem', color: '#f472b6' }}>Puzzle</span>
      </header>

      <div className="m3-hud">
        <div className="m3-stat">
          <div className="m3-stat-value">{score}</div>
          <div className="m3-stat-label">Puntos</div>
        </div>
        <div className="m3-stat">
          <div className="m3-stat-value">{movesLeft}</div>
          <div className="m3-stat-label">Turnos</div>
        </div>
        <div className="m3-stat">
          <div className="m3-stat-value">{highScore}</div>
          <div className="m3-stat-label">Récord</div>
        </div>
      </div>

      <div className="m3-combo-bar">
        {combo > 1 && <span className="m3-combo-badge">🔥 ¡COMBO ×{combo}!</span>}
      </div>

      <Match3Board
        board={board}
        selected={selected}
        matchedCells={matchedCells}
        onSelectCell={handleCellSelect}
        onSwipeSwap={trySwap}
      />

      <div className="m3-footer">
        {gameOver ? (
          <div>
            <p style={{ marginBottom: '0.65rem', fontWeight: 700 }}>
              ¡Se acabaron los turnos! Puntaje final: {score} pts
            </p>
            <button type="button" className="m3-restart-btn" onClick={resetGame}>
              Jugar otra vez
            </button>
          </div>
        ) : (
          <p style={{ fontSize: '0.82rem', color: '#cbd5e1' }}>
            Toca o desliza dos gemas vecinas para alinear 3 o más
          </p>
        )}
      </div>
    </div>
  );
}
