import type { GemColor, SpecialType } from '../utils/match3Logic';

interface Props {
  color: GemColor;
  special: SpecialType;
}

const PALETTES: Record<GemColor, { light: string; mid: string; dark: string }> = {
  ruby: { light: '#fda4af', mid: '#f43f5e', dark: '#9f1239' },
  amber: { light: '#fdba74', mid: '#f97316', dark: '#9a3412' },
  emerald: { light: '#6ee7b7', mid: '#10b981', dark: '#065f46' },
  sapphire: { light: '#7dd3fc', mid: '#0ea5e9', dark: '#075985' },
  amethyst: { light: '#d8b4fe', mid: '#a855f7', dark: '#581c87' },
  gold: { light: '#fef08a', mid: '#eab308', dark: '#854d0e' },
};

export function GemGraphic({ color, special }: Props) {
  if (special === 'rainbow') {
    return (
      <svg viewBox="0 0 64 64" className="m3-gem-svg rainbow-spin">
        <defs>
          <radialGradient id="rainbowOrb" cx="35%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="30%" stopColor="#f472b6" />
            <stop offset="65%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#a855f7" />
          </radialGradient>
        </defs>
        <circle cx="32" cy="32" r="24" fill="url(#rainbowOrb)" stroke="#fff" strokeWidth="2.5" />
        <ellipse cx="24" cy="21" rx="7" ry="4" transform="rotate(-25 24 21)" fill="rgba(255,255,255,0.85)" />
        <path d="M32 10 L35 28 L54 32 L35 36 L32 54 L29 36 L10 32 L29 28 Z" fill="rgba(255,255,255,0.65)" />
      </svg>
    );
  }

  const pal = PALETTES[color];
  const gradId = `gemGrad_${color}`;

  return (
    <svg viewBox="0 0 64 64" className="m3-gem-svg">
      <defs>
        <linearGradient id={gradId} x1="15%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stopColor={pal.light} />
          <stop offset="50%" stopColor={pal.mid} />
          <stop offset="100%" stopColor={pal.dark} />
        </linearGradient>
      </defs>

      {/* Forma tallada distinta por color para accesibilidad y variedad visual */}
      {color === 'ruby' && (
        <polygon points="32,7 55,24 47,55 17,55 9,24" fill={`url(#${gradId})`} stroke="rgba(255,255,255,0.45)" strokeWidth="2" />
      )}
      {color === 'amber' && (
        <rect x="11" y="11" width="42" height="42" rx="13" fill={`url(#${gradId})`} stroke="rgba(255,255,255,0.45)" strokeWidth="2" />
      )}
      {color === 'emerald' && (
        <polygon points="21,8 43,8 56,21 56,43 43,56 21,56 8,43 8,21" fill={`url(#${gradId})`} stroke="rgba(255,255,255,0.45)" strokeWidth="2" />
      )}
      {color === 'sapphire' && (
        <polygon points="32,6 56,32 32,58 8,32" fill={`url(#${gradId})`} stroke="rgba(255,255,255,0.45)" strokeWidth="2" />
      )}
      {color === 'amethyst' && (
        <polygon points="32,8 54,48 10,48" fill={`url(#${gradId})`} stroke="rgba(255,255,255,0.45)" strokeWidth="2" />
      )}
      {color === 'gold' && (
        <circle cx="32" cy="32" r="23" fill={`url(#${gradId})`} stroke="rgba(255,255,255,0.5)" strokeWidth="2" />
      )}

      {/* Faceta interior y reflejo brillante estilo cristal */}
      <polygon points="32,16 44,28 32,46 20,28" fill="rgba(255,255,255,0.18)" />
      <ellipse cx="23" cy="20" rx="6.5" ry="3.5" transform="rotate(-28 23 20)" fill="rgba(255,255,255,0.75)" />

      {/* Aura de poder especial (Fila o Columna) */}
      {special === 'row' && (
        <g>
          <rect x="4" y="28" width="56" height="8" rx="4" fill="#ffffff" opacity="0.9" />
          <polygon points="3,32 12,24 12,40" fill="#fde047" />
          <polygon points="61,32 52,24 52,40" fill="#fde047" />
        </g>
      )}
      {special === 'col' && (
        <g>
          <rect x="28" y="4" width="8" height="56" rx="4" fill="#ffffff" opacity="0.9" />
          <polygon points="32,3 24,12 40,12" fill="#fde047" />
          <polygon points="32,61 24,52 40,52" fill="#fde047" />
        </g>
      )}
    </svg>
  );
}
