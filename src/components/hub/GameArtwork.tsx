export function GameArtwork({ id }: { id: string }) {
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
