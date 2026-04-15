import { CELL_STATES } from './constants.js';

/**
 * Generate maze using Recursive Backtracking algorithm
 * @param {Array<Array<Object>>} grid - 2D grid
 */
export function generateMaze(grid) {
  const rows = grid.length;
  const cols = grid[0].length;

  // Clear grid to walls, keep start and end
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      if (grid[row][col].state !== CELL_STATES.START && grid[row][col].state !== CELL_STATES.END) {
        grid[row][col].state = CELL_STATES.WALL;
      }
    }
  }

  // Recursive backtracking
  const stack = [];
  const startRow = 1;
  const startCol = 1;

  // Ensure start position is empty
  if (grid[startRow][startCol].state !== CELL_STATES.START && grid[startRow][startCol].state !== CELL_STATES.END) {
    grid[startRow][startCol].state = CELL_STATES.EMPTY;
  }

  stack.push([startRow, startCol]);

  while (stack.length > 0) {
    const [currentRow, currentCol] = stack[stack.length - 1];
    const neighbors = getUnvisitedNeighbors(currentRow, currentCol, grid);

    if (neighbors.length > 0) {
      const [nextRow, nextCol] = neighbors[Math.floor(Math.random() * neighbors.length)];

      // Remove wall between current and next
      const wallRow = Math.floor((currentRow + nextRow) / 2);
      const wallCol = Math.floor((currentCol + nextCol) / 2);
      if (grid[wallRow][wallCol].state !== CELL_STATES.START && grid[wallRow][wallCol].state !== CELL_STATES.END) {
        grid[wallRow][wallCol].state = CELL_STATES.EMPTY;
      }
      if (grid[nextRow][nextCol].state !== CELL_STATES.START && grid[nextRow][nextCol].state !== CELL_STATES.END) {
        grid[nextRow][nextCol].state = CELL_STATES.EMPTY;
      }

      stack.push([nextRow, nextCol]);
    } else {
      stack.pop();
    }
  }

  // Ensure start and end are accessible
  // Additional carving if needed
}

/**
 * Get unvisited neighbors for maze generation
 * @param {number} row
 * @param {number} col
 * @param {Array<Array<Object>>} grid
 * @returns {Array<Array<number>>}
 */
function getUnvisitedNeighbors(row, col, grid) {
  const directions = [
    [-2, 0], // up
    [2, 0],  // down
    [0, -2], // left
    [0, 2],  // right
  ];
  const neighbors = [];
  const rows = grid.length;
  const cols = grid[0].length;

  for (const [dr, dc] of directions) {
    const newRow = row + dr;
    const newCol = col + dc;
    if (newRow >= 0 && newRow < rows && newCol >= 0 && newCol < cols) {
      const cell = grid[newRow][newCol];
      if (cell.state === CELL_STATES.WALL) {
        neighbors.push([newRow, newCol]);
      }
    }
  }

  return neighbors;
}