import React, { useMemo } from 'react';
import EmptyState from './EmptyState';

function Dashboard({ tickets, onRefresh, onUpdateStatus }) {
  const stats = useMemo(() => {
    const total = tickets.length;
    const newTickets = tickets.filter(t => t.status === 'Antrian').length;
    const openTickets = tickets.filter(t => t.status === 'Progress').length;
    const closedTickets = tickets.filter(t => t.status === 'Selesai').length;
    const answeredTickets = tickets.filter(t => t.status === 'Progress' || t.status === 'Selesai').length;
    const solvedTickets = tickets.filter(t => t.status === 'Selesai').length;
    const ratedTickets = tickets.filter(t => t.rating && t.rating > 0).length;

    return {
      total,
      new: newTickets,
      open: openTickets,
      closed: closedTickets,
      answered: answeredTickets,
      solved: solvedTickets,
      rated: ratedTickets
    };
  }, [tickets]);

  const recentTickets = tickets.slice(0, 10);

  const StatCard = ({ title, value, icon, color }) => (
    <div className={`bg-white rounded-lg shadow-md p-6 border-l-4 ${color}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm font-medium">{title}</p>
          <p className="text-3xl font-bold text-gray-800 mt-2">{value}</p>
        </div>
        <div className="text-3xl">{icon}</div>
      </div>
    </div>
  );

  const getStatusBadge = (status) => {
    const statusColors = {
      'Antrian': 'bg-yellow-100 text-yellow-800',
      'Progress': 'bg-blue-100 text-blue-800',
      'Pending': 'bg-orange-100 text-orange-800',
      'Selesai': 'bg-green-100 text-green-800'
    };

    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[status] || 'bg-gray-100 text-gray-800'}`}>
        {status}
      </span>
    );
  };

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('id-ID');
  };

  const handleInitialize = () => {
    const instructions = `
Setup Google Spreadsheet:

1. Buka spreadsheet: https://docs.google.com/spreadsheets/d/1WlALj7Khl6h0IUnx9SG7Ue-ZUFsO9yQNnn_y-iO48N0/edit

2. Di baris pertama (A1 sampai K1), tambahkan headers:
   A1: Ticket ID
   B1: Nama
   C1: Asrama
   D1: Lantai
   E1: Tanggal Pelaporan
   F1: Deskripsi
   G1: Status
   H1: No WA
   I1: Assigned To
   J1: Rating
   K1: Foto

3. Pastikan spreadsheet bisa diakses secara public (Share > Anyone with the link can view)

4. Refresh halaman ini setelah setup

Untuk integrasi otomatis, ikuti file SETUP_INSTRUCTIONS.md`;

    alert(instructions);
  };

  // Show empty state if no tickets
  if (tickets.length === 0) {
    return (
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
          <button
            onClick={onRefresh}
            className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
          >
            🔄 Refresh
          </button>
        </div>
        <EmptyState 
          onCreateFirst={() => window.location.hash = '#create-ticket'} 
          onInitialize={handleInitialize}
        />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
        <button
          onClick={onRefresh}
          className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
        >
          🔄 Refresh
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Tickets"
          value={stats.total}
          icon="🎫"
          color="border-blue-500"
        />
        <StatCard
          title="New Tickets"
          value={stats.new}
          icon="🆕"
          color="border-yellow-500"
        />
        <StatCard
          title="Open Tickets"
          value={stats.open}
          icon="📂"
          color="border-orange-500"
        />
        <StatCard
          title="Closed Tickets"
          value={stats.closed}
          icon="✅"
          color="border-green-500"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          title="Answered Tickets"
          value={stats.answered}
          icon="💬"
          color="border-purple-500"
        />
        <StatCard
          title="Solved Tickets"
          value={stats.solved}
          icon="🎯"
          color="border-teal-500"
        />
        <StatCard
          title="Rated Tickets"
          value={stats.rated}
          icon="⭐"
          color="border-pink-500"
        />
      </div>

      {/* Chart Section */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Ticket Status Overview</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-yellow-50 rounded-lg">
            <div className="text-2xl font-bold text-yellow-600">{stats.new}</div>
            <div className="text-sm text-yellow-800">Antrian</div>
          </div>
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">{stats.open}</div>
            <div className="text-sm text-blue-800">Progress</div>
          </div>
          <div className="text-center p-4 bg-orange-50 rounded-lg">
            <div className="text-2xl font-bold text-orange-600">
              {tickets.filter(t => t.status === 'Pending').length}
            </div>
            <div className="text-sm text-orange-800">Pending</div>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <div className="text-2xl font-bold text-green-600">{stats.closed}</div>
            <div className="text-sm text-green-800">Selesai</div>
          </div>
        </div>
      </div>

      {/* Recent Tickets Table */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-800">Recent Tickets</h2>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Help Desk ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Subject
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Assigned To
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Updated
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {recentTickets.map((ticket) => (
                <tr key={ticket.ticketId} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {ticket.ticketId}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {ticket.nama}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900 max-w-xs truncate">
                    {ticket.deskripsi}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {ticket.assignedTo || 'Unassigned'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {formatDate(ticket.tanggalPelaporan)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatusBadge(ticket.status)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <select
                      value={ticket.status}
                      onChange={(e) => onUpdateStatus(ticket.ticketId, e.target.value)}
                      className="text-sm border border-gray-300 rounded px-2 py-1"
                    >
                      <option value="Antrian">Antrian</option>
                      <option value="Progress">Progress</option>
                      <option value="Pending">Pending</option>
                      <option value="Selesai">Selesai</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {recentTickets.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-500 text-lg">No tickets found</div>
              <p className="text-gray-400 mt-2">Create your first ticket to get started</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;