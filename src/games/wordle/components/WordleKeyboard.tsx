import type { LetterStatus } from '../utils/wordleLogic';

const KEYBOARD_ROWS = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', 'Ñ'],
  ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', '⌫'],
];

interface Props {
  keyStatuses: Record<string, LetterStatus>;
  disabled: boolean;
  onKeyPress: (key: string) => void;
}

export function WordleKeyboard({ keyStatuses, disabled, onKeyPress }: Props) {
  return (
    <div className="wordle-keyboard">
      {KEYBOARD_ROWS.map((row, rowIndex) => (
        <div key={rowIndex} className="wordle-key-row">
          {row.map((key) => {
            const status = keyStatuses[key] ?? '';
            const isWide = key === 'ENTER' || key === '⌫';
            return (
              <button
                key={key}
                type="button"
                disabled={disabled}
                className={`wordle-key ${status} ${isWide ? 'wide' : ''}`}
                onClick={() => onKeyPress(key)}
              >
                {key}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}