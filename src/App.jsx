import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import CreateTicket from './components/CreateTicket';
import AllTickets from './components/AllTickets';
import TestConnection from './components/TestConnection';
import DebugSpreadsheet from './components/DebugSpreadsheet';
import { GoogleSheetsService } from './services/GoogleSheetsService';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const auth = localStorage.getItem('helpdesk_auth');
    if (auth) {
      setIsAuthenticated(true);
      loadTickets();
    }
  }, []);

  const loadTickets = async () => {
    setLoading(true);
    try {
      console.log('Loading tickets from Google Spreadsheet...');
      const ticketData = await GoogleSheetsService.getTickets();
      console.log('Loaded tickets:', ticketData);
      setTickets(ticketData);
      
      if (ticketData.length === 0) {
        console.log('No tickets found. Spreadsheet might be empty or not properly configured.');
      }
    } catch (error) {
      console.error('Error loading tickets:', error);
      setTickets([]);
    }
    setLoading(false);
  };

  const handleLogin = (username, password) => {
    if (username === 'admin@' && password === 'samit@05') {
      setIsAuthenticated(true);
      localStorage.setItem('helpdesk_auth', 'true');
      loadTickets();
      return true;
    }
    return false;
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('helpdesk_auth');
    setCurrentPage('dashboard');
  };

  const handleCreateTicket = async (ticketData) => {
    try {
      await GoogleSheetsService.createTicket(ticketData);
      await loadTickets();
      setCurrentPage('dashboard');
    } catch (error) {
      console.error('Error creating ticket:', error);
    }
  };

  const handleUpdateTicketStatus = async (ticketId, newStatus) => {
    try {
      await GoogleSheetsService.updateTicketStatus(ticketId, newStatus);
      await loadTickets();
    } catch (error) {
      console.error('Error updating ticket:', error);
    }
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg">
        <div className="flex items-center justify-center h-16 bg-primary text-white">
          <h1 className="text-xl font-bold">Help Desk System</h1>
        </div>
        
        <nav className="mt-8">
          <div className="px-4 space-y-2">
            <button
              onClick={() => setCurrentPage('dashboard')}
              className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                currentPage === 'dashboard' 
                  ? 'bg-primary text-white' 
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              📊 Dashboard
            </button>
            
            <button
              onClick={() => setCurrentPage('create-ticket')}
              className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                currentPage === 'create-ticket' 
                  ? 'bg-primary text-white' 
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              ➕ Create Ticket
            </button>
            
            <button
              onClick={() => setCurrentPage('all-tickets')}
              className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                currentPage === 'all-tickets' 
                  ? 'bg-primary text-white' 
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              🎫 All Tickets
            </button>
            
            <button
              onClick={() => setCurrentPage('test-connection')}
              className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                currentPage === 'test-connection' 
                  ? 'bg-primary text-white' 
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              🧪 Test Connection
            </button>
            
            <button
              onClick={() => setCurrentPage('debug')}
              className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                currentPage === 'debug' 
                  ? 'bg-primary text-white' 
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              🔧 Debug Integration
            </button>
          </div>
        </nav>

        <div className="absolute bottom-4 left-4 right-4">
          <button
            onClick={handleLogout}
            className="w-full px-4 py-2 text-red-600 border border-red-600 rounded-lg hover:bg-red-600 hover:text-white transition-colors"
          >
            🚪 Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="ml-64 p-8">
        {loading && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
              <p className="mt-2 text-center">Loading...</p>
            </div>
          </div>
        )}

        {currentPage === 'dashboard' && (
          <Dashboard 
            tickets={tickets} 
            onRefresh={loadTickets}
            onUpdateStatus={handleUpdateTicketStatus}
          />
        )}
        
        {currentPage === 'create-ticket' && (
          <CreateTicket 
            onCreateTicket={handleCreateTicket}
            onBack={() => setCurrentPage('dashboard')}
          />
        )}
        
        {currentPage === 'all-tickets' && (
          <AllTickets 
            tickets={tickets} 
            onRefresh={loadTickets}
            onUpdateStatus={handleUpdateTicketStatus}
          />
        )}
        
        {currentPage === 'test-connection' && (
          <TestConnection />
        )}
        
        {currentPage === 'debug' && (
          <DebugSpreadsheet />
        )}
      </div>
    </div>
  );
}

export default App;