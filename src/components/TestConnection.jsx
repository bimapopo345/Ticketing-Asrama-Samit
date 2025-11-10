import React, { useState } from 'react';
import { GoogleSheetsService } from '../services/GoogleSheetsService';

function TestConnection() {
  const [testing, setTesting] = useState(false);
  const [result, setResult] = useState(null);

  const testConnection = async () => {
    setTesting(true);
    setResult(null);

    try {
      // Test read data
      console.log('Testing Google Sheets connection...');
      const tickets = await GoogleSheetsService.getTickets();
      
      setResult({
        success: true,
        message: `✅ Connection successful! Found ${tickets.length} tickets.`,
        data: tickets
      });
    } catch (error) {
      setResult({
        success: false,
        message: `❌ Connection failed: ${error.message}`,
        error: error
      });
    }

    setTesting(false);
  };

  const testCreateTicket = async () => {
    setTesting(true);
    
    const testTicket = {
      ticketId: `#TEST-${Date.now()}`,
      nama: 'Test User',
      asrama: 'Test Asrama',
      lantai: 'Test Lantai',
      tanggalPelaporan: new Date().toISOString().split('T')[0],
      deskripsi: 'Test ticket untuk verifikasi koneksi Google Apps Script',
      status: 'Antrian',
      noWa: '08123456789',
      assignedTo: 'Admin',
      rating: 0,
      foto: ''
    };

    try {
      await GoogleSheetsService.createTicket(testTicket);
      setResult({
        success: true,
        message: '✅ Test ticket created successfully! Check your spreadsheet.',
        data: testTicket
      });
    } catch (error) {
      setResult({
        success: false,
        message: `❌ Create ticket failed: ${error.message}`,
        error: error
      });
    }

    setTesting(false);
  };

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">🧪 Test Google Sheets Connection</h2>
      
      <div className="space-y-4">
        <div className="flex gap-4">
          <button
            onClick={testConnection}
            disabled={testing}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {testing ? '⏳ Testing...' : '📊 Test Read Data'}
          </button>
          
          <button
            onClick={testCreateTicket}
            disabled={testing}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {testing ? '⏳ Testing...' : '➕ Test Create Ticket'}
          </button>
        </div>

        {result && (
          <div className={`p-4 rounded-lg border-l-4 ${
            result.success 
              ? 'bg-green-50 border-green-500 text-green-800' 
              : 'bg-red-50 border-red-500 text-red-800'
          }`}>
            <p className="font-medium">{result.message}</p>
            
            {result.data && result.success && (
              <div className="mt-2">
                <details className="cursor-pointer">
                  <summary className="font-medium">View Data ({Array.isArray(result.data) ? result.data.length : 1} items)</summary>
                  <pre className="mt-2 text-xs bg-white p-2 rounded border overflow-auto max-h-40">
                    {JSON.stringify(result.data, null, 2)}
                  </pre>
                </details>
              </div>
            )}
            
            {result.error && (
              <div className="mt-2 text-xs">
                <details className="cursor-pointer">
                  <summary className="font-medium">Error Details</summary>
                  <pre className="mt-1 bg-white p-2 rounded border text-red-600">
                    {result.error.toString()}
                  </pre>
                </details>
              </div>
            )}
          </div>
        )}

        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="font-medium text-gray-800 mb-2">📝 Troubleshooting</h3>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>• Make sure your spreadsheet has headers in row 1</li>
            <li>• Verify Google Apps Script is deployed correctly</li>
            <li>• Check browser console for detailed logs</li>
            <li>• Ensure spreadsheet is accessible (public or shared)</li>
          </ul>
        </div>

        <div className="bg-blue-50 p-4 rounded-lg">
          <h3 className="font-medium text-blue-800 mb-2">🔗 Connection Info</h3>
          <div className="text-sm text-blue-700 space-y-1">
            <p><strong>Spreadsheet ID:</strong> 1WlALj7Khl6h0IUnx9SG7Ue-ZUFsO9yQNnn_y-iO48N0</p>
            <p><strong>Script ID:</strong> AKfycbyfvI0cDRWLhVdCqq_FIKt-z01HxzQgZgdbSVzfZgpbsUBFYn8SFZBuzy1bPGuOqFEtTA</p>
            <p><strong>Mode:</strong> no-cors (Google Apps Script compatible)</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TestConnection;