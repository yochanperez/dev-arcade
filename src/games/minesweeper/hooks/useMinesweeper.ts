import { useCallback, useEffect, useState } from 'react';
import {
  BOARD_CONFIGS,
  checkWinCondition,
  createEmptyBoard,
  placeMines,
  revealCellRecursive,
  type BoardSizePreset,
  type Cell,
} from '../utils/minesweeperLogic';

export type GameStatus = 'idle' | 'playing' | 'won' | 'lost';

export function useMinesweeper() {
  const [preset, setPreset] = useState<BoardSizePreset>('small');
  const config = BOARD_CONFIGS[preset];

  const [board, setBoard] = useState<Cell[][]>(() =>
    createEmptyBoard(config.rows, config.cols)
  );
  const [status, setStatus] = useState<GameStatus>('idle');
  const [seconds, setSeconds] = useState(0);
  const [flagMode, setFlagMode] = useState(false);

  const resetGame = useCallback(
    (nextPreset: BoardSizePreset = preset) => {
      const nextConfig = BOARD_CONFIGS[nextPreset];
      setPreset(nextPreset);
      setBoard(createEmptyBoard(nextConfig.rows, nextConfig.cols));
      setStatus('idle');
      setSeconds(0);
    },
    [preset]
  );

  useEffect(() => {
    if (status !== 'playing') return;
    const interval = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(interval);
  }, [status]);

  const toggleFlag = useCallback(
    (row: number, col: number) => {
      if (status === 'won' || status === 'lost') return;
      if (board[row][col].isRevealed) return;

      setBoard((prev) =>
        prev.map((r, rIdx) =>
          r.map((cell, cIdx) =>
            rIdx === row && cIdx === col
              ? { ...cell, isFlagged: !cell.isFlagged }
              : cell
          )
        )
      );
    },
    [board, status]
  );

  const handleCellClick = useCallback(
    (row: number, col: number) => {
      if (status === 'won' || status === 'lost') return;

      if (flagMode) {
        toggleFlag(row, col);
        return;
      }

      const currentCell = board[row][col];
      if (currentCell.isRevealed || currentCell.isFlagged) return;

      let workingBoard = board;
      if (status === 'idle') {
        workingBoard = placeMines(board, config.mines, row, col);
        setStatus('playing');
      }

      if (workingBoard[row][col].isMine) {
        const revealedAll = workingBoard.map((r) =>
          r.map((c) => (c.isMine ? { ...c, isRevealed: true } : c))
        );
        setBoard(revealedAll);
        setStatus('lost');
        return;
      }

      const updatedBoard = revealCellRecursive(workingBoard, row, col);
      setBoard(updatedBoard);

      if (checkWinCondition(updatedBoard)) {
        setStatus('won');
      }
    },
    [board, config.mines, flagMode, status, toggleFlag]
  );

  const flagsUsed = board.flat().filter((c) => c.isFlagged).length;
  const remainingMines = config.mines - flagsUsed;

  return {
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
  };
}
