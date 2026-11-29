import { useCallback, useEffect, useState } from 'react';
import {
  areAdjacent,
  collapseAndRefill,
  createInitialBoard,
  findMatchedCoordinates,
  swapGems,
  type GemBoard,
  type Position,
} from '../utils/match3Logic';

const HIGH_SCORE_KEY = 'arcade_match3_highscore_v1';
const INITIAL_MOVES = 25;

function loadHighScore(): number {
  try {
    return Number(localStorage.getItem(HIGH_SCORE_KEY)) || 0;
  } catch {
    return 0;
  }
}

export function useMatch3Game() {
  const [board, setBoard] = useState<GemBoard>(() => createInitialBoard());
  const [selected, setSelected] = useState<Position | null>(null);
  const [matchedCells, setMatchedCells] = useState<Set<string>>(new Set());
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState<number>(() => loadHighScore());
  const [movesLeft, setMovesLeft] = useState(INITIAL_MOVES);
  const [combo, setCombo] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const gameOver = movesLeft <= 0 && !isAnimating;

  // Procesa reacciones en cadena (cascadas) cada vez que el tablero cambia
  useEffect(() => {
    const matches = findMatchedCoordinates(board);
    if (matches.size === 0) {
      setIsAnimating(false);
      setCombo(0);
      return;
    }

    setIsAnimating(true);
    setMatchedCells(matches);

    const timer = setTimeout(() => {
      setCombo((prevCombo) => {
        const nextCombo = prevCombo + 1;
        const gained = matches.size * 15 * nextCombo;

        setScore((prevScore) => {
          const updated = prevScore + gained;
          if (updated > highScore) {
            setHighScore(updated);
            localStorage.setItem(HIGH_SCORE_KEY, String(updated));
          }
          return updated;
        });

        return nextCombo;
      });

      setMatchedCells(new Set());
      setBoard((prevBoard) => collapseAndRefill(prevBoard, matches));
    }, 280);

    return () => clearTimeout(timer);
  }, [board, highScore]);

  const trySwap = useCallback(
    (from: Position, to: Position) => {
      if (isAnimating || movesLeft <= 0) return;
      if (!areAdjacent(from, to)) return;

      const swapped = swapGems(board, from, to);
      const matches = findMatchedCoordinates(swapped);

      setSelected(null);

      // Si el intercambio no forma al menos 3 iguales, no gasta movimiento
      if (matches.size === 0) return;

      setMovesLeft((m) => m - 1);
      setBoard(swapped);
    },
    [board, isAnimating, movesLeft]
  );

  const handleCellSelect = useCallback(
    (pos: Position) => {
      if (isAnimating || movesLeft <= 0) return;

      if (!selected) {
        setSelected(pos);
        return;
      }

      if (selected.row === pos.row && selected.col === pos.col) {
        setSelected(null);
        return;
      }

      if (areAdjacent(selected, pos)) {
        trySwap(selected, pos);
      } else {
        setSelected(pos);
      }
    },
    [isAnimating, movesLeft, selected, trySwap]
  );

  const resetGame = useCallback(() => {
    setBoard(createInitialBoard());
    setSelected(null);
    setMatchedCells(new Set());
    setScore(0);
    setMovesLeft(INITIAL_MOVES);
    setCombo(0);
    setIsAnimating(false);
  }, []);

  return {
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
  };
}
