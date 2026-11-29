import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GAMES_LIST, type GameMeta } from '../data/gamesRegistry';
import { hubMusic } from '../utils/hubAmbientMusic';
import './HomeHub.css';

function GameArtwork({ id }: { id: string }) {
  switch (id) {
    case 'wordle':
      return (
        <div className="wii-art-float" style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 34px)', gap: '6px' }}>
          {['P', 'L', 'A', 'Y', 'A'].map((letter, idx) => (
            <div
              key={idx}
              style={{
                height: '34px',
                borderRadius: '6px',
                background: idx === 0 || idx === 4 ? '#22c55e' : idx === 2 ? '#eab308' : '#334155',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 800,
                fontSize: '0.95rem',
                color: '#fff',
                boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
              }}
            >
              {letter}
            </div>
          ))}
        </div>
      );
    case 'minesweeper':
      return (
        <div className="wii-art-float" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 36px)', gap: '5px' }}>
          {['1', '🚩', '1', '0', '💣', '2', '0', '1', '1'].map((cell, idx) => (
            <div
              key={idx}
              style={{
                height: '36px',
                borderRadius: '6px',
                background: cell === '💣' ? '#ef4444' : '#334155',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 800,
                fontSize: '0.9rem',
                color: '#f8fafc',
              }}
            >
              {cell === '0' ? '' : cell}
            </div>
          ))}
        </div>
      );
    case 'snake':
      return (
        <svg className="wii-art-float" width="160" height="80" viewBox="0 0 160 80">
          <rect x="20" y="32" width="18" height="18" rx="4" fill="#0891b2" />
          <rect x="40" y="32" width="18" height="18" rx="4" fill="#06b6d4" />
          <rect x="60" y="32" width="18" height="18" rx="4" fill="#22d3ee" />
          <rect x="80" y="32" width="18" height="18" rx="5" fill="#67e8f9" />
          <circle cx="128" cy="41" r="8" fill="#f43f5e" />
        </svg>
      );
    case 'match3':
      return (
        <div className="wii-art-float" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 34px)', gap: '6px' }}>
          {['💎', '🔥', '⚡', '🔥', '🔥', '💎', '⚡', '💎', '🔥'].map((gem, idx) => (
            <div
              key={idx}
              style={{
                height: '34px',
                borderRadius: '8px',
                background: 'rgba(255,255,255,0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.1rem',
              }}
            >
              {gem}
            </div>
          ))}
        </div>
      );
    case 'dash':
      return (
        <svg className="wii-art-float" width="160" height="80" viewBox="0 0 160 80">
          <line x1="15" y1="64" x2="145" y2="64" stroke="#38bdf8" strokeWidth="3" />
          <rect x="34" y="32" width="28" height="28" rx="4" transform="rotate(-14 48 46)" fill="#06b6d4" stroke="#e0f2fe" strokeWidth="2" />
          <polygon points="106,36 122,63 90,63" fill="#f43f5e" stroke="#fecdd3" strokeWidth="1.5" />
        </svg>
      );
    case 'tetris':
      return (
        <svg className="wii-art-float" width="160" height="80" viewBox="0 0 160 80">
          <rect x="44" y="18" width="18" height="18" rx="3" fill="#a855f7" />
          <rect x="64" y="18" width="18" height="18" rx="3" fill="#a855f7" />
          <rect x="84" y="18" width="18" height="18" rx="3" fill="#a855f7" />
          <rect x="64" y="38" width="18" height="18" rx="3" fill="#a855f7" />
          <rect x="108" y="38" width="18" height="18" rx="3" fill="#22d3ee" />
          <rect x="108" y="58" width="18" height="18" rx="3" fill="#22d3ee" />
          <rect x="24" y="58" width="18" height="18" rx="3" fill="#facc15" />
          <rect x="44" y="58" width="18" height="18" rx="3" fill="#facc15" />
        </svg>
      );
    default:
      return <img src="/dragon-logo.svg" alt="EYPI" className="wii-empty-watermark" />;
  }
}

export default function HomeHub() {
  const navigate = useNavigate();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [previewGame, setPreviewGame] = useState<GameMeta | null>(null);
  const [now, setNow] = useState(() => new Date());
  const [musicOn, setMusicOn] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    return () => {
      hubMusic.stop();
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (previewGame) {
        if (e.key === 'Escape') setPreviewGame(null);
        if (e.key === 'Enter' && previewGame.ready) navigate(previewGame.route);
        return;
      }

      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev + 1) % GAMES_LIST.length);
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) => (prev - 1 + GAMES_LIST.length) % GAMES_LIST.length);
      } else if (e.key === 'ArrowDown') {
        setSelectedIndex((prev) => (prev + 3) % GAMES_LIST.length);
      } else if (e.key === 'ArrowUp') {
        setSelectedIndex((prev) => (prev - 3 + GAMES_LIST.length) % GAMES_LIST.length);
      } else if (e.key === 'Enter') {
        const chosen = GAMES_LIST[selectedIndex];
        if (!chosen.id.startsWith('empty')) setPreviewGame(chosen);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, previewGame, navigate]);

  const handleToggleMusic = () => {
    const active = hubMusic.toggle();
    setMusicOn(active);
  };

  const timeString = now.toLocaleTimeString('es-EC', { hour: '2-digit', minute: '2-digit' });
  const dateString = now.toLocaleDateString('es-EC', { weekday: 'short', day: 'numeric', month: 'short' });

  return (
    <div className="wii-screen">
      <header className="wii-topbar">
        <div className="wii-brand">
          <img src="/dragon-logo.svg" alt="Logo Dragón EYPI" className="dragon-brand-logo" />
          <span className="wii-badge">DEV ARCADE</span>
          <strong style={{ fontSize: '1.1rem' }}>Menú de Canales</strong>
        </div>
        <span className="wii-hint">Usa el mouse o las flechas ◄ ▲ ▼ ► y Enter</span>
      </header>

      <main className="wii-grid-wrapper">
        <div className="wii-channels-grid">
          {GAMES_LIST.map((game, index) => {
            const isSelected = selectedIndex === index;
            const isEmpty = game.id.startsWith('empty');

            return (
              <div
                key={game.id}
                className={`wii-channel ${isSelected ? 'is-selected' : ''} ${isEmpty ? 'is-empty' : ''}`}
                style={{ background: isEmpty ? undefined : game.bgGradient }}
                onMouseEnter={() => setSelectedIndex(index)}
                onClick={() => {
                  setSelectedIndex(index);
                  if (!isEmpty) setPreviewGame(game);
                }}
              >
                <div className="wii-channel-art">
                  <GameArtwork id={game.id} />
                </div>

                {!isEmpty && (
                  <div className="wii-channel-footer">
                    <span className="wii-channel-title">{game.title}</span>
                    <span
                      className="wii-channel-tag"
                      style={{
                        background: game.ready ? 'rgba(34, 197, 94, 0.2)' : 'rgba(148, 163, 184, 0.15)',
                        color: game.ready ? '#4ade80' : '#94a3b8',
                      }}
                    >
                      {game.ready ? game.category : 'Pronto'}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </main>

      <footer className="wii-bottom-bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
          <a
            href="https://github.com/yochanperez"
            target="_blank"
            rel="noreferrer"
            className="wii-circle-btn"
            title="GitHub"
          >
            Git
          </a>

          <button
            type="button"
            className="wii-circle-btn"
            onClick={handleToggleMusic}
            title={musicOn ? 'Silenciar música del menú' : 'Activar música del menú'}
            style={{
              borderColor: musicOn ? '#38bdf8' : undefined,
              color: musicOn ? '#38bdf8' : undefined,
            }}
          >
            {musicOn ? '🎵' : '🔇'}
          </button>
        </div>

        <div className="wii-clock">
          <div className="wii-clock-time">{timeString}</div>
          <div className="wii-clock-date">{dateString}</div>
          <div style={{ fontSize: '0.72rem', color: '#94a3b8', marginTop: '0.2rem' }}>
            Sin registro ·{' '}
            <Link
              to="/privacidad"
              style={{ color: '#38bdf8', textDecoration: 'underline', fontWeight: 600 }}
            >
              Privacidad
            </Link>
          </div>
        </div>

        <button
          className="wii-circle-btn"
          title="Jugar seleccionado"
          onClick={() => {
            const chosen = GAMES_LIST[selectedIndex];
            if (!chosen.id.startsWith('empty')) setPreviewGame(chosen);
          }}
        >
          Play
        </button>
      </footer>

      {previewGame && (
        <div className="wii-modal-backdrop" onClick={() => setPreviewGame(null)}>
          <div className="wii-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="wii-modal-banner" style={{ background: previewGame.bgGradient }}>
              <GameArtwork id={previewGame.id} />
            </div>

            <div className="wii-modal-body">
              <span style={{ color: '#38bdf8', fontWeight: 700, fontSize: '0.8rem', textTransform: 'uppercase' }}>
                {previewGame.category} · {previewGame.subtitle}
              </span>
              <h2 style={{ fontSize: '1.75rem', margin: '0.35rem 0' }}>{previewGame.title}</h2>
              <p style={{ color: '#cbd5e1', lineHeight: 1.5, fontSize: '0.95rem' }}>{previewGame.description}</p>

              <div className="wii-modal-actions">
                <button className="wii-pill-btn" onClick={() => setPreviewGame(null)}>
                  Menú de Canales
                </button>

                {previewGame.ready ? (
                  <button className="wii-pill-btn primary" onClick={() => navigate(previewGame.route)}>
                    Comenzar
                  </button>
                ) : (
                  <button className="wii-pill-btn" disabled style={{ opacity: 0.5, cursor: 'not-allowed' }}>
                    En desarrollo
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
