# 🚨 URGENT FIX - Google Apps Script "Failed to Fetch"

## ❌ **Problem:**
- Script URL tidak bisa diakses
- "Failed to fetch" = deployment/permission issue

## ✅ **SOLUTION STEPS:**

### 1. **Check Script Deployment (WAJIB):**
1. Buka: https://script.google.com/
2. Cari project dengan deployment ID: `AKfycbwbzrCf4rOYYpjDReaHfUzC-y3m8ZPaZGNS1fpuPzBeeo-0t4LwePbFTAbdMeQgsPuT`
3. Klik **"Deploy"** > **"Manage Deployments"**
4. **PASTIKAN STATUS = "Active"**

### 2. **Check Permissions:**
Di deployment settings, pastikan:
- **Execute as:** "Me" (bukan "User accessing the web app")
- **Who has access:** **"Anyone"** (PENTING!)

### 3. **Re-Deploy Kalau Perlu:**
- Klik ⚙️ di deployment
- Pilih **"New Version"** 
- Set permissions yang benar
- **Deploy**

### 4. **Test Manual:**
Buka URL ini di browser baru:
```
https://script.google.com/macros/s/AKfycbwbzrCf4rOYYpjDReaHfUzC-y3m8ZPaZGNS1fpuPzBeeo-0t4LwePbFTAbdMeQgsPuT/exec
```

**Kalau bisa diakses** = harusnya return JSON data  
**Kalau error** = permission issue

## 🔧 **Alternative - Manual Test:**

Kalau script masih error, test manual:

### **STEP 1: Manual Add Data**
Tambah data manual ke spreadsheet:
```
Row 2: #MANUAL-001 | Test Manual | Asrama Test | Lantai Test | 2025-11-08 | Manual test | Antrian | 08123456789 | Admin | 0 | 
```

### **STEP 2: Test Dashboard**
- Refresh app
- Kalau dashboard show data = read OK, write yang bermasalah
- Kalau dashboard tetap kosong = read juga bermasalah

## 💡 **Common Issues:**

1. **"Anyone" permission** belum di-set
2. **Script execution** disabled
3. **Sharing settings** spreadsheet salah
4. **Browser blocking** third-party requests

---

**Check deployment permissions dulu, lalu test lagi! 🚀**