import { useCallback, useEffect, useRef, useState } from 'react';
import {
  getNextHead,
  hasCollision,
  INITIAL_SNAKE,
  isOppositeDirection,
  spawnFood,
  type Direction,
  type Point,
} from '../utils/snakeLogic';

const HIGH_SCORE_KEY = 'arcade_snake_highscore_v1';

function loadHighScore(): number {
  try {
    return Number(localStorage.getItem(HIGH_SCORE_KEY)) || 0;
  } catch {
    return 0;
  }
}

export function useSnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>(() => spawnFood(INITIAL_SNAKE));
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState<number>(() => loadHighScore());
  const [isRunning, setIsRunning] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [gameOver, setGameOver] = useState(false);

  const directionRef = useRef<Direction>('RIGHT');
  const pendingDirectionRef = useRef<Direction>('RIGHT');

  const changeDirection = useCallback((nextDir: Direction) => {
    if (!isOppositeDirection(directionRef.current, nextDir)) {
      pendingDirectionRef.current = nextDir;
    }
  }, []);

  const resetGame = useCallback(() => {
    setSnake(INITIAL_SNAKE);
    setFood(spawnFood(INITIAL_SNAKE));
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
    setIsRunning(true);
    directionRef.current = 'RIGHT';
    pendingDirectionRef.current = 'RIGHT';
  }, []);

  useEffect(() => {
    if (!isRunning || isPaused || gameOver) return;

    // Acelera progresivamente desde 145ms hasta 70ms según el puntaje
    const tickSpeed = Math.max(70, 145 - Math.floor(score / 30) * 8);

    const timer = setInterval(() => {
      directionRef.current = pendingDirectionRef.current;

      setSnake((prevSnake) => {
        const nextHead = getNextHead(prevSnake[0], directionRef.current);
        const willEat = nextHead.x === food.x && nextHead.y === food.y;
        const bodyToCheck = willEat ? prevSnake : prevSnake.slice(0, -1);

        if (hasCollision(nextHead, bodyToCheck)) {
          setGameOver(true);
          setIsRunning(false);
          return prevSnake;
        }

        const nextSnake = [nextHead, ...prevSnake];
        if (!willEat) {
          nextSnake.pop();
        } else {
          setScore((prevScore) => {
            const updated = prevScore + 10;
            if (updated > highScore) {
              setHighScore(updated);
              localStorage.setItem(HIGH_SCORE_KEY, String(updated));
            }
            return updated;
          });
          setFood(spawnFood(nextSnake));
        }

        return nextSnake;
      });
    }, tickSpeed);

    return () => clearInterval(timer);
  }, [food, gameOver, highScore, isPaused, isRunning, score]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(key)) {
        e.preventDefault();
      }

      if (key === 'arrowup' || key === 'w') changeDirection('UP');
      else if (key === 'arrowdown' || key === 's') changeDirection('DOWN');
      else if (key === 'arrowleft' || key === 'a') changeDirection('LEFT');
      else if (key === 'arrowright' || key === 'd') changeDirection('RIGHT');
      else if (key === 'p' || key === ' ') {
        if (!gameOver) setIsPaused((p) => !p);
      } else if (key === 'enter' && gameOver) {
        resetGame();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [changeDirection, gameOver, resetGame]);

  return {
    snake,
    food,
    score,
    highScore,
    isPaused,
    gameOver,
    setIsPaused,
    changeDirection,
    resetGame,
  };
}
