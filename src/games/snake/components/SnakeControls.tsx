import type { Direction } from '../utils/snakeLogic';

interface Props {
  isPaused: boolean;
  gameOver: boolean;
  onDirection: (dir: Direction) => void;
  onTogglePause: () => void;
  onReset: () => void;
}

export function SnakeControls({
  isPaused,
  gameOver,
  onDirection,
  onTogglePause,
  onReset,
}: Props) {
  return (
    <div className="snake-controls-wrapper">
      <div className="snake-action-row">
        {!gameOver ? (
          <button type="button" className="snake-pill-btn" onClick={onTogglePause}>
            {isPaused ? '▶ Reanudar' : '⏸ Pausar'}
          </button>
        ) : (
          <button type="button" className="snake-pill-btn primary" onClick={onReset}>
            ↻ Jugar otra vez
          </button>
        )}
      </div>

      {/* Cruceta táctil para celular */}
      <div className="snake-dpad" aria-label="Controles direccionales">
        <div />
        <button type="button" className="dpad-btn" onClick={() => onDirection('UP')}>
          ▲
        </button>
        <div />
        <button type="button" className="dpad-btn" onClick={() => onDirection('LEFT')}>
          ◄
        </button>
        <button type="button" className="dpad-btn" onClick={() => onDirection('DOWN')}>
          ▼
        </button>
        <button type="button" className="dpad-btn" onClick={() => onDirection('RIGHT')}>
          ►
        </button>
      </div>
    </div>
  );
}
