import { useCallback, useEffect, useRef, useState } from 'react';
import {
  analyzeBoardMatches,
  areAdjacent,
  collapseAndRefill,
  createInitialBoard,
  swapGems,
  type GemBoard,
  type Position,
} from '../utils/match3Logic';
import { match3Sound } from '../utils/soundEffects';

const HIGH_SCORE_KEY = 'arcade_match3_highscore_v2';
const INITIAL_MOVES = 25;

export interface FloatingScore {
  id: number;
  row: number;
  col: number;
  points: number;
  combo: number;
}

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
  const [shakeBoard, setShakeBoard] = useState(false);
  const [floatingScores, setFloatingScores] = useState<FloatingScore[]>([]);
  const [muted, setMuted] = useState(false);

  const lastMoveRef = useRef<[Position, Position] | undefined>(undefined);
  const floatIdRef = useRef(1);

  const gameOver = movesLeft <= 0 && !isAnimating;

  const addScore = useCallback((points: number) => {
    setScore((prev) => {
      const updated = prev + points;
      setHighScore((prevHigh) => {
        if (updated > prevHigh) {
          localStorage.setItem(HIGH_SCORE_KEY, String(updated));
          return updated;
        }
        return prevHigh;
      });
      return updated;
    });
  }, []);

  useEffect(() => {
    const analysis = analyzeBoardMatches(board, lastMoveRef.current);
    if (analysis.toClear.size === 0) {
      setIsAnimating(false);
      setCombo(0);
      lastMoveRef.current = undefined;
      return;
    }

    setIsAnimating(true);
    setMatchedCells(analysis.toClear);

    const nextCombo = combo + 1;
    const gained = analysis.toClear.size * 20 * nextCombo + analysis.spawns.length * 50;

    match3Sound.playMatch(nextCombo, analysis.triggeredSpecials || analysis.spawns.length > 0);

    if (nextCombo >= 2 || analysis.triggeredSpecials) {
      setShakeBoard(true);
      setTimeout(() => setShakeBoard(false), 320);
    }

    // Ubicar texto flotante de puntaje en el centro de la explosión
    const coords = Array.from(analysis.toClear).map((k) => k.split(',').map(Number));
    const avgRow = Math.round(coords.reduce((s, c) => s + c[0], 0) / coords.length);
    const avgCol = Math.round(coords.reduce((s, c) => s + c[1], 0) / coords.length);
    const fId = floatIdRef.current++;

    setFloatingScores((prev) => [
      ...prev,
      { id: fId, row: avgRow, col: avgCol, points: gained, combo: nextCombo },
    ]);
    setTimeout(() => {
      setFloatingScores((prev) => prev.filter((item) => item.id !== fId));
    }, 850);

    const timer = setTimeout(() => {
      setCombo(nextCombo);
      addScore(gained);
      setMatchedCells(new Set());
      lastMoveRef.current = undefined;
      setBoard((prevBoard) => collapseAndRefill(prevBoard, analysis.toClear, analysis.spawns));
    }, 310);

    return () => clearTimeout(timer);
  }, [board]); // eslint-disable-line react-hooks/exhaustive-deps

  const trySwap = useCallback(
    (from: Position, to: Position) => {
      if (isAnimating || movesLeft <= 0) return;
      if (!areAdjacent(from, to)) return;

      const tileA = board[from.row][from.col];
      const tileB = board[to.row][to.col];
      if (!tileA || !tileB) return;

      setSelected(null);

      // Caso especial: intercambiar una Esfera Arcoíris limpia todas las gemas del color vecino
      if (tileA.special === 'rainbow' || tileB.special === 'rainbow') {
        const targetColor = tileA.special === 'rainbow' ? tileB.color : tileA.color;
        const toClear = new Set<string>([`${from.row},${from.col}`, `${to.row},${to.col}`]);

        for (let r = 0; r < board.length; r++) {
          for (let c = 0; c < board[0].length; c++) {
            if (board[r][c]?.color === targetColor) {
              toClear.add(`${r},${c}`);
            }
          }
        }

        setIsAnimating(true);
        setMovesLeft((m) => m - 1);
        setMatchedCells(toClear);
        setShakeBoard(true);
        match3Sound.playMatch(3, true);
        addScore(toClear.size * 30);

        setTimeout(() => {
          setShakeBoard(false);
          setMatchedCells(new Set());
          setBoard((prev) => collapseAndRefill(prev, toClear, []));
        }, 340);
        return;
      }

      const swapped = swapGems(board, from, to);
      const check = analyzeBoardMatches(swapped, [from, to]);

      if (check.toClear.size === 0) {
        match3Sound.playInvalidSwap();
        return;
      }

      lastMoveRef.current = [from, to];
      setMovesLeft((m) => m - 1);
      setBoard(swapped);
    },
    [addScore, board, isAnimating, movesLeft]
  );

  const handleCellSelect = useCallback(
    (pos: Position) => {
      if (isAnimating || movesLeft <= 0) return;

      if (!selected) {
        match3Sound.playSelect();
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
        match3Sound.playSelect();
        setSelected(pos);
      }
    },
    [isAnimating, movesLeft, selected, trySwap]
  );

  const toggleMute = useCallback(() => {
    setMuted((prev) => {
      match3Sound.muted = !prev;
      return !prev;
    });
  }, []);

  const resetGame = useCallback(() => {
    setBoard(createInitialBoard());
    setSelected(null);
    setMatchedCells(new Set());
    setFloatingScores([]);
    setScore(0);
    setMovesLeft(INITIAL_MOVES);
    setCombo(0);
    setIsAnimating(false);
  }, []);

  return {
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
  };
}
