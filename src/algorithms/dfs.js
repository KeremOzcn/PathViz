import { getNeighbors } from '../utils/gridHelpers.js';
import { DIRECTIONS_4 } from '../utils/constants.js';

/**
 * Depth-First Search algorithm
 * Explores as deep as possible before backtracking
 * Does not guarantee shortest path, but memory efficient
 * Uses LIFO stack
 * Time complexity: O(V + E)
 * @param {Array<Array<Object>>} grid - 2D grid
 * @param {Object} startNode - Start node
 * @param {Object} endNode - End node
 * @returns {Object} { visitedOrder: [[row, col, state], ...], parent: 2D array, found: boolean }
 */
export function dfs(grid, startNode, endNode) {
  const rows = grid.length;
  const cols = grid[0].length;
  const visited = Array.from({ length: rows }, () => Array(cols).fill(false));
  const parent = Array.from({ length: rows }, () => Array(cols).fill(null));
  const stack = [];
  const visitedOrder = [];

  // Initialize
  stack.push(startNode);
  visited[startNode.row][startNode.col] = true;
  visitedOrder.push([startNode.row, startNode.col, 'visiting']);

  while (stack.length > 0) {
    const current = stack.pop();

    // Mark as visited
    visitedOrder.push([current.row, current.col, 'visited']);

    // Check if end found
    if (current.row === endNode.row && current.col === endNode.col) {
      return { visitedOrder, parent, found: true };
    }

    // Explore neighbors (reverse order for consistency)
    const neighbors = getNeighbors(grid, current, DIRECTIONS_4).reverse();
    for (const neighbor of neighbors) {
      if (!visited[neighbor.row][neighbor.col]) {
        visited[neighbor.row][neighbor.col] = true;
        parent[neighbor.row][neighbor.col] = current;
        stack.push(neighbor);
        visitedOrder.push([neighbor.row, neighbor.col, 'visiting']);
      }
    }
  }

  return { visitedOrder, parent, found: false };
}