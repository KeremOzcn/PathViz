import React from 'react';
import { ALGO_TYPES } from '../utils/constants.js';

function Controls({
  selectedAlgo,
  setSelectedAlgo,
  speed,
  setSpeed,
  onRun,
  onRunBenchmark,
  onStop,
  onClear,
  onReset,
  onGenerateMaze,
  isRunning,
}) {
  return (
    <div className="controls bg-gray-900 p-4 rounded-lg shadow-lg">
      <div className="mb-4">
        <h3 className="text-white text-lg font-bold mb-2">Algoritma Seçimi</h3>
        <div className="flex gap-2 flex-wrap">
          {Object.values(ALGO_TYPES).map(algo => (
            <button
              key={algo}
              className={`px-4 py-2 rounded ${selectedAlgo === algo ? 'bg-blue-600' : 'bg-gray-700'} text-white hover:bg-blue-500 disabled:opacity-50`}
              onClick={() => setSelectedAlgo(algo)}
              disabled={isRunning}
            >
              {algo}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-4">
        <label className="text-white block mb-2">Hız: {speed}</label>
        <input
          type="range"
          min="1"
          max="50"
          value={speed}
          onChange={(e) => setSpeed(Number(e.target.value))}
          className="w-full"
          disabled={isRunning}
        />
      </div>

      <div className="flex gap-2 flex-wrap">
        <button
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-500 disabled:opacity-50"
          onClick={onRun}
          disabled={isRunning}
        >
          ▶ Başlat
        </button>
        <button
          className="px-4 py-2 bg-cyan-600 text-white rounded hover:bg-cyan-500 disabled:opacity-50"
          onClick={onRunBenchmark}
          disabled={isRunning}
        >
          📊 Karşılaştır
        </button>
        <button
          className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-500"
          onClick={onStop}
        >
          ⏹ Durdur
        </button>
        <button
          className="px-4 py-2 bg-yellow-600 text-white rounded hover:bg-yellow-500 disabled:opacity-50"
          onClick={onClear}
          disabled={isRunning}
        >
          Yolu Temizle
        </button>
        <button
          className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-500 disabled:opacity-50"
          onClick={onReset}
          disabled={isRunning}
        >
          Tümünü Temizle
        </button>
        <button
          className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-500 disabled:opacity-50"
          onClick={onGenerateMaze}
          disabled={isRunning}
        >
          🔀 Labirent Üret
        </button>
      </div>
    </div>
  );
}

export default Controls;
