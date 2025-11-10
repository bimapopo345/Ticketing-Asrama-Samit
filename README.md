# Help Desk System

A comprehensive help desk ticketing system built with React, Vite, and Tailwind CSS.

## Features

### 🔐 Authentication
- Simple login system with predefined credentials
- Username: `admin@`
- Password: `samit@05`

### 📊 Dashboard
- **Statistics Cards**: Total Tickets, New Tickets, Open Tickets, Closed Tickets, Answered Tickets, Solved Tickets, Rated Tickets
- **Visual Charts**: Status overview with color-coded sections
- **Recent Tickets Table**: Quick view of the latest tickets with inline status updates

### 🎫 Ticket Management
- **Create Ticket Form** with fields:
  - Nama Lengkap (Full Name)
  - Asrama + Lantai (Dormitory + Floor)
  - Tanggal Pelaporan (Auto-filled with today's date)
  - No Ticketing (Auto-generated: #DDMMYYYY-XXX)
  - Deskripsi (Description)
  - Status (Progress/Pending/Antrian/Selesai)
  - Foto/Video Upload (Optional)
  - No WhatsApp

### 📋 All Tickets View
- **Advanced Filtering**: Search by name, ID, description
- **Status Filtering**: Filter by ticket status
- **Sorting**: Sort by date, name, status
- **Pagination**: Navigate through large datasets
- **Inline Actions**: Update status directly from the table
- **WhatsApp Integration**: Click to contact users

## Installation & Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Open Browser**
   Navigate to `http://localhost:5173`

## Usage

1. **Login**: Use the provided credentials to access the system
2. **Dashboard**: View overall statistics and recent tickets
3. **Create Ticket**: Fill out the form to create new tickets
4. **Manage Tickets**: Use the "All Tickets" section to view, filter, and update tickets

## Data Storage

Currently using **localStorage** to simulate Google Sheets integration. In production, this would connect to:
- Google Sheets API
- Your specified spreadsheet: `1WlALj7Khl6h0IUnx9SG7Ue-ZUFsO9yQNnn_y-iO48N0`

## Ticket ID Format

Tickets are automatically assigned IDs in the format: `#DDMMYYYY-XXX`
- Example: `#12012025-001` (12 January 2025, ticket #001)

## Status Types

- **Antrian**: New tickets waiting to be processed
- **Progress**: Tickets currently being worked on
- **Pending**: Tickets waiting for additional information
- **Selesai**: Completed tickets

## File Uploads

Supports:
- **Images**: JPG, PNG (up to 10MB)
- **Videos**: MP4, AVI, MOV (up to 10MB)

## Mobile Responsive

The system is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones

## Technologies Used

- **React 18**: Modern React with hooks
- **Vite**: Fast build tool and dev server
- **Tailwind CSS**: Utility-first CSS framework (via CDN)
- **localStorage**: Client-side data persistence

## Future Enhancements

- Real Google Sheets API integration
- Email notifications
- Advanced reporting
- User role management
- File upload to cloud storage
- Real-time updates via WebSocket

---

**Created for**: Help Desk Management System
**Demo Credentials**: admin@ / samit@05