import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { dashAudio } from './utils/dashAudio';
import { LEVEL_LENGTH_UNITS, LEVEL_OBSTACLES, UNIT } from './utils/dashLevel';
import './DashGame.css';

const BEST_PROGRESS_KEY = 'arcade_dash_best_v1';
const PLAYER_SIZE = 38;

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
}

function getViewportMetrics() {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 640;
  return isMobile
    ? { width: 460, height: 430, groundY: 345, playerScreenX: 85 }
    : { width: 720, height: 340, groundY: 275, playerScreenX: 135 };
}

function loadBest(): number {
  try {
    return Number(localStorage.getItem(BEST_PROGRESS_KEY)) || 0;
  } catch {
    return 0;
  }
}

export default function DashGame() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [metrics, setMetrics] = useState(getViewportMetrics);
  const [status, setStatus] = useState<'idle' | 'playing' | 'crashed' | 'won'>('idle');
  const [progress, setProgress] = useState(0);
  const [bestProgress, setBestProgress] = useState<number>(() => loadBest());
  const [attempt, setAttempt] = useState(1);
  const [muted, setMuted] = useState(() => dashAudio.isMuted);

  const metricsRef = useRef(metrics);
  metricsRef.current = metrics;

  const gameRef = useRef({
    worldX: 0,
    playerY: metrics.groundY - PLAYER_SIZE,
    vy: 0,
    rotation: 0,
    grounded: true,
    holdingJump: false,
    particles: [] as Particle[],
    status: 'idle' as 'idle' | 'playing' | 'crashed' | 'won',
  });

  useEffect(() => {
    const onResize = () => {
      const next = getViewportMetrics();
      setMetrics(next);
      if (gameRef.current.status === 'idle') {
        gameRef.current.playerY = next.groundY - PLAYER_SIZE;
      }
    };
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      dashAudio.stopBeat();
    };
  }, []);

  const spawnExplosion = (x: number, y: number) => {
    const colors = ['#38bdf8', '#22d3ee', '#f472b6', '#fde047'];
    gameRef.current.particles = Array.from({ length: 24 }, (_, i) => {
      const angle = (Math.PI * 2 * i) / 24;
      const speed = 2 + Math.random() * 5.5;
      return {
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.5,
        life: 1,
        color: colors[i % colors.length],
      };
    });
  };

  const startAttempt = useCallback(() => {
    const g = gameRef.current;
    const m = metricsRef.current;
    g.worldX = 0;
    g.playerY = m.groundY - PLAYER_SIZE;
    g.vy = 0;
    g.rotation = 0;
    g.grounded = true;
    g.particles = [];
    g.status = 'playing';
    setProgress(0);
    setStatus('playing');
    if (!dashAudio.isMuted) dashAudio.startBeat();
  }, []);

  const triggerJumpInput = useCallback(
    (pressed: boolean) => {
      const g = gameRef.current;
      g.holdingJump = pressed;
      if (pressed && (g.status === 'idle' || g.status === 'crashed' || g.status === 'won')) {
        if (g.status === 'crashed') setAttempt((a) => a + 1);
        startAttempt();
      }
    },
    [startAttempt]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ([' ', 'ArrowUp', 'w', 'W'].includes(e.key)) {
        e.preventDefault();
        triggerJumpInput(true);
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if ([' ', 'ArrowUp', 'w', 'W'].includes(e.key)) {
        triggerJumpInput(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [triggerJumpInput]);

  useEffect(() => {
    let animId: number;
    const speedPxPerFrame = 6.2;
    const gravity = 0.88;
    const jumpForce = -13.6;

    const loop = () => {
      const ctx = canvasRef.current?.getContext('2d');
      const g = gameRef.current;
      const m = metricsRef.current;

      if (ctx) {
        const hue = 235 + (g.worldX / (LEVEL_LENGTH_UNITS * UNIT)) * 55;
        const bgGrad = ctx.createLinearGradient(0, 0, 0, m.height);
        bgGrad.addColorStop(0, `hsl(${hue}, 65%, 12%)`);
        bgGrad.addColorStop(1, '#090d16');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, m.width, m.height);

        ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
        ctx.lineWidth = 1;
        const parallaxOffset = (g.worldX * 0.35) % 60;
        for (let gx = -parallaxOffset; gx < m.width; gx += 60) {
          ctx.beginPath();
          ctx.moveTo(gx, 0);
          ctx.lineTo(gx, m.groundY);
          ctx.stroke();
        }

        if (g.status === 'playing') {
          g.worldX += speedPxPerFrame;

          if (g.holdingJump && g.grounded) {
            g.vy = jumpForce;
            g.grounded = false;
          }

          const prevBottom = g.playerY + PLAYER_SIZE;
          g.vy += gravity;
          g.playerY += g.vy;

          let landedOnPlatform = false;
          if (g.playerY + PLAYER_SIZE >= m.groundY) {
            g.playerY = m.groundY - PLAYER_SIZE;
            g.vy = 0;
            g.grounded = true;
            landedOnPlatform = true;
          }

          const playerLeft = g.worldX + m.playerScreenX + 5;
          const playerRight = g.worldX + m.playerScreenX + PLAYER_SIZE - 5;
          const playerTop = g.playerY + 4;
          const playerBottom = g.playerY + PLAYER_SIZE;

          for (const obs of LEVEL_OBSTACLES) {
            const ox = obs.x * UNIT;
            const ow = obs.w * UNIT;
            const oh = obs.h * UNIT;
            const oy = m.groundY - obs.y * UNIT - oh;

            if (playerRight <= ox || playerLeft >= ox + ow) continue;
            if (playerBottom <= oy || playerTop >= oy + oh) continue;

            if (obs.kind === 'pad') {
              g.vy = jumpForce * 1.32;
              g.grounded = false;
              continue;
            }

            if (obs.kind === 'block' && prevBottom <= oy + 10 && g.vy >= 0) {
              g.playerY = oy - PLAYER_SIZE;
              g.vy = 0;
              g.grounded = true;
              landedOnPlatform = true;
              continue;
            }

            g.status = 'crashed';
            setStatus('crashed');
            dashAudio.playCrash();
            spawnExplosion(m.playerScreenX + PLAYER_SIZE / 2, g.playerY + PLAYER_SIZE / 2);
            break;
          }

          if (!landedOnPlatform && g.playerY + PLAYER_SIZE < m.groundY) {
            g.grounded = false;
          }

          g.rotation = g.grounded ? Math.round(g.rotation / 90) * 90 : g.rotation + 6.2;

          const pct = Math.min(100, Math.floor((g.worldX / (LEVEL_LENGTH_UNITS * UNIT)) * 100));
          setProgress(pct);
          setBestProgress((prev) => {
            if (pct > prev) {
              localStorage.setItem(BEST_PROGRESS_KEY, String(pct));
              return pct;
            }
            return prev;
          });

          if (pct >= 100 && g.status === 'playing') {
            g.status = 'won';
            setStatus('won');
            dashAudio.playWin();
          }
        }

        ctx.fillStyle = '#0f172a';
        ctx.fillRect(0, m.groundY, m.width, m.height - m.groundY);
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(0, m.groundY);
        ctx.lineTo(m.width, m.groundY);
        ctx.stroke();

        for (const obs of LEVEL_OBSTACLES) {
          const screenX = obs.x * UNIT - g.worldX;
          const ow = obs.w * UNIT;
          const oh = obs.h * UNIT;
          const screenY = m.groundY - obs.y * UNIT - oh;
          if (screenX + ow < -40 || screenX > m.width + 40) continue;

          if (obs.kind === 'spike') {
            ctx.fillStyle = '#f43f5e';
            ctx.strokeStyle = '#fecdd3';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(screenX + ow / 2, screenY);
            ctx.lineTo(screenX + ow, screenY + oh);
            ctx.lineTo(screenX, screenY + oh);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
          } else if (obs.kind === 'block') {
            ctx.fillStyle = '#1e293b';
            ctx.strokeStyle = '#22d3ee';
            ctx.lineWidth = 2.5;
            ctx.fillRect(screenX, screenY, ow, oh);
            ctx.strokeRect(screenX, screenY, ow, oh);
          } else if (obs.kind === 'pad') {
            ctx.fillStyle = '#facc15';
            ctx.beginPath();
            ctx.arc(screenX + ow / 2, screenY + oh, ow * 0.45, Math.PI, 0);
            ctx.fill();
          }
        }

        if (g.status !== 'crashed') {
          ctx.save();
          ctx.translate(m.playerScreenX + PLAYER_SIZE / 2, g.playerY + PLAYER_SIZE / 2);
          ctx.rotate((g.rotation * Math.PI) / 180);
          ctx.fillStyle = '#06b6d4';
          ctx.strokeStyle = '#e0f2fe';
          ctx.lineWidth = 2.5;
          ctx.fillRect(-PLAYER_SIZE / 2, -PLAYER_SIZE / 2, PLAYER_SIZE, PLAYER_SIZE);
          ctx.strokeRect(-PLAYER_SIZE / 2, -PLAYER_SIZE / 2, PLAYER_SIZE, PLAYER_SIZE);
          ctx.fillStyle = '#0f172a';
          ctx.fillRect(-10, -7, 7, 7);
          ctx.fillRect(4, -7, 7, 7);
          ctx.fillRect(-9, 5, 19, 5);
          ctx.restore();
        }

        for (const p of g.particles) {
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.25;
          p.life -= 0.03;
          if (p.life > 0) {
            ctx.globalAlpha = p.life;
            ctx.fillStyle = p.color;
            ctx.fillRect(p.x - 4, p.y - 4, 8, 8);
            ctx.globalAlpha = 1;
          }
        }
      }
      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="dash-page">
      <header className="dash-topbar">
        <Link to="/" className="dash-back-btn">← Canales</Link>
        <h1 style={{ fontSize: '1.35rem', letterSpacing: '0.04em' }}>CYBER DASH</h1>
        <button
          type="button"
          className="dash-sound-btn"
          onClick={() => setMuted(dashAudio.toggleMute())}
          title="Audio"
        >
          {muted ? '🔇' : '🔊'}
        </button>
      </header>

      <div className="dash-hud">
        <span>Intento #{attempt}</span>
        <div className="dash-progress-track">
          <div className="dash-progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <span>{progress}% (Récord: {bestProgress}%)</span>
      </div>

      <div
        className="dash-canvas-box"
        onMouseDown={() => triggerJumpInput(true)}
        onMouseUp={() => triggerJumpInput(false)}
        onTouchStart={(e) => { e.preventDefault(); triggerJumpInput(true); }}
        onTouchEnd={() => triggerJumpInput(false)}
      >
        <canvas ref={canvasRef} width={metrics.width} height={metrics.height} className="dash-canvas" />
        {status !== 'playing' && (
          <div className="dash-overlay">
            <h2 style={{ fontSize: '1.5rem', color: status === 'crashed' ? '#fb7185' : '#38bdf8' }}>
              {status === 'idle' && '¿Listo para saltar al ritmo?'}
              {status === 'crashed' && `¡Chocaste al ${progress}%!`}
              {status === 'won' && '¡Nivel Completado 100%!'}
            </h2>
            <button
              type="button"
              className="dash-play-btn"
              onClick={(e) => {
                e.stopPropagation();
                if (status === 'crashed') setAttempt((a) => a + 1);
                startAttempt();
              }}
            >
              {status === 'idle' ? 'Jugar' : 'Reintentar'}
            </button>
          </div>
        )}
      </div>

      <div
        className="dash-touch-pad"
        onMouseDown={() => triggerJumpInput(true)}
        onMouseUp={() => triggerJumpInput(false)}
        onTouchStart={(e) => { e.preventDefault(); triggerJumpInput(true); }}
        onTouchEnd={() => triggerJumpInput(false)}
      >
        <span>▲ SALTAR</span>
        <span className="dash-touch-sub">Toca o mantén presionado aquí (Espacio / ↑ en PC)</span>
      </div>
    </div>
  );
}
