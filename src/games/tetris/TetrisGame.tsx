import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { tetrisAudio } from './utils/tetrisAudio';
import {
  clearCompletedLines,
  COLS,
  createEmptyBoard,
  getGhostY,
  isValidPosition,
  mergePiece,
  randomTetrominoKey,
  rotateMatrixCW,
  ROWS,
  spawnPiece,
  TETROMINOES,
  type ActivePiece,
  type BoardGrid,
  type TetrominoKey,
} from './utils/tetrisLogic';
import './TetrisGame.css';

const HIGH_SCORE_KEY = 'arcade_tetris_highscore_v1';
const LINE_POINTS = [0, 100, 300, 500, 800];

function loadHighScore(): number {
  try {
    return Number(localStorage.getItem(HIGH_SCORE_KEY)) || 0;
  } catch {
    return 0;
  }
}

export default function TetrisGame() {
  const [board, setBoard] = useState<BoardGrid>(() => createEmptyBoard());
  const [piece, setPiece] = useState<ActivePiece>(() => spawnPiece(randomTetrominoKey()));
  const [nextKey, setNextKey] = useState<TetrominoKey>(() => randomTetrominoKey());
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState<number>(() => loadHighScore());
  const [lines, setLines] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [muted, setMuted] = useState(() => tetrisAudio.isMuted);

  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const level = Math.floor(lines / 10) + 1;

  useEffect(() => () => tetrisAudio.stopMusic(), []);

  useEffect(() => {
    if (isPaused || gameOver) tetrisAudio.stopMusic();
    else if (!tetrisAudio.isMuted) tetrisAudio.startMusic();
  }, [isPaused, gameOver]);

  const addPoints = useCallback((pts: number) => {
    setScore((prev) => {
      const updated = prev + pts;
      setHighScore((prevBest) => {
        if (updated > prevBest) {
          localStorage.setItem(HIGH_SCORE_KEY, String(updated));
          return updated;
        }
        return prevBest;
      });
      return updated;
    });
  }, []);

  const lockAndSpawn = useCallback(
    (pieceToLock: ActivePiece) => {
      const merged = mergePiece(board, pieceToLock);
      const { nextBoard, cleared } = clearCompletedLines(merged);

      if (cleared > 0) {
        tetrisAudio.playLineClear(cleared);
        setLines((l) => l + cleared);
        addPoints(LINE_POINTS[cleared] * level);
      } else {
        tetrisAudio.playDrop();
      }

      setBoard(nextBoard);
      const incoming = spawnPiece(nextKey);
      setNextKey(randomTetrominoKey());

      if (!isValidPosition(nextBoard, incoming.matrix, incoming.x, incoming.y)) {
        tetrisAudio.playGameOver();
        setGameOver(true);
      } else {
        setPiece(incoming);
      }
    },
    [addPoints, board, level, nextKey]
  );

  const moveHorizontal = useCallback(
    (dx: number) => {
      if (isPaused || gameOver) return;
      if (!tetrisAudio.isMuted) tetrisAudio.startMusic();
      setPiece((curr) => {
        if (isValidPosition(board, curr.matrix, curr.x + dx, curr.y)) {
          tetrisAudio.playMove();
          return { ...curr, x: curr.x + dx };
        }
        return curr;
      });
    },
    [board, gameOver, isPaused]
  );

  const rotatePiece = useCallback(() => {
    if (isPaused || gameOver) return;
    if (!tetrisAudio.isMuted) tetrisAudio.startMusic();
    setPiece((curr) => {
      const rotated = rotateMatrixCW(curr.matrix);
      const kicks = [0, -1, 1, -2, 2];
      for (const offset of kicks) {
        if (isValidPosition(board, rotated, curr.x + offset, curr.y)) {
          tetrisAudio.playRotate();
          return { ...curr, matrix: rotated, x: curr.x + offset };
        }
      }
      return curr;
    });
  }, [board, gameOver, isPaused]);

  const softDrop = useCallback(() => {
    if (isPaused || gameOver) return;
    if (!tetrisAudio.isMuted) tetrisAudio.startMusic();
    if (isValidPosition(board, piece.matrix, piece.x, piece.y + 1)) {
      setPiece((curr) => ({ ...curr, y: curr.y + 1 }));
    } else {
      lockAndSpawn(piece);
    }
  }, [board, gameOver, isPaused, lockAndSpawn, piece]);

  const hardDrop = useCallback(() => {
    if (isPaused || gameOver) return;
    if (!tetrisAudio.isMuted) tetrisAudio.startMusic();
    const targetY = getGhostY(board, piece);
    addPoints((targetY - piece.y) * 2);
    lockAndSpawn({ ...piece, y: targetY });
  }, [addPoints, board, gameOver, isPaused, lockAndSpawn, piece]);

  // Gravedad automática
  useEffect(() => {
    if (isPaused || gameOver) return;
    const intervalMs = Math.max(110, 720 - (level - 1) * 55);
    const timer = setInterval(softDrop, intervalMs);
    return () => clearInterval(timer);
  }, [gameOver, isPaused, level, softDrop]);

  // Controles de teclado
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if (['arrowleft', 'arrowright', 'arrowdown', 'arrowup', ' '].includes(k)) {
        e.preventDefault();
      }
      if (k === 'arrowleft' || k === 'a') moveHorizontal(-1);
      else if (k === 'arrowright' || k === 'd') moveHorizontal(1);
      else if (k === 'arrowup' || k === 'w') rotatePiece();
      else if (k === 'arrowdown' || k === 's') softDrop();
      else if (k === ' ') hardDrop();
      else if (k === 'p' && !gameOver) setIsPaused((p) => !p);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [gameOver, hardDrop, moveHorizontal, rotatePiece, softDrop]);

  const resetGame = () => {
    setBoard(createEmptyBoard());
    setPiece(spawnPiece(randomTetrominoKey()));
    setNextKey(randomTetrominoKey());
    setScore(0);
    setLines(0);
    setIsPaused(false);
    setGameOver(false);
    if (!tetrisAudio.isMuted) tetrisAudio.startMusic();
  };

  // Combinar tablero fijo + sombra fantasma + pieza activa para renderizado
  const renderedCells = useMemo(() => {
    const ghostY = getGhostY(board, piece);
    const display: { color: string | null; ghost: boolean }[][] = board.map((row) =>
      row.map((cell) => ({ color: cell, ghost: false }))
    );

    if (!gameOver) {
      for (let r = 0; r < piece.matrix.length; r++) {
        for (let c = 0; c < piece.matrix[r].length; c++) {
          if (!piece.matrix[r][c]) continue;
          const gy = ghostY + r;
          const gx = piece.x + c;
          if (gy >= 0 && gy < ROWS && gx >= 0 && gx < COLS && !display[gy][gx].color) {
            display[gy][gx].ghost = true;
          }
        }
      }

      for (let r = 0; r < piece.matrix.length; r++) {
        for (let c = 0; c < piece.matrix[r].length; c++) {
          if (!piece.matrix[r][c]) continue;
          const py = piece.y + r;
          const px = piece.x + c;
          if (py >= 0 && py < ROWS && px >= 0 && px < COLS) {
            display[py][px] = { color: piece.color, ghost: false };
          }
        }
      }
    }
    return display;
  }, [board, gameOver, piece]);

  const nextDef = TETROMINOES[nextKey];

  return (
    <div className="tetris-page">
      <header className="tetris-topbar">
        <Link to="/" className="tetris-back-btn">← Canales</Link>
        <h1 style={{ fontSize: '1.3rem', letterSpacing: '0.04em' }}>NEON BLOCKS</h1>
        <div style={{ display: 'flex', gap: '0.4rem' }}>
          <button
            type="button"
            className="tetris-icon-btn"
            onClick={() => !gameOver && setIsPaused((p) => !p)}
            title="Pausa"
          >
            {isPaused ? '▶' : '⏸'}
          </button>
          <button
            type="button"
            className="tetris-icon-btn"
            onClick={() => setMuted(tetrisAudio.toggleMute())}
            title="Audio"
          >
            {muted ? '🔇' : '🔊'}
          </button>
        </div>
      </header>

      <div className="tetris-stage">
        <div
          className="tetris-board-wrap"
          onTouchStart={(e) => {
            const t = e.touches[0];
            touchStartRef.current = { x: t.clientX, y: t.clientY };
          }}
          onTouchEnd={(e) => {
            if (!touchStartRef.current) return;
            const t = e.changedTouches[0];
            const dx = t.clientX - touchStartRef.current.x;
            const dy = t.clientY - touchStartRef.current.y;
            touchStartRef.current = null;

            if (Math.abs(dx) < 14 && Math.abs(dy) < 14) {
              rotatePiece();
              return;
            }
            if (Math.abs(dx) > Math.abs(dy)) {
              moveHorizontal(dx > 0 ? 1 : -1);
            } else if (dy > 24) {
              softDrop();
            }
          }}
        >
          <div className="tetris-grid">
            {renderedCells.map((row, rIdx) =>
              row.map((cell, cIdx) => (
                <div
                  key={`${rIdx}-${cIdx}`}
                  className={`tetris-cell ${cell.color ? 'is-filled' : ''} ${cell.ghost ? 'is-ghost' : ''}`}
                  style={cell.color ? { backgroundColor: cell.color } : undefined}
                />
              ))
            )}
          </div>

          {(isPaused || gameOver) && (
            <div className="tetris-overlay">
              <h2 style={{ fontSize: '1.35rem', color: gameOver ? '#fb7185' : '#22d3ee' }}>
                {gameOver ? '¡Tablero lleno!' : 'En pausa'}
              </h2>
              <p style={{ fontSize: '0.88rem', color: '#cbd5e1' }}>
                {gameOver ? `Puntaje: ${score} pts` : 'Toca reanudar para continuar'}
              </p>
              <button
                type="button"
                className="tetris-restart-btn"
                onClick={gameOver ? resetGame : () => setIsPaused(false)}
              >
                {gameOver ? 'Jugar otra vez' : 'Reanudar'}
              </button>
            </div>
          )}
        </div>

        <aside className="tetris-side">
          <div className="tetris-card">
            <div className="tetris-card-label">Siguiente</div>
            <div className="tetris-next-grid">
              {Array.from({ length: 4 }, (_, r) =>
                Array.from({ length: 4 }, (_, c) => {
                  const active = nextDef.matrix[r]?.[c] === 1;
                  return (
                    <div
                      key={`${r}-${c}`}
                      className="tetris-next-cell"
                      style={active ? { backgroundColor: nextDef.color } : undefined}
                    />
                  );
                })
              )}
            </div>
          </div>

          <div className="tetris-card">
            <div className="tetris-card-label">Puntos</div>
            <div className="tetris-card-value">{score}</div>
          </div>

          <div className="tetris-card">
            <div className="tetris-card-label">Récord</div>
            <div className="tetris-card-value" style={{ color: '#38bdf8' }}>{highScore}</div>
          </div>

          <div className="tetris-card">
            <div className="tetris-card-label">Nivel · Líneas</div>
            <div className="tetris-card-value" style={{ color: '#c084fc', fontSize: '0.95rem' }}>
              Nv.{level} · {lines}
            </div>
          </div>
        </aside>
      </div>

      <div className="tetris-controls">
        <button type="button" className="tetris-pad-btn" onClick={() => moveHorizontal(-1)} title="Izquierda">
          ◄
        </button>
        <button type="button" className="tetris-pad-btn" onClick={softDrop} title="Bajar">
          ▼
        </button>
        <button type="button" className="tetris-pad-btn accent" onClick={rotatePiece} title="Rotar">
          ↻
        </button>
        <button type="button" className="tetris-pad-btn accent" onClick={hardDrop} title="Caída rápida">
          ⤓
        </button>
        <button type="button" className="tetris-pad-btn" onClick={() => moveHorizontal(1)} title="Derecha">
          ►
        </button>
      </div>
    </div>
  );
}
