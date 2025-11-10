// Google Apps Script Code
// Copy this code to Google Apps Script (script.google.com)
// Then deploy as web app to get the script URL

function doPost(e) {
  try {
    // Get the active spreadsheet
    const spreadsheet = SpreadsheetApp.openById('1WlALj7Khl6h0IUnx9SG7Ue-ZUFsO9yQNnn_y-iO48N0');
    const sheet = spreadsheet.getActiveSheet();
    
    // Parse the incoming data
    const data = JSON.parse(e.postData.contents);
    
    // Handle different actions
    if (data.action === 'updateStatus') {
      return updateTicketStatus(data.ticketId, data.newStatus, sheet);
    }
    
    // Default action: Create new ticket
    // Check if headers exist, if not, create them
    if (sheet.getLastRow() === 0) {
      const headers = [
        'Ticket ID', 'Nama', 'Asrama', 'Lantai', 'Tanggal Pelaporan', 
        'Deskripsi', 'Status', 'No WA', 'Assigned To', 'Rating', 'Foto'
      ];
      sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    }
    
    // Prepare the row data
    const rowData = [
      data.ticketId || '',
      data.nama || '',
      data.asrama || '',
      data.lantai || '',
      data.tanggalPelaporan || '',
      data.deskripsi || '',
      data.status || 'Antrian',
      data.noWa || '',
      data.assignedTo || 'Admin',
      data.rating || 0,
      data.foto || ''
    ];
    
    // Add the new row
    sheet.appendRow(rowData);
    
    // Return success response
    return ContentService
      .createTextOutput(JSON.stringify({
        success: true,
        message: 'Ticket created successfully',
        ticketId: data.ticketId
      }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    // Return error response
    return ContentService
      .createTextOutput(JSON.stringify({
        success: false,
        error: error.toString()
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  try {
    // Get the active spreadsheet
    const spreadsheet = SpreadsheetApp.openById('1WlALj7Khl6h0IUnx9SG7Ue-ZUFsO9yQNnn_y-iO48N0');
    const sheet = spreadsheet.getActiveSheet();
    
    // Get all data
    const data = sheet.getDataRange().getValues();
    
    if (data.length === 0) {
      return ContentService
        .createTextOutput(JSON.stringify([]))
        .setMimeType(ContentService.MimeType.JSON);
    }
    
    // Convert to JSON format
    const headers = data[0];
    const tickets = [];
    
    for (let i = 1; i < data.length; i++) {
      const row = data[i];
      if (row[0]) { // Only include rows with ticket ID
        tickets.push({
          id: i.toString(),
          ticketId: row[0] || '',
          nama: row[1] || '',
          asrama: row[2] || '',
          lantai: row[3] || '',
          tanggalPelaporan: row[4] || '',
          deskripsi: row[5] || '',
          status: row[6] || 'Antrian',
          noWa: row[7] || '',
          assignedTo: row[8] || 'Admin',
          rating: parseInt(row[9]) || 0,
          foto: row[10] || ''
        });
      }
    }
    
    return ContentService
      .createTextOutput(JSON.stringify(tickets))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({
        error: error.toString()
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Function to update ticket status
function updateTicketStatus(ticketId, newStatus, sheet) {
  try {
    const data = sheet.getDataRange().getValues();
    
    // Find the row with matching ticket ID
    for (let i = 1; i < data.length; i++) {
      if (data[i][0] === ticketId) {
        // Update status in column G (index 6)
        sheet.getRange(i + 1, 7).setValue(newStatus);
        
        return ContentService
          .createTextOutput(JSON.stringify({
            success: true,
            message: 'Status updated successfully',
            ticketId: ticketId,
            newStatus: newStatus
          }))
          .setMimeType(ContentService.MimeType.JSON);
      }
    }
    
    return ContentService
      .createTextOutput(JSON.stringify({
        success: false,
        message: 'Ticket not found'
      }))
      .setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({
        success: false,
        error: error.toString()
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}