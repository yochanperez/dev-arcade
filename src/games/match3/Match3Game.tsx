import { Link } from 'react-router-dom';
import { Match3Board } from './components/Match3Board';
import { useMatch3Game } from './hooks/useMatch3Game';
import './Match3Game.css';

export default function Match3Game() {
  const {
    board,
    selected,
    matchedCells,
    floatingScores,
    score,
    highScore,
    movesLeft,
    combo,
    gameOver,
    shakeBoard,
    muted,
    toggleMute,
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
        <button type="button" className="m3-sound-btn" onClick={toggleMute} title="Sonido">
          {muted ? '🔇' : '🔊'}
        </button>
      </header>

      <div className="m3-hud">
        <div className="m3-stat">
          <div className="m3-stat-value">{score}</div>
          <div className="m3-stat-label">Puntos</div>
        </div>
        <div className="m3-stat">
          <div className={`m3-stat-value ${movesLeft <= 5 ? 'low-moves' : ''}`}>
            {movesLeft}
          </div>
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
        floatingScores={floatingScores}
        shakeBoard={shakeBoard}
        onSelectCell={handleCellSelect}
        onSwipeSwap={trySwap}
      />

      {gameOver ? (
        <div className="m3-footer">
          <p style={{ marginBottom: '0.65rem', fontWeight: 800, fontSize: '1.05rem' }}>
            ¡Partida terminada! Puntaje final: {score} pts
          </p>
          <button type="button" className="m3-restart-btn" onClick={resetGame}>
            Jugar otra vez
          </button>
        </div>
      ) : (
        <div className="m3-legend">
          <span>4 en línea = <strong>Gema Rayo</strong></span>
          <span>5 en línea = <strong>Esfera Arcoíris</strong></span>
        </div>
      )}
    </div>
  );
}
