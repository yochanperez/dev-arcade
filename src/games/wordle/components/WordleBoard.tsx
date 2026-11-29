import type { EvaluatedLetter } from '../utils/wordleLogic';

interface Props {
  guesses: EvaluatedLetter[][];
  currentGuess: string;
  gameOver: boolean;
  loading: boolean;
  shakeRow: boolean;
}

export function WordleBoard({ guesses, currentGuess, gameOver, loading, shakeRow }: Props) {
  return (
    <div className="wordle-board">
      {Array.from({ length: 6 }).map((_, rowIndex) => {
        const submittedRow = guesses[rowIndex];
        const isCurrentRow = rowIndex === guesses.length && !gameOver && !loading;

        return (
          <div
            key={rowIndex}
            className={`wordle-row ${isCurrentRow && shakeRow ? 'shake' : ''}`}
          >
            {Array.from({ length: 5 }).map((__, colIndex) => {
              if (submittedRow) {
                const cell = submittedRow[colIndex];
                return (
                  <div key={colIndex} className={`wordle-tile ${cell.status}`}>
                    {cell.letter}
                  </div>
                );
              }

              const letter = isCurrentRow ? currentGuess[colIndex] ?? '' : '';
              return (
                <div key={colIndex} className={`wordle-tile ${letter ? 'filled' : ''}`}>
                  {letter}
                </div>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}