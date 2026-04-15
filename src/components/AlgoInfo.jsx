import React from 'react';

function AlgoInfo({ selectedAlgo }) {
  const info = {
    BFS: "Katman katman yayılır. Ağırlıksız grafta en kısa yolu garanti eder. Kuyruk (FIFO) kullanır. Zaman: O(V+E)",
    DFS: "Derinlemesine iner. En kısa yolu garanti etmez ama bellek açısından verimlidir. Yığın (LIFO) kullanır. Zaman: O(V+E)",
    DIJKSTRA: "Kenar ağırlıklarını dikkate alır. Çapraz=1.41, düz=1.0. En kısa yolu garanti eder. Öncelik kuyruğu kullanır. Zaman: O((V+E)logV)"
  };

  return (
    <div className="algo-info bg-gray-900 p-4 rounded-lg shadow-lg">
      <h3 className="text-white text-lg font-bold mb-2">Algoritma Bilgisi</h3>
      <p className="text-white text-sm">{info[selectedAlgo]}</p>
    </div>
  );
}

export default AlgoInfo;