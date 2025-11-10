import React from 'react';

function EmptyState({ onCreateFirst, onInitialize }) {
  return (
    <div className="text-center py-12 bg-white rounded-lg shadow-md">
      <div className="max-w-md mx-auto">
        <div className="text-6xl mb-4">📋</div>
        <h3 className="text-xl font-semibold text-gray-800 mb-2">
          Belum Ada Ticket
        </h3>
        <p className="text-gray-600 mb-6">
          Spreadsheet kosong atau belum dikonfigurasi dengan benar. 
          Buat ticket pertama atau setup Google Spreadsheet Anda.
        </p>
        
        <div className="space-y-3">
          <button
            onClick={onCreateFirst}
            className="w-full bg-primary text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            ➕ Buat Ticket Pertama
          </button>
          
          <button
            onClick={onInitialize}
            className="w-full bg-gray-100 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-200 transition-colors font-medium"
          >
            📋 Setup Instructions
          </button>
        </div>

        <div className="mt-6 p-4 bg-blue-50 rounded-lg text-left">
          <h4 className="font-semibold text-blue-900 mb-2">Quick Setup:</h4>
          <ol className="text-sm text-blue-800 space-y-1">
            <li>1. Buka Google Spreadsheet Anda</li>
            <li>2. Tambahkan headers di baris pertama</li>
            <li>3. Refresh halaman ini</li>
            <li>4. Buat ticket pertama</li>
          </ol>
        </div>

        <div className="mt-4 text-xs text-gray-500">
          <p>Spreadsheet ID: 1WlALj7Khl6h0IUnx9SG7Ue-ZUFsO9yQNnn_y-iO48N0</p>
        </div>
      </div>
    </div>
  );
}

export default EmptyState;