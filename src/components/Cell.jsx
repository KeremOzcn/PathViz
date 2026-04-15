import React from 'react';
import { CELL_STATES, COLORS, CELL_SIZE } from '../utils/constants.js';

function Cell({ cell, onMouseDown, onMouseEnter }) {
  const getColor = () => {
    switch (cell.state) {
      case CELL_STATES.START: return COLORS.START;
      case CELL_STATES.END: return COLORS.END;
      case CELL_STATES.WALL: return COLORS.WALL;
      case CELL_STATES.EMPTY: return COLORS.EMPTY;
      case CELL_STATES.VISITING: return COLORS.VISITING;
      case CELL_STATES.VISITED: return COLORS.VISITED;
      case CELL_STATES.PATH: return COLORS.PATH;
      default: return COLORS.EMPTY;
    }
  };

  const getIcon = () => {
    if (cell.state === CELL_STATES.START) return '▶';
    if (cell.state === CELL_STATES.END) return '◆';
    return '';
  };

  return (
    <div
      className="cell border border-gray-700 flex items-center justify-center text-white font-bold select-none transition-colors duration-75 cursor-pointer"
      style={{
        width: CELL_SIZE,
        height: CELL_SIZE,
        backgroundColor: getColor(),
        boxShadow: (cell.state === CELL_STATES.START || cell.state === CELL_STATES.END || cell.state === CELL_STATES.PATH)
          ? `0 0 8px ${getColor()}` : 'none',
      }}
      onMouseDown={(e) => onMouseDown(cell.row, cell.col, e.button)}
      onMouseEnter={() => onMouseEnter(cell.row, cell.col)}
    >
      {getIcon()}
    </div>
  );
}

export default Cell;