export interface GameMeta {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  route: string;
  ready: boolean;
  accentColor: string;
  bgGradient: string;
}

export const GAMES_LIST: GameMeta[] = [
  {
    id: 'wordle',
    title: 'Wordle Clásico',
    subtitle: 'Palabras de 5 letras',
    category: 'Palabras',
    description: 'Adivina la palabra oculta de 5 letras en máximo 6 intentos usando pistas de color.',
    route: '/wordle',
    ready: true,
    accentColor: '#22c55e',
    bgGradient: 'linear-gradient(135deg, #064e3b 0%, #0f172a 100%)',
  },
  {
    id: 'minesweeper',
    title: 'Buscaminas',
    subtitle: 'Despeja el tablero',
    category: 'Estrategia',
    description: 'Descubre todas las casillas seguras usando las pistas numéricas sin detonar ninguna mina.',
    route: '/buscaminas',
    ready: true,
    accentColor: '#f59e0b',
    bgGradient: 'linear-gradient(135deg, #78350f 0%, #0f172a 100%)',
  },
  {
    id: 'snake',
    title: 'Neon Snake',
    subtitle: 'Arcade de reflejos',
    category: 'Arcade',
    description: 'Controla la serpiente, come manzanas para crecer y supera tu récord sin chocar.',
    route: '/snake',
    ready: true,
    accentColor: '#06b6d4',
    bgGradient: 'linear-gradient(135deg, #164e63 0%, #0f172a 100%)',
  },
  {
    id: 'match3',
    title: 'Gem Crush',
    subtitle: 'Combina 3 o más',
    category: 'Puzzle',
    description: 'Intercambia gemas para formar líneas de 3, 4 o 5 piezas y desatar combos en cascada.',
    route: '/match3',
    ready: true,
    accentColor: '#ec4899',
    bgGradient: 'linear-gradient(135deg, #831843 0%, #0f172a 100%)',
  },
  {
    id: 'dash',
    title: 'Cyber Dash',
    subtitle: 'Salta al ritmo',
    category: 'Ritmo',
    description: 'Esquiva púas y salta entre plataformas con un solo toque al compás de la música electrónica.',
    route: '/dash',
    ready: true,
    accentColor: '#38bdf8',
    bgGradient: 'linear-gradient(135deg, #1e1b4b 0%, #0f172a 100%)',
  },
  {
    id: 'tetris',
    title: 'Neon Blocks',
    subtitle: 'Encaja y limpia líneas',
    category: 'Clásico',
    description: 'Rota y acomoda tetrominós neón para completar filas horizontales antes de que se llene el tablero.',
    route: '/tetris',
    ready: true,
    accentColor: '#a855f7',
    bgGradient: 'linear-gradient(135deg, #4c1d95 0%, #0f172a 100%)',
  },
];
