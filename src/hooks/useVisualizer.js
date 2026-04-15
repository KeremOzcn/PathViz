import { useState, useRef, useCallback } from 'react';
import { bfs } from '../algorithms/bfs.js';
import { dfs } from '../algorithms/dfs.js';
import { dijkstra } from '../algorithms/dijkstra.js';
import { reconstructPath } from '../algorithms/pathReconstructor.js';
import { ALGO_TYPES, CELL_STATES } from '../utils/constants.js';

export function useVisualizer(grid, setGrid) {
  const [isRunning, setIsRunning] = useState(false);
  const [speed, setSpeed] = useState(25);
  const [stats, setStats] = useState(null);
  const runRef = useRef(true);

  const executeAlgorithm = useCallback((algorithm, currentGrid, startNode, endNode) => {
    if (algorithm === ALGO_TYPES.BFS) return bfs(currentGrid, startNode, endNode);
    if (algorithm === ALGO_TYPES.DFS) return dfs(currentGrid, startNode, endNode);
    if (algorithm === ALGO_TYPES.DIJKSTRA) return dijkstra(currentGrid, startNode, endNode);
    return null;
  }, []);

  const getRunResult = useCallback((algorithm, currentGrid) => {
    const startNode = currentGrid.flat().find(cell => cell.state === CELL_STATES.START);
    const endNode = currentGrid.flat().find(cell => cell.state === CELL_STATES.END);

    if (!startNode || !endNode) return null;

    const startedAt = performance.now();
    const result = executeAlgorithm(algorithm, currentGrid, startNode, endNode);
    const endedAt = performance.now();

    if (!result) return null;

    const path = result.found ? reconstructPath(result.parent, endNode) : [];
    return {
      result,
      path,
      found: result.found,
      visitedNodes: result.visitedOrder.length,
      pathLength: path.length,
      totalDistance: result.totalDistance ?? path.length,
      time: Number((endedAt - startedAt).toFixed(2)),
    };
  }, [executeAlgorithm]);

  const animate = useCallback((visitedOrder, path, totalDistance) => {
    setIsRunning(true);
    runRef.current = true;

    let i = 0;
    const startTime = Date.now();

    const animateStep = () => {
      if (!runRef.current) {
        setIsRunning(false);
        return;
      }

      const cellsPerFrame = Math.max(1, Math.floor(speed / 2)); // Adjust cells per frame based on speed

      for (let j = 0; j < cellsPerFrame && i < visitedOrder.length; j++, i++) {
        const [row, col, state] = visitedOrder[i];
        setGrid(g => {
          const newGrid = [...g];
          newGrid[row] = [...newGrid[row]];
          const currentState = newGrid[row][col].state;
          if (currentState !== CELL_STATES.START && currentState !== CELL_STATES.END) {
            newGrid[row][col] = { ...newGrid[row][col], state };
          }
          return newGrid;
        });
      }

      if (i < visitedOrder.length) {
        requestAnimationFrame(animateStep);
      } else {
        // Animate path
        let pathIndex = 0;
        const animatePath = () => {
          if (!runRef.current) {
            setIsRunning(false);
            return;
          }

          const pathCellsPerFrame = Math.max(1, Math.floor(speed / 2));

          for (let j = 0; j < pathCellsPerFrame && pathIndex < path.length; j++, pathIndex++) {
            const [row, col] = path[pathIndex];
            setGrid(g => {
              const newGrid = [...g];
              newGrid[row] = [...newGrid[row]];
              const currentState = newGrid[row][col].state;
              if (currentState !== CELL_STATES.START && currentState !== CELL_STATES.END) {
                newGrid[row][col] = { ...newGrid[row][col], state: CELL_STATES.PATH };
              }
              return newGrid;
            });
          }

          if (pathIndex < path.length) {
            requestAnimationFrame(animatePath);
          } else {
            setIsRunning(false);
            const endTime = Date.now();
            setStats({
              visitedNodes: visitedOrder.length,
              pathLength: path.length,
              totalDistance: totalDistance || path.length,
              time: endTime - startTime,
            });
          }
        };

        if (path.length > 0) {
          requestAnimationFrame(animatePath);
        } else {
          setIsRunning(false);
          const endTime = Date.now();
          setStats({
            visitedNodes: visitedOrder.length,
            pathLength: 0,
            totalDistance: 0,
            time: endTime - startTime,
          });
        }
      }
    };

    requestAnimationFrame(animateStep);
  }, [speed, setGrid]);

  const runAlgorithm = useCallback((algorithm) => {
    if (isRunning) return;
    const run = getRunResult(algorithm, grid);
    if (!run) return;

    if (run.found) {
      animate(run.result.visitedOrder, run.path, run.totalDistance);
    } else {
      animate(run.result.visitedOrder, [], 0);
    }
  }, [grid, isRunning, animate, getRunResult]);

  const runBenchmark = useCallback(() => {
    if (isRunning) return [];
    const algorithms = [ALGO_TYPES.BFS, ALGO_TYPES.DFS, ALGO_TYPES.DIJKSTRA];
    const results = [];

    for (const algorithm of algorithms) {
      const run = getRunResult(algorithm, grid);
      if (!run) continue;
      results.push({
        algorithm,
        found: run.found,
        visitedNodes: run.visitedNodes,
        pathLength: run.pathLength,
        totalDistance: run.totalDistance,
        time: run.time,
      });
    }

    return results;
  }, [grid, isRunning, getRunResult]);

  const stop = useCallback(() => {
    runRef.current = false;
    setIsRunning(false);
  }, []);

  const clearStats = useCallback(() => {
    setStats(null);
  }, []);

  return {
    isRunning,
    speed,
    setSpeed,
    stats,
    clearStats,
    runAlgorithm,
    runBenchmark,
    stop,
  };
}
