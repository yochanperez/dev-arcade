import { useRef } from 'react';
import type { FloatingScore } from '../hooks/useMatch3Game';
import { BOARD_SIZE, type GemBoard, type Position } from '../utils/match3Logic';
import { GemGraphic } from './GemGraphic';

interface Props {
  board: GemBoard;
  selected: Position | null;
  matchedCells: Set<string>;
  floatingScores: FloatingScore[];
  shakeBoard: boolean;
  onSelectCell: (pos: Position) => void;
  onSwipeSwap: (from: Position, to: Position) => void;
}

export function Match3Board({
  board,
  selected,
  matchedCells,
  floatingScores,
  shakeBoard,
  onSelectCell,
  onSwipeSwap,
}: Props) {
  const touchOriginRef = useRef<{ pos: Position; x: number; y: number } | null>(null);

  return (
    <div className={`m3-board-container ${shakeBoard ? 'm3-shake' : ''}`}>
      <div className="m3-board">
        {board.map((row, rIdx) =>
          row.map((tile, cIdx) => {
            const isSelected = selected?.row === rIdx && selected?.col === cIdx;
            const isMatched = matchedCells.has(`${rIdx},${cIdx}`);
            const isCheckerDark = (rIdx + cIdx) % 2 === 1;

            return (
              <button
                key={tile ? tile.id : `${rIdx}-${cIdx}`}
                type="button"
                className={`m3-cell ${isCheckerDark ? 'checker-dark' : 'checker-light'} ${
                  isSelected ? 'is-selected' : ''
                } ${isMatched ? 'is-matched' : ''} ${tile?.isNew ? 'gem-drop' : ''}`}
                onClick={() => onSelectCell({ row: rIdx, col: cIdx })}
                onTouchStart={(e) => {
                  const t = e.touches[0];
                  touchOriginRef.current = {
                    pos: { row: rIdx, col: cIdx },
                    x: t.clientX,
                    y: t.clientY,
                  };
                }}
                onTouchEnd={(e) => {
                  if (!touchOriginRef.current) return;
                  const t = e.changedTouches[0];
                  const dx = t.clientX - touchOriginRef.current.x;
                  const dy = t.clientY - touchOriginRef.current.y;

                  if (Math.abs(dx) < 16 && Math.abs(dy) < 16) {
                    touchOriginRef.current = null;
                    return;
                  }

                  const { pos } = touchOriginRef.current;
                  let target: Position | null = null;

                  if (Math.abs(dx) > Math.abs(dy)) {
                    const nextCol = pos.col + (dx > 0 ? 1 : -1);
                    if (nextCol >= 0 && nextCol < BOARD_SIZE) {
                      target = { row: pos.row, col: nextCol };
                    }
                  } else {
                    const nextRow = pos.row + (dy > 0 ? 1 : -1);
                    if (nextRow >= 0 && nextRow < BOARD_SIZE) {
                      target = { row: nextRow, col: pos.col };
                    }
                  }

                  if (target) onSwipeSwap(pos, target);
                  touchOriginRef.current = null;
                }}
              >
                {tile && <GemGraphic color={tile.color} special={tile.special} />}
                {isMatched && <span className="m3-burst-ring" />}
              </button>
            );
          })
        )}
      </div>

      {/* Puntos flotantes animados */}
      {floatingScores.map((item) => (
        <div
          key={item.id}
          className="m3-floating-score"
          style={{
            top: `${(item.row / BOARD_SIZE) * 100 + 5}%`,
            left: `${(item.col / BOARD_SIZE) * 100 + 6}%`,
          }}
        >
          +{item.points}
          {item.combo > 1 && <span className="m3-float-combo"> ×{item.combo}</span>}
        </div>
      ))}
    </div>
  );
}
