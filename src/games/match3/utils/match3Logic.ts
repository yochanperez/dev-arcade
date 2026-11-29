export const BOARD_SIZE = 8;

export const GEM_COLORS = ['ruby', 'amber', 'emerald', 'sapphire', 'amethyst', 'gold'] as const;
export type GemColor = (typeof GEM_COLORS)[number];
export type SpecialType = 'none' | 'row' | 'col' | 'rainbow';

export interface GemTile {
  id: string;
  color: GemColor;
  special: SpecialType;
  isNew?: boolean;
}

export interface Position {
  row: number;
  col: number;
}

export type GemBoard = (GemTile | null)[][];

let uidCounter = 1;
function nextId(): string {
  return `gem_${uidCounter++}_${Math.random().toString(36).slice(2, 6)}`;
}

function randomColor(): GemColor {
  return GEM_COLORS[Math.floor(Math.random() * GEM_COLORS.length)];
}

export function createTile(color?: GemColor, special: SpecialType = 'none', isNew = false): GemTile {
  return {
    id: nextId(),
    color: color ?? randomColor(),
    special,
    isNew,
  };
}

export function createInitialBoard(): GemBoard {
  const board: GemBoard = Array.from({ length: BOARD_SIZE }, () =>
    Array.from({ length: BOARD_SIZE }, () => null)
  );

  for (let r = 0; r < BOARD_SIZE; r++) {
    for (let c = 0; c < BOARD_SIZE; c++) {
      let color = randomColor();
      while (
        (c >= 2 && board[r][c - 1]?.color === color && board[r][c - 2]?.color === color) ||
        (r >= 2 && board[r - 1][c]?.color === color && board[r - 2][c]?.color === color)
      ) {
        color = randomColor();
      }
      board[r][c] = createTile(color, 'none', false);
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

export interface MatchAnalysis {
  toClear: Set<string>;
  spawns: { pos: Position; color: GemColor; special: SpecialType }[];
  triggeredSpecials: boolean;
}

export function analyzeBoardMatches(board: GemBoard, lastMove?: [Position, Position]): MatchAnalysis {
  const toClear = new Set<string>();
  const spawns: { pos: Position; color: GemColor; special: SpecialType }[] = [];
  let triggeredSpecials = false;

  const isPreferredSpawn = (r: number, c: number) =>
    lastMove?.some((p) => p.row === r && p.col === c) ?? false;

  // Líneas horizontales
  for (let r = 0; r < BOARD_SIZE; r++) {
    let run = 1;
    for (let c = 1; c <= BOARD_SIZE; c++) {
      const curr = c < BOARD_SIZE ? board[r][c] : null;
      const prev = board[r][c - 1];
      if (curr && prev && curr.color === prev.color) {
        run++;
      } else {
        if (prev && run >= 3) {
          const startC = c - run;
          for (let k = startC; k < c; k++) toClear.add(`${r},${k}`);

          if (run >= 4) {
            let spawnCol = startC + Math.floor(run / 2);
            for (let k = startC; k < c; k++) {
              if (isPreferredSpawn(r, k)) spawnCol = k;
            }
            spawns.push({
              pos: { row: r, col: spawnCol },
              color: prev.color,
              special: run >= 5 ? 'rainbow' : 'row',
            });
          }
        }
        run = 1;
      }
    }
  }

  // Líneas verticales
  for (let c = 0; c < BOARD_SIZE; c++) {
    let run = 1;
    for (let r = 1; r <= BOARD_SIZE; r++) {
      const curr = r < BOARD_SIZE ? board[r][c] : null;
      const prev = board[r - 1][c];
      if (curr && prev && curr.color === prev.color) {
        run++;
      } else {
        if (prev && run >= 3) {
          const startR = r - run;
          for (let k = startR; k < r; k++) toClear.add(`${k},${c}`);

          if (run >= 4) {
            let spawnRow = startR + Math.floor(run / 2);
            for (let k = startR; k < r; k++) {
              if (isPreferredSpawn(k, c)) spawnRow = k;
            }
            spawns.push({
              pos: { row: spawnRow, col: c },
              color: prev.color,
              special: run >= 5 ? 'rainbow' : 'col',
            });
          }
        }
        run = 1;
      }
    }
  }

  // Expansión en cadena si alguna gema eliminada tenía un poder especial
  let addedMore = true;
  while (addedMore) {
    addedMore = false;
    for (const key of Array.from(toClear)) {
      const [r, c] = key.split(',').map(Number);
      const tile = board[r]?.[c];
      if (!tile || tile.special === 'none') continue;

      if (tile.special === 'row') {
        triggeredSpecials = true;
        for (let col = 0; col < BOARD_SIZE; col++) {
          if (!toClear.has(`${r},${col}`)) {
            toClear.add(`${r},${col}`);
            addedMore = true;
          }
        }
      } else if (tile.special === 'col') {
        triggeredSpecials = true;
        for (let row = 0; row < BOARD_SIZE; row++) {
          if (!toClear.has(`${row},${c}`)) {
            toClear.add(`${row},${c}`);
            addedMore = true;
          }
        }
      } else if (tile.special === 'rainbow') {
        triggeredSpecials = true;
        for (let row = 0; row < BOARD_SIZE; row++) {
          for (let col = 0; col < BOARD_SIZE; col++) {
            if (board[row][col]?.color === tile.color && !toClear.has(`${row},${col}`)) {
              toClear.add(`${row},${col}`);
              addedMore = true;
            }
          }
        }
      }
    }
  }

  return { toClear, spawns, triggeredSpecials };
}

export function collapseAndRefill(
  board: GemBoard,
  toClear: Set<string>,
  spawns: { pos: Position; color: GemColor; special: SpecialType }[]
): GemBoard {
  const working: GemBoard = board.map((row) => row.map((tile) => (tile ? { ...tile, isNew: false } : null)));

  // Limpiar gemas explotadas
  for (const key of toClear) {
    const [r, c] = key.split(',').map(Number);
    working[r][c] = null;
  }

  // Colocar gemas especiales recién creadas antes de aplicar gravedad
  for (const sp of spawns) {
    working[sp.pos.row][sp.pos.col] = createTile(sp.color, sp.special, false);
  }

  const next: GemBoard = Array.from({ length: BOARD_SIZE }, () =>
    Array.from({ length: BOARD_SIZE }, () => null)
  );

  for (let c = 0; c < BOARD_SIZE; c++) {
    const survivors: GemTile[] = [];
    for (let r = 0; r < BOARD_SIZE; r++) {
      const tile = working[r][c];
      if (tile) survivors.push(tile);
    }

    const missing = BOARD_SIZE - survivors.length;
    const incoming = Array.from({ length: missing }, () => createTile(undefined, 'none', true));
    const colStack = [...incoming, ...survivors];

    for (let r = 0; r < BOARD_SIZE; r++) {
      next[r][c] = colStack[r];
    }
  }

  return next;
}
