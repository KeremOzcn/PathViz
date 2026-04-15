import React from 'react';

function Stats({ stats, benchmarkResults = [] }) {
  if (!stats && benchmarkResults.length === 0) return null;

  return (
    <div className="stats bg-gray-900 p-4 rounded-lg shadow-lg">
      <h3 className="text-white text-lg font-bold mb-2">Sonuçlar</h3>
      {stats && (
        <div className="text-white space-y-1 mb-4">
          <p>{stats.pathLength > 0 ? '✅ Yol bulundu' : '❌ Yol bulunamadı'}</p>
          <p>Ziyaret edilen düğüm: {stats.visitedNodes}</p>
          <p>Yol uzunluğu: {stats.pathLength} adım</p>
          <p>Toplam mesafe: {stats.totalDistance.toFixed(2)}</p>
          <p>Hesaplama süresi: {stats.time} ms</p>
        </div>
      )}

      {benchmarkResults.length > 0 && (
        <div>
          <h4 className="text-white font-semibold mb-2">Aynı Grid Üzerinde Karşılaştırma</h4>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-gray-200">
              <thead className="text-gray-300 border-b border-gray-700">
                <tr>
                  <th className="py-1 pr-2">Algoritma</th>
                  <th className="py-1 pr-2">Buldu</th>
                  <th className="py-1 pr-2">Ziyaret</th>
                  <th className="py-1 pr-2">Yol</th>
                  <th className="py-1 pr-2">Mesafe</th>
                  <th className="py-1">Süre (ms)</th>
                </tr>
              </thead>
              <tbody>
                {benchmarkResults.map(row => (
                  <tr key={row.algorithm} className="border-b border-gray-800">
                    <td className="py-1 pr-2 font-medium">{row.algorithm}</td>
                    <td className="py-1 pr-2">{row.found ? 'Evet' : 'Hayır'}</td>
                    <td className="py-1 pr-2">{row.visitedNodes}</td>
                    <td className="py-1 pr-2">{row.pathLength}</td>
                    <td className="py-1 pr-2">{row.totalDistance.toFixed(2)}</td>
                    <td className="py-1">{row.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default Stats;
