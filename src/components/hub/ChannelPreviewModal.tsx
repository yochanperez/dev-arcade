import type { GameMeta } from '../../data/gamesRegistry';
import { GameArtwork } from './GameArtwork';

interface ChannelPreviewModalProps {
  game: GameMeta;
  onClose: () => void;
  onStart: (route: string) => void;
}

export function ChannelPreviewModal({ game, onClose, onStart }: ChannelPreviewModalProps) {
  return (
    <div className="wii-modal-backdrop" onClick={onClose}>
      <div className="wii-modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="wii-modal-banner" style={{ background: game.bgGradient }}>
          <GameArtwork id={game.id} />
        </div>

        <div className="wii-modal-body">
          <span style={{ color: '#38bdf8', fontWeight: 700, fontSize: '0.8rem', textTransform: 'uppercase' }}>
            {game.category} · {game.subtitle}
          </span>
          <h2 style={{ fontSize: '1.75rem', margin: '0.35rem 0' }}>{game.title}</h2>
          <p style={{ color: '#cbd5e1', lineHeight: 1.5, fontSize: '0.95rem' }}>{game.description}</p>

          <div className="wii-modal-actions">
            <button type="button" className="wii-pill-btn" onClick={onClose}>
              Menú de Canales
            </button>

            {game.ready ? (
              <button type="button" className="wii-pill-btn primary" onClick={() => onStart(game.route)}>
                Comenzar
              </button>
            ) : (
              <button type="button" className="wii-pill-btn" disabled style={{ opacity: 0.5, cursor: 'not-allowed' }}>
                En desarrollo
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
