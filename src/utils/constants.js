// Grid constants
export const GRID_ROWS = 25;
export const GRID_COLS = 45;
export const CELL_SIZE = 24;

// Colors (Dark Theme)
export const COLORS = {
  START: '#22c55e',
  END: '#ef4444',
  WALL: '#475569',
  EMPTY: '#151c2c',
  VISITING: '#38bdf8',
  VISITED: '#6366f1',
  PATH: '#facc15',
  BACKGROUND: '#0a0e17',
  PANEL: '#111827',
  PANEL_BORDER: '#1e293b',
  TEXT: '#e2e8f0',
  TEXT_MUTED: '#94a3b8',
  ACCENT: '#38bdf8',
};

// Directions
export const DIRECTIONS_4 = [
  [-1, 0], // up
  [1, 0],  // down
  [0, -1], // left
  [0, 1],  // right
];

export const DIRECTIONS_8 = [
  ...DIRECTIONS_4,
  [-1, -1], // up-left
  [-1, 1],  // up-right
  [1, -1],  // down-left
  [1, 1],   // down-right
];

// Weights for Dijkstra
export const WEIGHTS = {
  ORTHOGONAL: 1.0,
  DIAGONAL: Math.sqrt(2),
};

// Algorithm types
export const ALGO_TYPES = {
  BFS: 'BFS',
  DFS: 'DFS',
  DIJKSTRA: 'DIJKSTRA',
};

// Cell states
export const CELL_STATES = {
  EMPTY: 'empty',
  WALL: 'wall',
  START: 'start',
  END: 'end',
  VISITING: 'visiting',
  VISITED: 'visited',
  PATH: 'path',
};