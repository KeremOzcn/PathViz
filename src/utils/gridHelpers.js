// Grid helper functions

import { GRID_ROWS, GRID_COLS, CELL_STATES } from './constants.js';

/**
 * Create a new grid with given dimensions
 * @param {number} rows
 * @param {number} cols
 * @returns {Array<Array<Object>>} 2D grid array
 */
export function createGrid(rows = GRID_ROWS, cols = GRID_COLS) {
  const grid = [];
  for (let row = 0; row < rows; row++) {
    const currentRow = [];
    for (let col = 0; col < cols; col++) {
      currentRow.push({
        row,
        col,
        state: CELL_STATES.EMPTY,
        distance: Infinity,
        parent: null,
      });
    }
    grid.push(currentRow);
  }
  return grid;
}

/**
 * Check if cell coordinates are valid
 * @param {number} row
 * @param {number} col
 * @param {number} rows
 * @param {number} cols
 * @returns {boolean}
 */
export function isValidCell(row, col, rows, cols) {
  return row >= 0 && row < rows && col >= 0 && col < cols;
}

/**
 * Get valid neighbors for a cell
 * @param {Array<Array<Object>>} grid
 * @param {Object} node
 * @param {Array<Array<number>>} directions
 * @returns {Array<Object>} array of neighbor nodes
 */
export function getNeighbors(grid, node, directions) {
  const neighbors = [];
  const rows = grid.length;
  const cols = grid[0].length;

  for (const [dr, dc] of directions) {
    const newRow = node.row + dr;
    const newCol = node.col + dc;

    if (isValidCell(newRow, newCol, rows, cols)) {
      const neighbor = grid[newRow][newCol];
      if (neighbor.state !== CELL_STATES.WALL) {
        neighbors.push(neighbor);
      }
    }
  }

  return neighbors;
}

/**
 * Deep copy of grid
 * @param {Array<Array<Object>>} grid
 * @returns {Array<Array<Object>>}
 */
export function copyGrid(grid) {
  return grid.map(row => row.map(cell => ({ ...cell })));
}

/**
 * Clear path and visiting states, keep walls
 * @param {Array<Array<Object>>} grid
 */
export function clearPath(grid) {
  for (let row = 0; row < grid.length; row++) {
    for (let col = 0; col < grid[0].length; col++) {
      const cell = grid[row][col];
      if (cell.state === CELL_STATES.VISITING || cell.state === CELL_STATES.VISITED || cell.state === CELL_STATES.PATH) {
        cell.state = CELL_STATES.EMPTY;
        cell.distance = Infinity;
        cell.parent = null;
      }
    }
  }
}

/**
 * Reset entire grid to empty, except start and end
 * @param {Array<Array<Object>>} grid
 */
export function resetGrid(grid) {
  for (let row = 0; row < grid.length; row++) {
    for (let col = 0; col < grid[0].length; col++) {
      const cell = grid[row][col];
      cell.state = CELL_STATES.EMPTY;
      cell.distance = Infinity;
      cell.parent = null;
    }
  }
}

/**
 * Set start position
 * @param {Array<Array<Object>>} grid
 * @param {number} row
 * @param {number} col
 */
export function setStart(grid, row, col) {
  // Clear old start
  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[0].length; c++) {
      if (grid[r][c].state === CELL_STATES.START) {
        grid[r][c].state = CELL_STATES.EMPTY;
      }
    }
  }
  // Set new start
  grid[row][col].state = CELL_STATES.START;
  grid[row][col].distance = 0;
}

/**
 * Set end position
 * @param {Array<Array<Object>>} grid
 * @param {number} row
 * @param {number} col
 */
export function setEnd(grid, row, col) {
  // Clear old end
  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[0].length; c++) {
      if (grid[r][c].state === CELL_STATES.END) {
        grid[r][c].state = CELL_STATES.EMPTY;
      }
    }
  }
  // Set new end
  grid[row][col].state = CELL_STATES.END;
}

/**
 * Toggle wall at position
 * @param {Array<Array<Object>>} grid
 * @param {number} row
 * @param {number} col
 */
export function toggleWall(grid, row, col) {
  const cell = grid[row][col];
  if (cell.state === CELL_STATES.EMPTY) {
    cell.state = CELL_STATES.WALL;
  } else if (cell.state === CELL_STATES.WALL) {
    cell.state = CELL_STATES.EMPTY;
  }
  // Don't toggle if start or end
}

/**
 * Get start node
 * @param {Array<Array<Object>>} grid
 * @returns {Object|null}
 */
export function getStartNode(grid) {
  for (let row = 0; row < grid.length; row++) {
    for (let col = 0; col < grid[0].length; col++) {
      if (grid[row][col].state === CELL_STATES.START) {
        return grid[row][col];
      }
    }
  }
  return null;
}

/**
 * Get end node
 * @param {Array<Array<Object>>} grid
 * @returns {Object|null}
 */
export function getEndNode(grid) {
  for (let row = 0; row < grid.length; row++) {
    for (let col = 0; col < grid[0].length; col++) {
      if (grid[row][col].state === CELL_STATES.END) {
        return grid[row][col];
      }
    }
  }
  return null;
}