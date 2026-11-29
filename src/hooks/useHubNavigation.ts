import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GAMES_LIST, type GameMeta } from '../data/gamesRegistry';

export function useHubNavigation() {
  const navigate = useNavigate();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [previewGame, setPreviewGame] = useState<GameMeta | null>(null);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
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

  const openSelectedGame = () => {
    const chosen = GAMES_LIST[selectedIndex];
    if (!chosen.id.startsWith('empty')) setPreviewGame(chosen);
  };

  return {
    selectedIndex,
    setSelectedIndex,
    previewGame,
    setPreviewGame,
    openSelectedGame,
    now,
  };
}
