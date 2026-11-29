import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { hubMusic } from '../../utils/hubAmbientMusic';

interface HubBottomBarProps {
  now: Date;
  onPlaySelected: () => void;
}

export function HubBottomBar({ now, onPlaySelected }: HubBottomBarProps) {
  const [musicOn, setMusicOn] = useState(false);

  useEffect(() => {
    return () => {
      hubMusic.stop();
    };
  }, []);

  const handleToggleMusic = () => {
    setMusicOn(hubMusic.toggle());
  };

  const timeString = now.toLocaleTimeString('es-EC', { hour: '2-digit', minute: '2-digit' });
  const dateString = now.toLocaleDateString('es-EC', { weekday: 'short', day: 'numeric', month: 'short' });

  return (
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
          <Link to="/privacidad" style={{ color: '#38bdf8', textDecoration: 'underline', fontWeight: 600 }}>
            Privacidad
          </Link>
        </div>
      </div>

      <button type="button" className="wii-circle-btn" title="Jugar seleccionado" onClick={onPlaySelected}>
        Play
      </button>
    </footer>
  );
}
