export type ObstacleKind = 'spike' | 'block' | 'pad';

export interface LevelObstacle {
  x: number;
  y: number;
  w: number;
  h: number;
  kind: ObstacleKind;
}

export const UNIT = 42;
export const LEVEL_LENGTH_UNITS = 155;

export const LEVEL_OBSTACLES: LevelObstacle[] = [
  { x: 14, y: 0, w: 1, h: 1, kind: 'spike' },
  { x: 23, y: 0, w: 1, h: 1, kind: 'spike' },
  { x: 24, y: 0, w: 1, h: 1, kind: 'spike' },
  { x: 34, y: 0, w: 1, h: 1, kind: 'block' },
  { x: 38, y: 0, w: 1, h: 2, kind: 'block' },
  { x: 42, y: 0, w: 3, h: 2, kind: 'block' },
  { x: 43, y: 2, w: 1, h: 1, kind: 'spike' },
  { x: 51, y: 0, w: 1, h: 0.35, kind: 'pad' },
  { x: 53, y: 0, w: 2, h: 1, kind: 'spike' },
  { x: 56, y: 2, w: 4, h: 1, kind: 'block' },
  { x: 66, y: 0, w: 1, h: 1, kind: 'spike' },
  { x: 72, y: 0, w: 1, h: 1, kind: 'spike' },
  { x: 73, y: 0, w: 1, h: 1, kind: 'spike' },
  { x: 80, y: 0, w: 1, h: 1, kind: 'block' },
  { x: 81, y: 0, w: 1, h: 1, kind: 'spike' },
  { x: 82, y: 0, w: 1, h: 1, kind: 'block' },
  { x: 90, y: 0, w: 1, h: 1, kind: 'block' },
  { x: 94, y: 1, w: 3, h: 1, kind: 'block' },
  { x: 94, y: 0, w: 3, h: 1, kind: 'spike' },
  { x: 100, y: 2, w: 4, h: 1, kind: 'block' },
  { x: 100, y: 0, w: 4, h: 1, kind: 'spike' },
  { x: 111, y: 0, w: 1, h: 0.35, kind: 'pad' },
  { x: 113, y: 0, w: 3, h: 1, kind: 'spike' },
  { x: 117, y: 2, w: 2, h: 1, kind: 'block' },
  { x: 124, y: 0, w: 1, h: 1, kind: 'spike' },
  { x: 125, y: 0, w: 1, h: 1, kind: 'spike' },
  { x: 132, y: 0, w: 1, h: 1, kind: 'block' },
  { x: 136, y: 0, w: 1, h: 2, kind: 'block' },
  { x: 141, y: 0, w: 1, h: 1, kind: 'spike' },
  { x: 142, y: 0, w: 1, h: 1, kind: 'spike' },
];
