export type ObstacleKind = 'spike' | 'block' | 'pad';

export interface LevelObstacle {
  x: number;
  y: number;
  w: number;
  h: number;
  kind: ObstacleKind;
}

export const UNIT = 42;
export const LEVEL_LENGTH_UNITS = 160;

export const LEVEL_OBSTACLES: LevelObstacle[] = [
  // Calentamiento
  { x: 14, y: 0, w: 1, h: 1, kind: 'spike' },
  { x: 23, y: 0, w: 1, h: 1, kind: 'spike' },
  { x: 24, y: 0, w: 1, h: 1, kind: 'spike' },

  // Escalera amplia y fluida (3 niveles de altura)
  { x: 33, y: 0, w: 3, h: 1, kind: 'block' },
  { x: 38, y: 0, w: 3, h: 2, kind: 'block' },
  { x: 43, y: 0, w: 5, h: 2, kind: 'block' },
  { x: 46, y: 2, w: 1, h: 1, kind: 'spike' },

  // Trampolín amarillo
  { x: 54, y: 0, w: 1, h: 0.35, kind: 'pad' },
  { x: 56, y: 0, w: 2, h: 1, kind: 'spike' },
  { x: 59, y: 2, w: 4, h: 1, kind: 'block' },

  // Sección rítmica
  { x: 69, y: 0, w: 1, h: 1, kind: 'spike' },
  { x: 75, y: 0, w: 1, h: 1, kind: 'spike' },
  { x: 76, y: 0, w: 1, h: 1, kind: 'spike' },
  { x: 83, y: 0, w: 2, h: 1, kind: 'block' },
  { x: 85, y: 0, w: 1, h: 1, kind: 'spike' },
  { x: 86, y: 0, w: 2, h: 1, kind: 'block' },

  // Puente aéreo
  { x: 94, y: 0, w: 2, h: 1, kind: 'block' },
  { x: 98, y: 1, w: 4, h: 1, kind: 'block' },
  { x: 98, y: 0, w: 4, h: 1, kind: 'spike' },
  { x: 105, y: 2, w: 4, h: 1, kind: 'block' },
  { x: 105, y: 0, w: 4, h: 1, kind: 'spike' },

  // Clímax final
  { x: 116, y: 0, w: 1, h: 0.35, kind: 'pad' },
  { x: 118, y: 0, w: 3, h: 1, kind: 'spike' },
  { x: 122, y: 2, w: 3, h: 1, kind: 'block' },
  { x: 129, y: 0, w: 1, h: 1, kind: 'spike' },
  { x: 130, y: 0, w: 1, h: 1, kind: 'spike' },
  { x: 137, y: 0, w: 2, h: 1, kind: 'block' },
  { x: 141, y: 0, w: 2, h: 2, kind: 'block' },
  { x: 147, y: 0, w: 1, h: 1, kind: 'spike' },
  { x: 148, y: 0, w: 1, h: 1, kind: 'spike' },
];
