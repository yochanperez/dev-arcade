import { BOARD_CONFIGS, type BoardSizePreset } from '../utils/minesweeperLogic';
import type { GameStatus } from '../hooks/useMinesweeper';

interface Props {
  preset: BoardSizePreset;
  remainingMines: number;
  seconds: number;
  status: GameStatus;
  flagMode: boolean;
  onToggleFlagMode: () => void;
  onChangePreset: (preset: BoardSizePreset) => void;
  onReset: () => void;
}

export function MinesweeperHeader({
  preset,
  remainingMines,
  seconds,
  status,
  flagMode,
  onToggleFlagMode,
  onChangePreset,
  onReset,
}: Props) {
  const faceIcon = status === 'won' ? '😎' : status === 'lost' ? '💥' : '🙂';

  return (
    <div className="ms-controls">
      <div className="ms-presets">
        {(Object.keys(BOARD_CONFIGS) as BoardSizePreset[]).map((key) => (
          <button
            key={key}
            type="button"
            className={`ms-preset-btn ${preset === key ? 'active' : ''}`}
            onClick={() => onChangePreset(key)}
          >
            {BOARD_CONFIGS[key].label}
          </button>
        ))}
      </div>

      <div className="ms-hud">
        <div className="ms-counter">💣 {String(remainingMines).padStart(2, '0')}</div>
        <button type="button" className="ms-face-btn" onClick={onReset} title="Reiniciar">
          {faceIcon}
        </button>
        <div className="ms-counter">⏱ {String(seconds).padStart(3, '0')}s</div>
      </div>

      <button
        type="button"
        className={`ms-flag-toggle ${flagMode ? 'active' : ''}`}
        onClick={onToggleFlagMode}
      >
        {flagMode ? '🚩 Modo Bandera: ACTIVADO' : '🔍 Modo Descubrir (o clic derecho para 🚩)'}
      </button>
    </div>
  );
}
