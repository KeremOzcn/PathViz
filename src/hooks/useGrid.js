import { useState, useCallback } from 'react';
import { createGrid, setStart, setEnd, toggleWall, getStartNode, getEndNode, clearPath, copyGrid } from '../utils/gridHelpers.js';
import { GRID_ROWS, GRID_COLS, CELL_STATES } from '../utils/constants.js';

export function useGrid() {
  const [grid, setGrid] = useState(() => {
    const g = createGrid();
    setStart(g, 5, 10);
    setEnd(g, 20, 35);
    return g;
  });

  const [isMousePressed, setIsMousePressed] = useState(false);
  const [dragMode, setDragMode] = useState(null); // 'wall', 'start', 'end'

  const reset = useCallback(() => {
    setGrid(() => {
      const newGrid = createGrid();
      setStart(newGrid, 5, 10);
      setEnd(newGrid, 20, 35);
      return newGrid;
    });
  }, []);

  const clear = useCallback(() => {
    setGrid(g => {
      const newGrid = copyGrid(g);
      clearPath(newGrid);
      return newGrid;
    });
  }, []);

  const handleMouseDown = useCallback((row, col, button) => {
    setIsMousePressed(true);
    const cell = grid[row][col];

    if (button === 0) { // Left click
      if (cell.state === CELL_STATES.START) {
        setDragMode('start');
      } else if (cell.state === CELL_STATES.END) {
        setDragMode('end');
      } else {
        setDragMode('wall');
        setGrid(g => {
          const newGrid = copyGrid(g);
          toggleWall(newGrid, row, col);
          return newGrid;
        });
      }
    }
  }, [grid]);

  const handleMouseEnter = useCallback((row, col) => {
    if (!isMousePressed) return;

    setGrid(g => {
      const newGrid = copyGrid(g);

      if (dragMode === 'start') {
        setStart(newGrid, row, col);
      } else if (dragMode === 'end') {
        setEnd(newGrid, row, col);
      } else if (dragMode === 'wall') {
        toggleWall(newGrid, row, col);
      }

      return newGrid;
    });
  }, [isMousePressed, dragMode]);

  const handleMouseUp = useCallback(() => {
    setIsMousePressed(false);
    setDragMode(null);
  }, []);

  return {
    grid,
    setGrid,
    reset,
    clear,
    startNode: getStartNode(grid),
    endNode: getEndNode(grid),
    handleMouseDown,
    handleMouseEnter,
    handleMouseUp,
  };
}