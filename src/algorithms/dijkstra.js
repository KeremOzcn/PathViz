import { getNeighbors } from '../utils/gridHelpers.js';
import { DIRECTIONS_4, DIRECTIONS_8, WEIGHTS } from '../utils/constants.js';

/**
 * MinHeap implementation for Dijkstra's algorithm
 * Priority queue with min distance
 */
class MinHeap {
  constructor() {
    this.heap = [];
  }

  push(item) {
    this.heap.push(item);
    this._bubbleUp(this.heap.length - 1);
  }

  pop() {
    if (this.heap.length === 1) return this.heap.pop();
    const min = this.heap[0];
    this.heap[0] = this.heap.pop();
    this._sinkDown(0);
    return min;
  }

  size() {
    return this.heap.length;
  }

  _bubbleUp(index) {
    while (index > 0) {
      const parentIndex = Math.floor((index - 1) / 2);
      if (this.heap[index].distance < this.heap[parentIndex].distance) {
        [this.heap[index], this.heap[parentIndex]] = [this.heap[parentIndex], this.heap[index]];
        index = parentIndex;
      } else {
        break;
      }
    }
  }

  _sinkDown(index) {
    const length = this.heap.length;
    while (true) {
      let left = 2 * index + 1;
      let right = 2 * index + 2;
      let smallest = index;

      if (left < length && this.heap[left].distance < this.heap[smallest].distance) {
        smallest = left;
      }
      if (right < length && this.heap[right].distance < this.heap[smallest].distance) {
        smallest = right;
      }

      if (smallest !== index) {
        [this.heap[index], this.heap[smallest]] = [this.heap[smallest], this.heap[index]];
        index = smallest;
      } else {
        break;
      }
    }
  }
}

/**
 * Dijkstra's algorithm
 * Finds shortest path in weighted graphs
 * Uses priority queue (min heap)
 * Time complexity: O((V + E) log V)
 * @param {Array<Array<Object>>} grid - 2D grid
 * @param {Object} startNode - Start node
 * @param {Object} endNode - End node
 * @returns {Object} { visitedOrder, parent, found, totalDistance }
 */
export function dijkstra(grid, startNode, endNode) {
  const rows = grid.length;
  const cols = grid[0].length;
  const dist = Array.from({ length: rows }, () => Array(cols).fill(Infinity));
  const parent = Array.from({ length: rows }, () => Array(cols).fill(null));
  const pq = new MinHeap();
  const visitedOrder = [];

  // Initialize
  dist[startNode.row][startNode.col] = 0;
  pq.push({ ...startNode, distance: 0 });
  visitedOrder.push([startNode.row, startNode.col, 'visiting']);

  while (pq.size() > 0) {
    const current = pq.pop();

    // Mark as visited
    visitedOrder.push([current.row, current.col, 'visited']);

    // Check if end found
    if (current.row === endNode.row && current.col === endNode.col) {
      return { visitedOrder, parent, found: true, totalDistance: dist[endNode.row][endNode.col] };
    }

    // Explore neighbors
    const neighbors = getNeighbors(grid, current, DIRECTIONS_8);
    for (const neighbor of neighbors) {
      // Determine weight: orthogonal = 1.0, diagonal = √2
      const isOrthogonal = DIRECTIONS_4.some(([dr, dc]) =>
        dr === neighbor.row - current.row && dc === neighbor.col - current.col
      );
      const weight = isOrthogonal ? WEIGHTS.ORTHOGONAL : WEIGHTS.DIAGONAL;
      const newDist = dist[current.row][current.col] + weight;

      if (newDist < dist[neighbor.row][neighbor.col]) {
        dist[neighbor.row][neighbor.col] = newDist;
        parent[neighbor.row][neighbor.col] = current;
        pq.push({ ...neighbor, distance: newDist });
        visitedOrder.push([neighbor.row, neighbor.col, 'visiting']);
      }
    }
  }

  return { visitedOrder, parent, found: false, totalDistance: Infinity };
}