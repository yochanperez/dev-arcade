import { useNavigate } from 'react-router-dom';
import { ChannelCard } from '../components/hub/ChannelCard';
import { ChannelPreviewModal } from '../components/hub/ChannelPreviewModal';
import { HubBottomBar } from '../components/hub/HubBottomBar';
import { GAMES_LIST } from '../data/gamesRegistry';
import { useHubNavigation } from '../hooks/useHubNavigation';
import './HomeHub.css';

export default function HomeHub() {
  const navigate = useNavigate();
  const {
    selectedIndex,
    setSelectedIndex,
    previewGame,
    setPreviewGame,
    openSelectedGame,
    now,
  } = useHubNavigation();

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
          {GAMES_LIST.map((game, index) => (
            <ChannelCard
              key={game.id}
              game={game}
              isSelected={selectedIndex === index}
              onHover={() => setSelectedIndex(index)}
              onSelect={() => {
                setSelectedIndex(index);
                if (!game.id.startsWith('empty')) setPreviewGame(game);
              }}
            />
          ))}
        </div>
      </main>

      <HubBottomBar now={now} onPlaySelected={openSelectedGame} />

      {previewGame && (
        <ChannelPreviewModal
          game={previewGame}
          onClose={() => setPreviewGame(null)}
          onStart={(route) => navigate(route)}
        />
      )}
    </div>
  );
}
