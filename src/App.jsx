import React, { useState } from 'react';
import Grid from './components/Grid.jsx';
import Controls from './components/Controls.jsx';
import Stats from './components/Stats.jsx';
import Legend from './components/Legend.jsx';
import AlgoInfo from './components/AlgoInfo.jsx';
import { useGrid } from './hooks/useGrid.js';
import { useVisualizer } from './hooks/useVisualizer.js';
import { generateMaze } from './utils/mazeGenerator.js';
import { copyGrid } from './utils/gridHelpers.js';
import { ALGO_TYPES } from './utils/constants.js';

function App() {
  const [selectedAlgo, setSelectedAlgo] = useState(ALGO_TYPES.BFS);
  const [benchmarkResults, setBenchmarkResults] = useState([]);
  const { grid, setGrid, reset, clear, handleMouseDown, handleMouseEnter, handleMouseUp } = useGrid();
  const { isRunning, speed, setSpeed, stats, clearStats, runAlgorithm, runBenchmark, stop } = useVisualizer(grid, setGrid);

  const handleRun = () => {
    setBenchmarkResults([]);
    clearStats();
    runAlgorithm(selectedAlgo);
  };

  const handleRunBenchmark = () => {
    clearStats();
    const results = runBenchmark();
    setBenchmarkResults(results);
  };

  const handleClear = () => {
    setBenchmarkResults([]);
    clearStats();
    clear();
  };

  const handleReset = () => {
    setBenchmarkResults([]);
    clearStats();
    reset();
  };

  const handleGenerateMaze = () => {
    setBenchmarkResults([]);
    clearStats();
    const newGrid = copyGrid(grid);
    generateMaze(newGrid);
    setGrid(newGrid);
  };

  return (
    <div className="min-h-screen bg-gray-900 p-4">
      <h1 className="text-4xl font-bold text-center text-white mb-8">PathViz — İnteraktif Arama Görselleştirici</h1>
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-4">
        <div className="lg:col-span-3 flex justify-center">
          <Grid
            grid={grid}
            onMouseDown={handleMouseDown}
            onMouseEnter={handleMouseEnter}
            onMouseUp={handleMouseUp}
          />
        </div>
        <div className="space-y-4">
          <Controls
            selectedAlgo={selectedAlgo}
            setSelectedAlgo={setSelectedAlgo}
            speed={speed}
            setSpeed={setSpeed}
            onRun={handleRun}
            onRunBenchmark={handleRunBenchmark}
            onStop={stop}
            onClear={handleClear}
            onReset={handleReset}
            onGenerateMaze={handleGenerateMaze}
            isRunning={isRunning}
          />
          <AlgoInfo selectedAlgo={selectedAlgo} />
          <Stats stats={stats} benchmarkResults={benchmarkResults} />
          <Legend />
        </div>
      </div>
    </div>
  );
}

export default App;
