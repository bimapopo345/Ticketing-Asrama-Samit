# 🚨 URGENT FIX - Spreadsheet Tidak Update

## ❌ **Problem:**
- Test ticket berhasil dikirim dari app
- Tapi tidak muncul di spreadsheet
- Berarti Google Apps Script belum diupdate

## ✅ **Solution - UPDATE SCRIPT SEKARANG:**

### 1. **Buka Google Apps Script**
- Go to: https://script.google.com/
- Cari project yang ID deployment-nya: `AKfycbxLmhVdklFCTwXnFcnWV0gfxpLORFrHWQnVU5BQ9nqIySXh6f6J7vQTXjJTcVX5pRs`

### 2. **Replace Kode Lama**
- **HAPUS SEMUA** kode yang ada di script
- **COPY-PASTE** kode lengkap dari file `google-apps-script.js`

### 3. **Save & Deploy Ulang**
- Klik **Save** (Ctrl+S)
- Klik **Deploy** > **Manage Deployments**
- Klik ⚙️ di deployment yang ada
- Pilih **"New Version"**
- Klik **Deploy**

### 4. **Check Spreadsheet Headers**
- Buka spreadsheet: https://docs.google.com/spreadsheets/d/1WlALj7Khl6h0IUnx9SG7Ue-ZUFsO9yQNnn_y-iO48N0/edit
- Di row 1, pastikan ada headers:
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

### 5. **Test Lagi**
- Kembali ke app: http://localhost:5173
- Klik **Test Connection** > **Test Create Ticket**
- Check spreadsheet lagi

## 🔍 **Debug Steps:**

### Jika masih tidak muncul:

1. **Check Script Logs**:
   - Di Google Apps Script
   - Klik **Executions** di sidebar
   - Lihat apakah ada execution baru saat test

2. **Check Console Browser**:
   - F12 di browser
   - Lihat apakah ada error saat send data

3. **Manual Test Script**:
   - Di Google Apps Script
   - Klik **Run** button untuk test function

### **Kemungkinan Masalah:**
- ❌ Script belum di-update dengan kode baru
- ❌ Headers di spreadsheet belum ada/salah
- ❌ Spreadsheet permissions
- ❌ Script deployment belum active

## 💡 **Quick Fix Alternative:**

Jika tetap tidak bisa, sementara bisa manual:
1. Buat headers di spreadsheet
2. Copy data test ticket dan paste manual
3. Refresh app untuk lihat data

Data test ticket:
```
#TEST-1762589881501 | Test User | Test Asrama | Test Lantai | 2025-11-08 | Test ticket untuk verifikasi koneksi Google Apps Script | Antrian | 08123456789 | Admin | 0 | 
```

---

**Update script dulu, baru test lagi! 🚀**