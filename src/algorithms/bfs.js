import { getNeighbors } from '../utils/gridHelpers.js';
import { DIRECTIONS_4 } from '../utils/constants.js';

/**
 * Breadth-First Search algorithm
 * Explores nodes level by level, guarantees shortest path in unweighted graphs
 * Uses FIFO queue
 * Time complexity: O(V + E)
 * @param {Array<Array<Object>>} grid - 2D grid
 * @param {Object} startNode - Start node
 * @param {Object} endNode - End node
 * @returns {Object} { visitedOrder: [[row, col, state], ...], parent: 2D array, found: boolean }
 */
export function bfs(grid, startNode, endNode) {
  const rows = grid.length;
  const cols = grid[0].length;
  const visited = Array.from({ length: rows }, () => Array(cols).fill(false));
  const parent = Array.from({ length: rows }, () => Array(cols).fill(null));
  const queue = [];
  const visitedOrder = [];

  // Initialize
  queue.push(startNode);
  visited[startNode.row][startNode.col] = true;
  visitedOrder.push([startNode.row, startNode.col, 'visiting']);

  while (queue.length > 0) {
    const current = queue.shift();

    // Mark as visited
    visitedOrder.push([current.row, current.col, 'visited']);

    // Check if end found
    if (current.row === endNode.row && current.col === endNode.col) {
      return { visitedOrder, parent, found: true };
    }

    // Explore neighbors
    const neighbors = getNeighbors(grid, current, DIRECTIONS_4);
    for (const neighbor of neighbors) {
      if (!visited[neighbor.row][neighbor.col]) {
        visited[neighbor.row][neighbor.col] = true;
        parent[neighbor.row][neighbor.col] = current;
        queue.push(neighbor);
        visitedOrder.push([neighbor.row, neighbor.col, 'visiting']);
      }
    }
  }

  return { visitedOrder, parent, found: false };
}