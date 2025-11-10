# 🔄 Update Google Apps Script

## ⚡ **Langkah Update Script (WAJIB)**

Anda sudah punya deployment ID: `AKfycbxLmhVdklFCTwXnFcnWV0gfxpLORFrHWQnVU5BQ9nqIySXh6f6J7vQTXjJTcVX5pRs`

Sekarang perlu update script untuk handle **status updates**:

### 1. **Buka Google Apps Script**
- Go to: https://script.google.com/
- Buka project "Help Desk API" yang sudah dibuat

### 2. **Replace Semua Kode**
- Hapus semua kode yang ada
- Copy-paste **semua kode** dari file `google-apps-script.js` (yang sudah diupdate)
- **Save** (Ctrl+S)

### 3. **Deploy Ulang** 
- Klik **"Deploy"** > **"Manage Deployments"**
- Klik ⚙️ di deployment yang ada
- Pilih **"New Version"**
- Klik **"Deploy"**

### 4. **Test Koneksi**
Setelah update, sistem akan bisa:
- ✅ **Create tickets** langsung ke spreadsheet
- ✅ **Update status** langsung dari dashboard
- ✅ **Real-time sync** antara app dan spreadsheet

## 🎯 **Fitur Baru Setelah Update**

### ✅ **Auto Create Tickets**
- Form create ticket → langsung masuk spreadsheet
- No manual copy-paste needed

### ✅ **Status Updates**
- Change status di dashboard → auto update spreadsheet
- Real-time changes

### ✅ **Error Handling**
- Kalau gagal connect → fallback ke manual instructions
- Console logs untuk debugging

## 🧪 **Testing**

1. **Login** ke aplikasi: `http://localhost:5173`
2. **Create ticket** baru via form
3. **Check spreadsheet** - data harus muncul otomatis
4. **Update status** di dashboard
5. **Refresh** - perubahan harus tersimpan

## 🔍 **Debugging**

Jika ada masalah:
1. **Buka Browser Console** (F12)
2. **Check logs**:
   - "Sending ticket data to Google Apps Script"
   - "Ticket sent successfully" 
3. **Check spreadsheet** permissions
4. **Verify script deployment** status

## 📋 **Format Spreadsheet Headers**

Pastikan row 1 di spreadsheet punya headers:
```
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
```

## ⚠️ **Important Notes**

- **CORS Mode**: Script menggunakan `no-cors` untuk compatibility
- **Error Fallback**: Kalau script fail, app tetap jalan dengan manual mode
- **Real-time**: Setelah create/update, refresh dashboard untuk lihat changes

---

**Setelah update script, sistem akan full integrated dengan Google Spreadsheet! 🚀**