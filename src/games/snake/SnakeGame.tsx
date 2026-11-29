import { Link } from 'react-router-dom';
import { SnakeCanvas } from './components/SnakeCanvas';
import { SnakeControls } from './components/SnakeControls';
import { useSnakeGame } from './hooks/useSnakeGame';
import './SnakeGame.css';

export default function SnakeGame() {
  const {
    snake,
    food,
    score,
    highScore,
    isPaused,
    gameOver,
    setIsPaused,
    changeDirection,
    resetGame,
  } = useSnakeGame();

  return (
    <div className="snake-page">
      <header className="snake-topbar">
        <Link to="/" className="snake-back-btn">
          ← Canales
        </Link>
        <h1 style={{ fontSize: '1.35rem', letterSpacing: '0.04em' }}>NEON SNAKE</h1>
        <span style={{ fontSize: '0.85rem', color: '#67e8f9' }}>Arcade</span>
      </header>

      <div className="snake-scoreboard">
        <div className="snake-score-item">
          <div className="snake-score-value">{score}</div>
          <div className="snake-score-label">Puntos</div>
        </div>
        <div className="snake-score-item">
          <div className="snake-score-value">{highScore}</div>
          <div className="snake-score-label">Récord</div>
        </div>
      </div>

      <div className="snake-canvas-wrap">
        <SnakeCanvas
          snake={snake}
          food={food}
          onSwipeDirection={changeDirection}
        />

        {(isPaused || gameOver) && (
          <div className="snake-overlay">
            <h2 style={{ fontSize: '1.5rem', color: gameOver ? '#fb7185' : '#67e8f9' }}>
              {gameOver ? '¡Fin de la partida!' : 'Juego en pausa'}
            </h2>
            <p style={{ color: '#cbd5e1', fontSize: '0.92rem' }}>
              {gameOver
                ? `Puntaje final: ${score} pts`
                : 'Presiona reanudar o barra espaciadora'}
            </p>
          </div>
        )}
      </div>

      <SnakeControls
        isPaused={isPaused}
        gameOver={gameOver}
        onDirection={changeDirection}
        onTogglePause={() => setIsPaused((p) => !p)}
        onReset={resetGame}
      />
    </div>
  );
}
