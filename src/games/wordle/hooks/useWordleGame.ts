import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  evaluateGuess,
  fetchRandomWord,
  getKeyboardStatuses,
  type EvaluatedLetter,
} from '../utils/wordleLogic';

export interface WordleStats {
  played: number;
  wins: number;
  streak: number;
}

const STATS_KEY = 'arcade_wordle_stats_v1';

function loadStats(): WordleStats {
  try {
    const raw = localStorage.getItem(STATS_KEY);
    return raw ? JSON.parse(raw) : { played: 0, wins: 0, streak: 0 };
  } catch {
    return { played: 0, wins: 0, streak: 0 };
  }
}

export function useWordleGame() {
  const [target, setTarget] = useState('');
  const [loading, setLoading] = useState(true);
  const [guesses, setGuesses] = useState<EvaluatedLetter[][]>([]);
  const [currentGuess, setCurrentGuess] = useState('');
  const [gameOver, setGameOver] = useState(false);
  const [won, setWon] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [shakeRow, setShakeRow] = useState(false);
  const [stats, setStats] = useState<WordleStats>(() => loadStats());

  const startNewRound = useCallback(async () => {
    setLoading(true);
    setGuesses([]);
    setCurrentGuess('');
    setGameOver(false);
    setWon(false);
    setMessage(null);

    const word = await fetchRandomWord();
    setTarget(word);
    setLoading(false);
  }, []);

  useEffect(() => {
    startNewRound();
  }, [startNewRound]);

  const showToast = useCallback((text: string, autoHide = true) => {
    setMessage(text);
    if (autoHide) {
      setTimeout(() => {
        setMessage((prev) => (prev === text ? null : prev));
      }, 1800);
    }
  }, []);

  const handleKeyInput = useCallback(
    (key: string) => {
      if (gameOver || loading) return;

      if (key === '⌫' || key === 'BACKSPACE') {
        setCurrentGuess((prev) => prev.slice(0, -1));
        return;
      }

      if (key === 'ENTER') {
        if (currentGuess.length < 5) {
          setShakeRow(true);
          showToast('Faltan letras (deben ser 5)');
          setTimeout(() => setShakeRow(false), 380);
          return;
        }

        const evaluated = evaluateGuess(currentGuess, target);
        const nextGuesses = [...guesses, evaluated];
        setGuesses(nextGuesses);
        setCurrentGuess('');

        const isWin = currentGuess === target;
        const isLoss = !isWin && nextGuesses.length >= 6;

        if (isWin || isLoss) {
          setGameOver(true);
          setWon(isWin);

          const updatedStats: WordleStats = {
            played: stats.played + 1,
            wins: isWin ? stats.wins + 1 : stats.wins,
            streak: isWin ? stats.streak + 1 : 0,
          };
          setStats(updatedStats);
          localStorage.setItem(STATS_KEY, JSON.stringify(updatedStats));

          showToast(
            isWin ? '¡Excelente! Adivinaste la palabra' : `Sin intentos · Era: ${target}`,
            false
          );
        }
        return;
      }

      if (/^[A-ZÑ]$/.test(key) && currentGuess.length < 5) {
        setCurrentGuess((prev) => prev + key);
      }
    },
    [currentGuess, gameOver, guesses, loading, showToast, stats, target]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const key = e.key.toUpperCase();
      if (key === 'ENTER' || key === 'BACKSPACE' || /^[A-ZÑ]$/.test(key)) {
        e.preventDefault();
        handleKeyInput(key);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleKeyInput]);

  const keyStatuses = useMemo(() => getKeyboardStatuses(guesses), [guesses]);

  return {
    target,
    loading,
    guesses,
    currentGuess,
    gameOver,
    won,
    message,
    shakeRow,
    stats,
    keyStatuses,
    handleKeyInput,
    startNewRound,
  };
}