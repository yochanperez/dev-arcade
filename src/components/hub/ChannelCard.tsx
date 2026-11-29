import type { GameMeta } from '../../data/gamesRegistry';
import { GameArtwork } from './GameArtwork';

interface ChannelCardProps {
  game: GameMeta;
  isSelected: boolean;
  onHover: () => void;
  onSelect: () => void;
}

export function ChannelCard({ game, isSelected, onHover, onSelect }: ChannelCardProps) {
  const isEmpty = game.id.startsWith('empty');

  return (
    <div
      className={`wii-channel ${isSelected ? 'is-selected' : ''} ${isEmpty ? 'is-empty' : ''}`}
      style={{ background: isEmpty ? undefined : game.bgGradient }}
      onMouseEnter={onHover}
      onClick={onSelect}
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
}
