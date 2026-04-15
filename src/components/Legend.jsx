import React from 'react';

function Legend() {
  return (
    <div className="legend bg-gray-900 p-4 rounded-lg shadow-lg">
      <h3 className="text-white text-lg font-bold mb-2">Renk Açıklamaları</h3>
      <div className="grid grid-cols-2 gap-2 text-white text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-green-500 rounded"></div>
          <span>Başlangıç</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-red-500 rounded"></div>
          <span>Bitiş</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-gray-500 rounded"></div>
          <span>Duvar</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-blue-500 rounded"></div>
          <span>Keşfediliyor</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-purple-500 rounded"></div>
          <span>Keşfedildi</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-yellow-500 rounded"></div>
          <span>Bulunan yol</span>
        </div>
      </div>
    </div>
  );
}

export default Legend;