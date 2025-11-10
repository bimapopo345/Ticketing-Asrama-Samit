// Google Sheets Service - Real Integration
class GoogleSheetsService {
  static SHEET_ID = '1WlALj7Khl6h0IUnx9SG7Ue-ZUFsO9yQNnn_y-iO48N0';
  static SHEET_NAME = 'Sheet1';
  
  // Real Google Sheets API integration
  static async getTickets() {
    try {
      const range = `${this.SHEET_NAME}!A:K`;
      const url = `https://docs.google.com/spreadsheets/d/${this.SHEET_ID}/gviz/tq?tqx=out:json&range=${range}`;
      
      const response = await fetch(url);
      const text = await response.text();
      
      // Parse Google Sheets JSON response
      const jsonText = text.substr(47).slice(0, -2);
      
      if (!jsonText || jsonText.includes('Invalid query')) {
        console.log('Spreadsheet empty or no data found');
        return [];
      }
      
      const jsonData = JSON.parse(jsonText);
      
      if (!jsonData.table || !jsonData.table.rows || jsonData.table.rows.length <= 1) {
        console.log('No data rows found (only headers or empty)');
        return [];
      }
      
      // Skip header row and convert to objects
      const tickets = [];
      for (let i = 1; i < jsonData.table.rows.length; i++) {
        const row = jsonData.table.rows[i];
        if (row.c && row.c[0] && row.c[0].v) {
          // Handle date formatting from Google Sheets
          let dateValue = row.c[4]?.v || '';
          if (dateValue && dateValue.includes('Date(')) {
            // Convert Google Sheets date format
            const dateMatch = dateValue.match(/Date\((\d+),(\d+),(\d+)\)/);
            if (dateMatch) {
              const year = parseInt(dateMatch[1]);
              const month = String(parseInt(dateMatch[2]) + 1).padStart(2, '0');
              const day = String(parseInt(dateMatch[3])).padStart(2, '0');
              dateValue = `${year}-${month}-${day}`;
            }
          }
          
          tickets.push({
            id: i.toString(),
            ticketId: row.c[0]?.v || '',
            nama: row.c[1]?.v || '',
            asrama: row.c[2]?.v || '',
            lantai: row.c[3]?.v || '',
            tanggalPelaporan: dateValue,
            deskripsi: row.c[5]?.v || '',
            status: row.c[6]?.v || 'Antrian',
            noWa: row.c[7]?.v || '',
            assignedTo: row.c[8]?.v || 'Admin',
            rating: parseInt(row.c[9]?.v) || 0,
            foto: row.c[10]?.v || ''
          });
        }
      }
      
      return tickets;
    } catch (error) {
      console.error('Error fetching tickets from Google Sheets:', error);
      return [];
    }
  }

  // Create ticket in Google Sheets via Google Forms
  static async createTicket(ticketData) {
    try {
      // Direct integration with Google Apps Script - no form needed
      
      // Use Google Apps Script to write to spreadsheet  
      const scriptUrl = 'https://script.google.com/macros/s/AKfycbyfvI0cDRWLhVdCqq_FIKt-z01HxzQgZgdbSVzfZgpbsUBFYn8SFZBuzy1bPGuOqFEtTA/exec';
      
      console.log('Sending ticket data to Google Apps Script:', ticketData);
      
      const response = await fetch(scriptUrl, {
        method: 'POST',
        body: JSON.stringify(ticketData),
        headers: {
          'Content-Type': 'application/json',
        },
        mode: 'no-cors' // Required for Google Apps Script
      });
      
      // Note: no-cors mode means we can't read the response, but the request will go through
      console.log('Ticket sent to Google Apps Script successfully');
      
      return ticketData;
    } catch (error) {
      console.error('Error creating ticket in Google Sheets:', error);
      
      // Fallback: Format data for easy copy-paste to spreadsheet
      const formattedData = [
        ticketData.ticketId,
        ticketData.nama,
        ticketData.asrama,
        ticketData.lantai,
        ticketData.tanggalPelaporan,
        ticketData.deskripsi,
        ticketData.status,
        ticketData.noWa,
        ticketData.assignedTo,
        ticketData.rating,
        ticketData.foto || ''
      ].join('\t');
      
      console.log('COPY THIS DATA TO YOUR SPREADSHEET (Tab separated):');
      console.log(formattedData);
      
      // Show user-friendly alert with formatted data
      const alertMessage = `Ticket berhasil dibuat! 
      
Silakan copy data berikut ke Google Spreadsheet Anda:

Ticket ID: ${ticketData.ticketId}
Nama: ${ticketData.nama}
Asrama: ${ticketData.asrama}
Lantai: ${ticketData.lantai}
Tanggal: ${ticketData.tanggalPelaporan}
Deskripsi: ${ticketData.deskripsi}
Status: ${ticketData.status}
No WA: ${ticketData.noWa}
Assigned To: ${ticketData.assignedTo}
Rating: ${ticketData.rating}

Data sudah dicopy ke console untuk copy-paste yang mudah.`;
      
      alert(alertMessage);
      
      return ticketData;
    }
  }

  // Update ticket status in Google Sheets
  static async updateTicketStatus(ticketId, newStatus) {
    try {
      const scriptUrl = 'https://script.google.com/macros/s/AKfycbyfvI0cDRWLhVdCqq_FIKt-z01HxzQgZgdbSVzfZgpbsUBFYn8SFZBuzy1bPGuOqFEtTA/exec';
      
      const updateData = {
        action: 'updateStatus',
        ticketId: ticketId,
        newStatus: newStatus
      };
      
      console.log(`Updating ticket ${ticketId} status to ${newStatus}`);
      
      await fetch(scriptUrl, {
        method: 'POST',
        body: JSON.stringify(updateData),
        headers: {
          'Content-Type': 'application/json',
        },
        mode: 'no-cors'
      });
      
      console.log('Status update sent to Google Apps Script');
      return true;
    } catch (error) {
      console.error('Error updating ticket status:', error);
      // Fallback to manual instruction
      alert(`Please manually update ticket ${ticketId} status to "${newStatus}" in your Google Spreadsheet.`);
      return false;
    }
  }

  // Initialize empty spreadsheet headers if needed
  static async initializeSpreadsheet() {
    console.log('To initialize your Google Spreadsheet, please add these headers in row 1:');
    console.log('A1: Ticket ID');
    console.log('B1: Nama');
    console.log('C1: Asrama');
    console.log('D1: Lantai');
    console.log('E1: Tanggal Pelaporan');
    console.log('F1: Deskripsi');
    console.log('G1: Status');
    console.log('H1: No WA');
    console.log('I1: Assigned To');
    console.log('J1: Rating');
    console.log('K1: Foto');
    
    return true;
  }

  // For actual Google Sheets integration, you would use:
  /*
  static async getTicketsFromGoogleSheets() {
    const SHEET_ID = '1WlALj7Khl6h0IUnx9SG7Ue-ZUFsO9yQNnn_y-iO48N0';
    const API_KEY = 'your_google_api_key';
    const range = 'Sheet1!A:K';
    
    const url = `https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/${range}?key=${API_KEY}`;
    
    try {
      const response = await fetch(url);
      const data = await response.json();
      
      if (data.values && data.values.length > 1) {
        const headers = data.values[0];
        const rows = data.values.slice(1);
        
        return rows.map(row => {
          const ticket = {};
          headers.forEach((header, index) => {
            ticket[header] = row[index] || '';
          });
          return ticket;
        });
      }
      
      return [];
    } catch (error) {
      console.error('Error fetching from Google Sheets:', error);
      throw error;
    }
  }
  */
}

export { GoogleSheetsService };