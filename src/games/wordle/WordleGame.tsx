import { Link } from 'react-router-dom';
import { WordleBoard } from './components/WordleBoard';
import { WordleKeyboard } from './components/WordleKeyboard';
import { WordleStatsBar } from './components/WordleStatsBar';
import { useWordleGame } from './hooks/useWordleGame';
import './WordleGame.css';

export default function WordleGame() {
  const {
    target,
    loading,
    guesses,
    currentGuess,
    gameOver,
    won,
    message,
    shakeRow,
    stats,
    keyStatuses,
    handleKeyInput,
    startNewRound,
  } = useWordleGame();

  return (
    <div className="wordle-page">
      <header className="wordle-header">
        <Link to="/" className="wordle-back-btn">
          ← Canales
        </Link>
        <h1 style={{ fontSize: '1.35rem', letterSpacing: '0.04em' }}>WORDLE CLÁSICO</h1>
        <span style={{ fontSize: '0.85rem', color: '#94a3b8' }}>{guesses.length}/6</span>
      </header>

      <WordleStatsBar stats={stats} />

      <div className="wordle-toast">
        {loading ? (
          <span className="wordle-toast-badge">Buscando palabra...</span>
        ) : (
          message && <span className="wordle-toast-badge">{message}</span>
        )}
      </div>

      <WordleBoard
        guesses={guesses}
        currentGuess={currentGuess}
        gameOver={gameOver}
        loading={loading}
        shakeRow={shakeRow}
      />

      {gameOver ? (
        <div style={{ textAlign: 'center' }}>
          <p style={{ marginBottom: '0.75rem', color: '#cbd5e1' }}>
            {won ? '¿Listo para otra palabra?' : `La palabra correcta era ${target}`}
          </p>
          <button className="wordle-restart-btn" onClick={startNewRound}>
            Jugar otra vez
          </button>
        </div>
      ) : (
        <WordleKeyboard
          keyStatuses={keyStatuses}
          disabled={loading}
          onKeyPress={handleKeyInput}
        />
      )}
    </div>
  );
}
