export type LetterStatus = 'correct' | 'present' | 'absent';

export interface EvaluatedLetter {
  letter: string;
  status: LetterStatus;
}

const FALLBACK_WORDS = [
  'PLAYA', 'TIGRE', 'MANGO', 'LIBRO', 'NUBES',
  'FUEGO', 'RELOJ', 'PIANO', 'SELVA', 'MONTE',
  'PERRO', 'BARCO', 'AVION', 'GLOBO', 'PLATO',
  'QUESO', 'FRUTA', 'ARBOL', 'MUNDO', 'CIELO',
  'NIEVE', 'LLAVE', 'CARTA', 'DULCE', 'MAGIA',
];

function normalizeSpanishWord(raw: string): string {
  return raw
    .trim()
    .toUpperCase()
    .replace(/Ñ/g, '__ENIE__')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/__ENIE__/g, 'Ñ');
}

export function getFallbackWord(): string {
  const index = Math.floor(Math.random() * FALLBACK_WORDS.length);
  return FALLBACK_WORDS[index];
}

export async function fetchRandomWord(): Promise<string> {
  try {
    const response = await fetch(
      'https://random-word-api.herokuapp.com/word?length=5&lang=es',
      { signal: AbortSignal.timeout(4000) }
    );

    if (!response.ok) throw new Error('Error al consultar la API');

    const data: string[] = await response.json();
    if (!Array.isArray(data) || data.length === 0) {
      throw new Error('Respuesta vacía');
    }

    const cleanWord = normalizeSpanishWord(data[0]);

    // Verifica que tenga exactamente 5 letras válidas (A-Z o Ñ)
    if (!/^[A-ZÑ]{5}$/.test(cleanWord)) {
      return getFallbackWord();
    }

    return cleanWord;
  } catch {
    return getFallbackWord();
  }
}

export function evaluateGuess(guess: string, target: string): EvaluatedLetter[] {
  const normalizedGuess = normalizeSpanishWord(guess);
  const normalizedTarget = normalizeSpanishWord(target);
  const result: EvaluatedLetter[] = Array.from({ length: 5 }, (_, i) => ({
    letter: normalizedGuess[i],
    status: 'absent',
  }));

  const targetLetters: (string | null)[] = normalizedTarget.split('');

  // Letras en la posición exacta (verde)
  for (let i = 0; i < 5; i++) {
    if (normalizedGuess[i] === targetLetters[i]) {
      result[i].status = 'correct';
      targetLetters[i] = null;
    }
  }

  // Letras presentes en otra posición (amarillo)
  for (let i = 0; i < 5; i++) {
    if (result[i].status === 'correct') continue;
    const foundIndex = targetLetters.indexOf(normalizedGuess[i]);
    if (foundIndex !== -1) {
      result[i].status = 'present';
      targetLetters[foundIndex] = null;
    }
  }

  return result;
}

export function getKeyboardStatuses(guesses: EvaluatedLetter[][]): Record<string, LetterStatus> {
  const priority: Record<LetterStatus, number> = {
    correct: 3,
    present: 2,
    absent: 1,
  };

  const map: Record<string, LetterStatus> = {};

  for (const row of guesses) {
    for (const cell of row) {
      const current = map[cell.letter];
      if (!current || priority[cell.status] > priority[current]) {
        map[cell.letter] = cell.status;
      }
    }
  }

  return map;
}