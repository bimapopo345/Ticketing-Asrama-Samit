import React, { useState } from 'react';

function DebugSpreadsheet() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(false);

  const addLog = (message, type = 'info') => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs(prev => [...prev, { timestamp, message, type }]);
  };

  const testDirectScript = async () => {
    setLoading(true);
    setLogs([]);
    
    try {
      addLog('🔍 Testing direct Google Apps Script call...');
      
      const scriptUrl = 'https://script.google.com/macros/s/AKfycbwbzrCf4rOYYpjDReaHfUzC-y3m8ZPaZGNS1fpuPzBeeo-0t4LwePbFTAbdMeQgsPuT/exec';
      
      const testData = {
        ticketId: `#DEBUG-${Date.now()}`,
        nama: 'Debug Test User',
        asrama: 'Debug Asrama',
        lantai: 'Debug Lantai',
        tanggalPelaporan: new Date().toISOString().split('T')[0],
        deskripsi: 'Debug test untuk cek apakah script bisa terima dan save data',
        status: 'Antrian',
        noWa: '08999999999',
        assignedTo: 'Admin',
        rating: 0,
        foto: ''
      };
      
      addLog(`📤 Sending data: ${JSON.stringify(testData, null, 2)}`);
      
      // Test with fetch
      const response = await fetch(scriptUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(testData),
        mode: 'no-cors'
      });
      
      addLog('✅ Request sent successfully (no-cors mode)', 'success');
      addLog('⚠️ Cannot read response due to no-cors, but request was sent');
      
      // Test GET to read data
      addLog('🔍 Testing read data from spreadsheet...');
      
      const readUrl = `https://docs.google.com/spreadsheets/d/1WlALj7Khl6h0IUnx9SG7Ue-ZUFsO9yQNnn_y-iO48N0/gviz/tq?tqx=out:json&range=A:K`;
      
      const readResponse = await fetch(readUrl);
      const readText = await readResponse.text();
      
      addLog(`📥 Raw response: ${readText.substring(0, 200)}...`);
      
      // Parse response
      const jsonText = readText.substr(47).slice(0, -2);
      const jsonData = JSON.parse(jsonText);
      
      if (jsonData.table && jsonData.table.rows) {
        addLog(`📊 Found ${jsonData.table.rows.length} rows in spreadsheet`, 'success');
        
        jsonData.table.rows.forEach((row, index) => {
          if (row.c && row.c[0] && row.c[0].v) {
            addLog(`Row ${index + 1}: ${row.c[0].v} | ${row.c[1]?.v || ''} | ${row.c[2]?.v || ''}`);
          }
        });
      } else {
        addLog('❌ No data found in spreadsheet', 'error');
      }
      
    } catch (error) {
      addLog(`❌ Error: ${error.message}`, 'error');
      console.error('Debug error:', error);
    }
    
    setLoading(false);
  };

  const testScriptExecution = async () => {
    setLoading(true);
    addLog('🧪 Testing if Google Apps Script executes properly...');
    
    try {
      // Test dengan GET request dulu
      const scriptUrl = 'https://script.google.com/macros/s/AKfycbyfvI0cDRWLhVdCqq_FIKt-z01HxzQgZgdbSVzfZgpbsUBFYn8SFZBuzy1bPGuOqFEtTA/exec';
      
      addLog('📞 Calling script with GET request to read data...');
      
      const response = await fetch(scriptUrl);
      const responseText = await response.text();
      
      addLog(`📥 Script GET response: ${responseText.substring(0, 300)}...`, 'success');
      
      // Test POST with actual data
      addLog('📤 Testing POST request to script...');
      
      const postData = {
        ticketId: '#SCRIPT-TEST-001',
        nama: 'Script Test',
        asrama: 'Test Asrama',
        lantai: 'Test Lantai',
        tanggalPelaporan: '2025-11-08',
        deskripsi: 'Testing script POST functionality',
        status: 'Antrian',
        noWa: '08123456789',
        assignedTo: 'Admin',
        rating: 0,
        foto: ''
      };
      
      // Use XMLHttpRequest to potentially get better error info
      const xhr = new XMLHttpRequest();
      xhr.open('POST', scriptUrl, true);
      xhr.setRequestHeader('Content-Type', 'application/json');
      
      xhr.onload = function() {
        addLog(`📥 POST Response Status: ${xhr.status}`, xhr.status === 200 ? 'success' : 'error');
        addLog(`📥 POST Response: ${xhr.responseText}`, 'info');
      };
      
      xhr.onerror = function() {
        addLog('❌ POST request failed', 'error');
      };
      
      xhr.send(JSON.stringify(postData));
      addLog('📤 POST request sent, waiting for response...');
      
      // Wait a bit then check spreadsheet again
      setTimeout(async () => {
        addLog('🔍 Re-checking spreadsheet after POST...');
        try {
          const readUrl = `https://docs.google.com/spreadsheets/d/1WlALj7Khl6h0IUnx9SG7Ue-ZUFsO9yQNnn_y-iO48N0/gviz/tq?tqx=out:json&range=A:K`;
          const readResponse = await fetch(readUrl);
          const readText = await readResponse.text();
          const jsonText = readText.substr(47).slice(0, -2);
          const jsonData = JSON.parse(jsonText);
          
          if (jsonData.table && jsonData.table.rows) {
            addLog(`📊 NOW Found ${jsonData.table.rows.length} rows in spreadsheet`, 'success');
            if (jsonData.table.rows.length > 1) {
              addLog('✅ POST successful! New data was added', 'success');
            } else {
              addLog('❌ POST failed! No new data added', 'error');
              addLog('💡 Check Google Apps Script logs for errors', 'info');
            }
          }
        } catch (e) {
          addLog(`❌ Error re-checking: ${e.message}`, 'error');
        }
        setLoading(false);
      }, 3000);
      
    } catch (error) {
      addLog(`❌ Script execution failed: ${error.message}`, 'error');
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">🔧 Debug Spreadsheet Integration</h2>
      
      <div className="space-y-4 mb-6">
        <button
          onClick={testDirectScript}
          disabled={loading}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? '⏳ Testing...' : '🔍 Full Debug Test'}
        </button>
        
        <button
          onClick={testScriptExecution}
          disabled={loading}
          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 ml-2"
        >
          {loading ? '⏳ Testing...' : '🧪 Test Script Execution'}
        </button>
      </div>

      <div className="bg-gray-900 text-gray-100 p-4 rounded-lg font-mono text-sm max-h-96 overflow-y-auto">
        <h3 className="text-white font-bold mb-2">Debug Logs:</h3>
        {logs.length === 0 ? (
          <p className="text-gray-400">Click test buttons to see debug output...</p>
        ) : (
          logs.map((log, index) => (
            <div key={index} className={`mb-1 ${
              log.type === 'error' ? 'text-red-400' : 
              log.type === 'success' ? 'text-green-400' : 
              'text-gray-300'
            }`}>
              <span className="text-gray-500">[{log.timestamp}]</span> {log.message}
            </div>
          ))
        )}
      </div>

      <div className="mt-4 p-4 bg-yellow-50 rounded-lg">
        <h3 className="font-medium text-yellow-800 mb-2">🎯 What This Debug Shows:</h3>
        <ul className="text-sm text-yellow-700 space-y-1">
          <li>• Whether data is being sent to Google Apps Script</li>
          <li>• If the script URL is responding</li>
          <li>• What's currently in the spreadsheet</li>
          <li>• Whether the headers are properly set</li>
          <li>• If there are any errors in the integration</li>
        </ul>
      </div>
    </div>
  );
}

export default DebugSpreadsheet;