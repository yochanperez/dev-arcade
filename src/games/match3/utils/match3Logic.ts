export const BOARD_SIZE = 8;

export const GEM_TYPES = ['💎', '🔥', '⚡', '🍀', '🔮', '⭐'] as const;
export type GemType = (typeof GEM_TYPES)[number];

export interface Position {
  row: number;
  col: number;
}

export type GemBoard = (GemType | null)[][];

function getRandomGem(): GemType {
  return GEM_TYPES[Math.floor(Math.random() * GEM_TYPES.length)];
}

/**
 * Crea un tablero 8×8 inicial sin combinaciones de 3 ya formadas.
 */
export function createInitialBoard(): GemBoard {
  const board: GemBoard = Array.from({ length: BOARD_SIZE }, () =>
    Array.from({ length: BOARD_SIZE }, () => null)
  );

  for (let r = 0; r < BOARD_SIZE; r++) {
    for (let c = 0; c < BOARD_SIZE; c++) {
      let candidate = getRandomGem();
      while (
        (c >= 2 && board[r][c - 1] === candidate && board[r][c - 2] === candidate) ||
        (r >= 2 && board[r - 1][c] === candidate && board[r - 2][c] === candidate)
      ) {
        candidate = getRandomGem();
      }
      board[r][c] = candidate;
    }
  }

  return board;
}

export function areAdjacent(a: Position, b: Position): boolean {
  return Math.abs(a.row - b.row) + Math.abs(a.col - b.col) === 1;
}

export function swapGems(board: GemBoard, a: Position, b: Position): GemBoard {
  const next = board.map((row) => [...row]);
  const temp = next[a.row][a.col];
  next[a.row][a.col] = next[b.row][b.col];
  next[b.row][b.col] = temp;
  return next;
}

/**
 * Encuentra todas las coordenadas que forman líneas de 3 o más (incluye formas en L y T).
 */
export function findMatchedCoordinates(board: GemBoard): Set<string> {
  const matched = new Set<string>();

  // Escaneo horizontal
  for (let r = 0; r < BOARD_SIZE; r++) {
    let runLength = 1;
    for (let c = 1; c <= BOARD_SIZE; c++) {
      const current = c < BOARD_SIZE ? board[r][c] : null;
      const prev = board[r][c - 1];
      if (current && current === prev) {
        runLength++;
      } else {
        if (prev && runLength >= 3) {
          for (let k = c - runLength; k < c; k++) {
            matched.add(`${r},${k}`);
          }
        }
        runLength = 1;
      }
    }
  }

  // Escaneo vertical
  for (let c = 0; c < BOARD_SIZE; c++) {
    let runLength = 1;
    for (let r = 1; r <= BOARD_SIZE; r++) {
      const current = r < BOARD_SIZE ? board[r][c] : null;
      const prev = board[r - 1][c];
      if (current && current === prev) {
        runLength++;
      } else {
        if (prev && runLength >= 3) {
          for (let k = r - runLength; k < r; k++) {
            matched.add(`${k},${c}`);
          }
        }
        runLength = 1;
      }
    }
  }

  return matched;
}

/**
 * Elimina las gemas combinadas, aplica gravedad hacia abajo y rellena arriba.
 */
export function collapseAndRefill(board: GemBoard, matched: Set<string>): GemBoard {
  const next: GemBoard = Array.from({ length: BOARD_SIZE }, () =>
    Array.from({ length: BOARD_SIZE }, () => null)
  );

  for (let c = 0; c < BOARD_SIZE; c++) {
    const survivors: GemType[] = [];
    for (let r = 0; r < BOARD_SIZE; r++) {
      const gem = board[r][c];
      if (gem && !matched.has(`${r},${c}`)) {
        survivors.push(gem);
      }
    }

    const missingCount = BOARD_SIZE - survivors.length;
    const newGems = Array.from({ length: missingCount }, () => getRandomGem());
    const fullColumn = [...newGems, ...survivors];

    for (let r = 0; r < BOARD_SIZE; r++) {
      next[r][c] = fullColumn[r];
    }
  }

  return next;
}
