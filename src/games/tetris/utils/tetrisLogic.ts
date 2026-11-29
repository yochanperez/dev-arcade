export const COLS = 10;
export const ROWS = 20;

export type TetrominoKey = 'I' | 'J' | 'L' | 'O' | 'S' | 'T' | 'Z';

export interface ActivePiece {
  key: TetrominoKey;
  matrix: number[][];
  color: string;
  x: number;
  y: number;
}

export const TETROMINOES: Record<TetrominoKey, { matrix: number[][]; color: string }> = {
  I: {
    color: '#22d3ee',
    matrix: [
      [0, 0, 0, 0],
      [1, 1, 1, 1],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ],
  },
  J: {
    color: '#3b82f6',
    matrix: [
      [1, 0, 0],
      [1, 1, 1],
      [0, 0, 0],
    ],
  },
  L: {
    color: '#f97316',
    matrix: [
      [0, 0, 1],
      [1, 1, 1],
      [0, 0, 0],
    ],
  },
  O: {
    color: '#facc15',
    matrix: [
      [1, 1],
      [1, 1],
    ],
  },
  S: {
    color: '#22c55e',
    matrix: [
      [0, 1, 1],
      [1, 1, 0],
      [0, 0, 0],
    ],
  },
  T: {
    color: '#a855f7',
    matrix: [
      [0, 1, 0],
      [1, 1, 1],
      [0, 0, 0],
    ],
  },
  Z: {
    color: '#f43f5e',
    matrix: [
      [1, 1, 0],
      [0, 1, 1],
      [0, 0, 0],
    ],
  },
};

export type BoardGrid = (string | null)[][];

export function createEmptyBoard(): BoardGrid {
  return Array.from({ length: ROWS }, () => Array.from({ length: COLS }, () => null));
}

export function randomTetrominoKey(): TetrominoKey {
  const keys = Object.keys(TETROMINOES) as TetrominoKey[];
  return keys[Math.floor(Math.random() * keys.length)];
}

export function spawnPiece(key: TetrominoKey): ActivePiece {
  const def = TETROMINOES[key];
  const matrix = def.matrix.map((row) => [...row]);
  return {
    key,
    matrix,
    color: def.color,
    x: Math.floor((COLS - matrix[0].length) / 2),
    y: 0,
  };
}

export function rotateMatrixCW(matrix: number[][]): number[][] {
  const N = matrix.length;
  return Array.from({ length: N }, (_, r) =>
    Array.from({ length: N }, (_, c) => matrix[N - 1 - c][r])
  );
}

export function isValidPosition(
  board: BoardGrid,
  matrix: number[][],
  offsetX: number,
  offsetY: number
): boolean {
  for (let r = 0; r < matrix.length; r++) {
    for (let c = 0; c < matrix[r].length; c++) {
      if (!matrix[r][c]) continue;
      const newX = offsetX + c;
      const newY = offsetY + r;
      if (newX < 0 || newX >= COLS || newY >= ROWS) return false;
      if (newY >= 0 && board[newY][newX] !== null) return false;
    }
  }
  return true;
}

export function getGhostY(board: BoardGrid, piece: ActivePiece): number {
  let ghostY = piece.y;
  while (isValidPosition(board, piece.matrix, piece.x, ghostY + 1)) {
    ghostY++;
  }
  return ghostY;
}

export function mergePiece(board: BoardGrid, piece: ActivePiece): BoardGrid {
  const next = board.map((row) => [...row]);
  for (let r = 0; r < piece.matrix.length; r++) {
    for (let c = 0; c < piece.matrix[r].length; c++) {
      if (!piece.matrix[r][c]) continue;
      const by = piece.y + r;
      const bx = piece.x + c;
      if (by >= 0 && by < ROWS && bx >= 0 && bx < COLS) {
        next[by][bx] = piece.color;
      }
    }
  }
  return next;
}

export function clearCompletedLines(board: BoardGrid): { nextBoard: BoardGrid; cleared: number } {
  const remaining = board.filter((row) => row.some((cell) => cell === null));
  const cleared = ROWS - remaining.length;
  const newRows = Array.from({ length: cleared }, () => Array.from({ length: COLS }, () => null));
  return {
    nextBoard: [...newRows, ...remaining],
    cleared,
  };
}
