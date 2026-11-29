import type { Cell } from '../utils/minesweeperLogic';

interface Props {
  board: Cell[][];
  onCellClick: (row: number, col: number) => void;
  onCellRightClick: (row: number, col: number) => void;
}

export function MinesweeperBoard({ board, onCellClick, onCellRightClick }: Props) {
  return (
    <div
      className="ms-board"
      style={{ gridTemplateColumns: `repeat(${board[0].length}, 1fr)` }}
    >
      {board.map((row) =>
        row.map((cell) => {
          const content = cell.isRevealed
            ? cell.isMine
              ? '💣'
              : cell.neighborMines > 0
              ? cell.neighborMines
              : ''
            : cell.isFlagged
            ? '🚩'
            : '';

          return (
            <button
              key={`${cell.row}-${cell.col}`}
              type="button"
              className={`ms-cell ${cell.isRevealed ? 'revealed' : 'hidden'} ${
                cell.isRevealed && cell.isMine ? 'mine' : ''
              } num-${cell.neighborMines}`}
              onClick={() => onCellClick(cell.row, cell.col)}
              onContextMenu={(e) => {
                e.preventDefault();
                onCellRightClick(cell.row, cell.col);
              }}
            >
              {content}
            </button>
          );
        })
      )}
    </div>
  );
}
