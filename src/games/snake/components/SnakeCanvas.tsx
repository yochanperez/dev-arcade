import { useEffect, useRef } from 'react';
import { GRID_SIZE, type Point } from '../utils/snakeLogic';

interface Props {
  snake: Point[];
  food: Point;
  onSwipeDirection: (dir: 'UP' | 'DOWN' | 'LEFT' | 'RIGHT') => void;
}

const CANVAS_PIXELS = 400;
const CELL_SIZE = CANVAS_PIXELS / GRID_SIZE;

export function SnakeCanvas({ snake, food, onSwipeDirection }: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Fondo oscuro
    ctx.fillStyle = '#090d16';
    ctx.fillRect(0, 0, CANVAS_PIXELS, CANVAS_PIXELS);

    // Cuadrícula sutil
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.07)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
      const pos = i * CELL_SIZE;
      ctx.beginPath();
      ctx.moveTo(pos, 0);
      ctx.lineTo(pos, CANVAS_PIXELS);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, pos);
      ctx.lineTo(CANVAS_PIXELS, pos);
      ctx.stroke();
    }

    // Manzana neón
    ctx.save();
    ctx.shadowColor = '#f43f5e';
    ctx.shadowBlur = 14;
    ctx.fillStyle = '#fb7185';
    ctx.beginPath();
    ctx.arc(
      food.x * CELL_SIZE + CELL_SIZE / 2,
      food.y * CELL_SIZE + CELL_SIZE / 2,
      CELL_SIZE * 0.38,
      0,
      Math.PI * 2
    );
    ctx.fill();
    ctx.restore();

    // Serpiente neón
    snake.forEach((segment, idx) => {
      const isHead = idx === 0;
      ctx.save();
      ctx.shadowColor = '#06b6d4';
      ctx.shadowBlur = isHead ? 14 : 6;
      ctx.fillStyle = isHead ? '#67e8f9' : idx % 2 === 0 ? '#06b6d4' : '#0891b2';

      const padding = isHead ? 1.5 : 2.5;
      ctx.beginPath();
      ctx.roundRect(
        segment.x * CELL_SIZE + padding,
        segment.y * CELL_SIZE + padding,
        CELL_SIZE - padding * 2,
        CELL_SIZE - padding * 2,
        5
      );
      ctx.fill();
      ctx.restore();
    });
  }, [snake, food]);

  return (
    <canvas
      ref={canvasRef}
      width={CANVAS_PIXELS}
      height={CANVAS_PIXELS}
      className="snake-canvas"
      onTouchStart={(e) => {
        const touch = e.touches[0];
        touchStartRef.current = { x: touch.clientX, y: touch.clientY };
      }}
      onTouchEnd={(e) => {
        if (!touchStartRef.current) return;
        const touch = e.changedTouches[0];
        const dx = touch.clientX - touchStartRef.current.x;
        const dy = touch.clientY - touchStartRef.current.y;

        if (Math.abs(dx) < 20 && Math.abs(dy) < 20) return;

        if (Math.abs(dx) > Math.abs(dy)) {
          onSwipeDirection(dx > 0 ? 'RIGHT' : 'LEFT');
        } else {
          onSwipeDirection(dy > 0 ? 'DOWN' : 'UP');
        }
        touchStartRef.current = null;
      }}
    />
  );
}
