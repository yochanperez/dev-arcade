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
    description: 'Adivina la palabra oculta de 5 letras sobre animales, comida, naturaleza y objetos cotidianos en 6 intentos.',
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
    ready: false,
    accentColor: '#f59e0b',
    bgGradient: 'linear-gradient(135deg, #78350f 0%, #0f172a 100%)',
  },
  {
    id: 'snake',
    title: 'Neon Snake',
    subtitle: 'Arcade de reflejos',
    category: 'Arcade',
    description: 'Controla la serpiente, come manzanas para crecer y supera tu récord sin chocar contra las paredes.',
    route: '/snake',
    ready: false,
    accentColor: '#06b6d4',
    bgGradient: 'linear-gradient(135deg, #164e63 0%, #0f172a 100%)',
  },
  {
    id: 'match3',
    title: 'Gem Crush',
    subtitle: 'Combina 3 o más',
    category: 'Puzzle',
    description: 'Intercambia gemas y frutas para formar líneas de 3, 4 o 5 piezas y desatar combos en cascada.',
    route: '/match3',
    ready: false,
    accentColor: '#ec4899',
    bgGradient: 'linear-gradient(135deg, #831843 0%, #0f172a 100%)',
  },
  {
    id: 'empty-1',
    title: 'Canal Vacío',
    subtitle: 'Próximamente',
    category: 'Próximamente',
    description: 'Nuevo minijuego en camino.',
    route: '/',
    ready: false,
    accentColor: '#64748b',
    bgGradient: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
  },
  {
    id: 'empty-2',
    title: 'Canal Vacío',
    subtitle: 'Próximamente',
    category: 'Próximamente',
    description: 'Nuevo minijuego en camino.',
    route: '/',
    ready: false,
    accentColor: '#64748b',
    bgGradient: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
  },
];