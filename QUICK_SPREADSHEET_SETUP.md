# ⚡ QUICK SPREADSHEET SETUP

## 🎯 **Copy-Paste Headers Ini ke Row 1:**

Buka spreadsheet: https://docs.google.com/spreadsheets/d/1WlALj7Khl6h0IUnx9SG7Ue-ZUFsO9yQNnn_y-iO48N0/edit

**Paste ini di A1:**
```
Ticket ID	Nama	Asrama	Lantai	Tanggal Pelaporan	Deskripsi	Status	No WA	Assigned To	Rating	Foto
```

## 📝 **Manual Test Data (sementara):**

**Paste ini di A2:**
```
#TEST-1762589881501	Test User	Test Asrama	Test Lantai	2025-11-08	Test ticket untuk verifikasi koneksi Google Apps Script	Antrian	08123456789	Admin	0	
```

## ✅ **Setelah Setup:**
1. Refresh app: http://localhost:5173
2. Dashboard harus show:
   - Total Tickets: 1
   - New Tickets: 1
   - Recent ticket muncul di table

## 🚀 **Lalu Update Google Apps Script:**
- Update kode sesuai `google-apps-script.js`
- Deploy ulang
- Test create ticket baru

---

**Setup manual dulu, baru automated! 🎯**