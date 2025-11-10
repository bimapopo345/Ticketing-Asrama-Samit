# 🚀 Setup Instructions untuk Google Sheets Integration

## Step 1: Setup Google Spreadsheet

1. Buka spreadsheet Anda: https://docs.google.com/spreadsheets/d/1WlALj7Khl6h0IUnx9SG7Ue-ZUFsO9yQNnn_y-iO48N0/edit
2. Di baris pertama (row 1), tambahkan headers berikut:

| A1 | B1 | C1 | D1 | E1 | F1 | G1 | H1 | I1 | J1 | K1 |
|----|----|----|----|----|----|----|----|----|----|----| 
| Ticket ID | Nama | Asrama | Lantai | Tanggal Pelaporan | Deskripsi | Status | No WA | Assigned To | Rating | Foto |

## Step 2: Setup Google Apps Script

1. Buka https://script.google.com/
2. Klik **"New Project"**
3. Hapus kode default dan copy-paste kode dari file `google-apps-script.js`
4. Ganti Spreadsheet ID jika perlu (saat ini sudah diset ke ID Anda)
5. Save project dengan nama "Help Desk API"

## Step 3: Deploy Web App

1. Di Google Apps Script, klik **"Deploy"** > **"New Deployment"**
2. Pilih type: **"Web app"**
3. Execute as: **"Me"**
4. Who has access: **"Anyone"** (atau "Anyone with Google account")
5. Klik **"Deploy"**
6. Copy **Web app URL** yang diberikan

## Step 4: Update Aplikasi

1. Buka file `src/services/GoogleSheetsService.js`
2. Ganti `YOUR_SCRIPT_ID` dengan script ID dari Web app URL Anda
3. Contoh URL: `https://script.google.com/macros/s/AKfycbz123ABC456/exec`
4. Ambil bagian `AKfycbz123ABC456` dan ganti di kode

## Step 5: Testing

1. Jalankan aplikasi: `npm run dev`
2. Login dengan:
   - Username: `admin@`
   - Password: `samit@05`
3. Coba create ticket baru
4. Check apakah data masuk ke spreadsheet

## ⚡ Quick Setup (Alternative)

Jika setup di atas ribet, bisa pakai cara ini:

1. **Manual Entry**: Data ticket akan ditampilkan di console/alert
2. Copy data tersebut dan paste manual ke spreadsheet
3. Refresh aplikasi untuk load data terbaru

## 🔧 Troubleshooting

### Jika Create Ticket Error:
- Check CORS settings di Google Apps Script
- Pastikan Web app di-deploy dengan access "Anyone"
- Check browser console untuk error details

### Jika Data Tidak Muncul:
- Pastikan spreadsheet ada headers di row 1
- Check spreadsheet ID di kode
- Pastikan spreadsheet accessible (public atau shared)

### Jika Status Update Tidak Jalan:
- Fitur ini memerlukan Google Sheets API dengan authentication
- Untuk sementara, update manual di spreadsheet
- Refresh aplikasi untuk load data terbaru

## 📝 Format Data yang Disimpan

Setiap ticket akan disimpan dengan format:
```
Ticket ID: #12012025-001
Nama: [Input pengguna]
Asrama: [Input bebas, contoh: Asrama A, Wisma Hijau]
Lantai: [Input bebas, contoh: Lantai 1, Lt 2, Basement]
Tanggal: [Auto YYYY-MM-DD]
Deskripsi: [Input pengguna]
Status: [Antrian/Progress/Pending/Selesai]
No WA: [Input pengguna]
Assigned To: Admin
Rating: 0
Foto: [Path/URL jika ada]
```

## 🎯 Hasil Akhir

Setelah setup selesai:
- ✅ Dashboard real-time dari spreadsheet
- ✅ Create ticket langsung ke spreadsheet  
- ✅ Input asrama & lantai bebas (tidak dropdown)
- ✅ No static data, semua dari spreadsheet
- ✅ Auto-generate ticket ID dengan format #DDMMYYYY-XXX