/**
 * Reconstruct path from parent array
 * @param {Array<Array<Object|null>>} parent - 2D parent array
 * @param {Object} endNode - End node
 * @returns {Array<Array<number>>} Array of [row, col] coordinates from start to end
 */
export function reconstructPath(parent, endNode) {
  const path = [];
  let current = endNode;

  while (current) {
    path.unshift([current.row, current.col]);
    current = parent[current.row][current.col];
  }

  return path;
}