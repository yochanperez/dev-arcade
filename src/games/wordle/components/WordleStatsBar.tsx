
import type { WordleStats } from '../hooks/useWordleGame';

interface Props {
  stats: WordleStats;
}

export function WordleStatsBar({ stats }: Props) {
  const winRate = stats.played > 0 ? Math.round((stats.wins / stats.played) * 100) : 0;

  return (
    <div className="wordle-stats-bar">
      <div className="wordle-stat">
        <div className="wordle-stat-value">{stats.played}</div>
        <div className="wordle-stat-label">Jugadas</div>
      </div>
      <div className="wordle-stat">
        <div className="wordle-stat-value">{winRate}%</div>
        <div className="wordle-stat-label">Victorias</div>
      </div>
      <div className="wordle-stat">
        <div className="wordle-stat-value">{stats.streak}</div>
        <div className="wordle-stat-label">Racha</div>
      </div>
    </div>
  );
}