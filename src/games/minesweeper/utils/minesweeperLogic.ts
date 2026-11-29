export interface Cell {
  row: number;
  col: number;
  isMine: boolean;
  isRevealed: boolean;
  isFlagged: boolean;
  neighborMines: number;
}

export type BoardSizePreset = 'small' | 'medium' | 'large';

export const BOARD_CONFIGS: Record<
  BoardSizePreset,
  { label: string; rows: number; cols: number; mines: number }
> = {
  small: { label: '8×8 (10 minas)', rows: 8, cols: 8, mines: 10 },
  medium: { label: '12×12 (22 minas)', rows: 12, cols: 12, mines: 22 },
  large: { label: '16×16 (40 minas)', rows: 16, cols: 16, mines: 40 },
};

const DIRECTIONS = [
  [-1, -1], [-1, 0], [-1, 1],
  [0, -1],           [0, 1],
  [1, -1],  [1, 0],  [1, 1],
];

export function createEmptyBoard(rows: number, cols: number): Cell[][] {
  return Array.from({ length: rows }, (_, row) =>
    Array.from({ length: cols }, (__, col) => ({
      row,
      col,
      isMine: false,
      isRevealed: false,
      isFlagged: false,
      neighborMines: 0,
    }))
  );
}

export function placeMines(
  board: Cell[][],
  minesCount: number,
  safeRow: number,
  safeCol: number
): Cell[][] {
  const rows = board.length;
  const cols = board[0].length;
  const nextBoard = board.map((r) => r.map((c) => ({ ...c })));

  let placed = 0;
  while (placed < minesCount) {
    const r = Math.floor(Math.random() * rows);
    const c = Math.floor(Math.random() * cols);
    const isSafeZone = Math.abs(r - safeRow) <= 1 && Math.abs(c - safeCol) <= 1;

    if (!nextBoard[r][c].isMine && !isSafeZone) {
      nextBoard[r][c].isMine = true;
      placed++;
    }
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (nextBoard[r][c].isMine) continue;
      let count = 0;
      for (const [dr, dc] of DIRECTIONS) {
        const nr = r + dr;
        const nc = c + dc;
        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && nextBoard[nr][nc].isMine) {
          count++;
        }
      }
      nextBoard[r][c].neighborMines = count;
    }
  }

  return nextBoard;
}

export function revealCellRecursive(board: Cell[][], row: number, col: number): Cell[][] {
  const rows = board.length;
  const cols = board[0].length;
  const nextBoard = board.map((r) => r.map((c) => ({ ...c })));

  function flood(r: number, c: number) {
    if (r < 0 || r >= rows || c < 0 || c >= cols) return;
    const cell = nextBoard[r][c];
    if (cell.isRevealed || cell.isFlagged) return;

    cell.isRevealed = true;

    if (cell.neighborMines === 0 && !cell.isMine) {
      for (const [dr, dc] of DIRECTIONS) {
        flood(r + dr, c + dc);
      }
    }
  }

  flood(row, col);
  return nextBoard;
}

export function checkWinCondition(board: Cell[][]): boolean {
  for (const row of board) {
    for (const cell of row) {
      if (!cell.isMine && !cell.isRevealed) return false;
    }
  }
  return true;
}
