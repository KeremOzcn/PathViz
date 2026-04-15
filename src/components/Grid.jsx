import React from 'react';
import Cell from './Cell.jsx';

function Grid({ grid, onMouseDown, onMouseEnter, onMouseUp }) {
  return (
    <div
      className="inline-block border-2 border-gray-600 p-2 bg-gray-800 rounded-lg shadow-lg"
      onMouseUp={onMouseUp}
      onMouseLeave={onMouseUp}
      style={{ userSelect: 'none' }}
    >
      {grid.map((row, rowIndex) => (
        <div key={rowIndex} className="flex">
          {row.map((cell, colIndex) => (
            <Cell
              key={`${rowIndex}-${colIndex}`}
              cell={cell}
              onMouseDown={onMouseDown}
              onMouseEnter={onMouseEnter}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

export default Grid;