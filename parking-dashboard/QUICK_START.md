# 🚀 Quick Start Guide - Parking Dashboard

## Prerequisites

✅ **Bun v1.3+** harus sudah terinstall. Cek dengan:
```bash
bun --version
```

Jika belum terinstall, kunjungi: https://bun.sh

## 3-Step Setup

### 1️⃣ Install Dependencies
```bash
cd parking-dashboard
bun install
```

### 2️⃣ Verify Database
```bash
bun verify-db.ts
```

Output yang diharapkan:
```
🔍 Verifying Database...
✅ Parking spots: 20
✅ Vehicles: 0
✅ Transactions: 0
✨ Database is ready!
```

### 3️⃣ Start Development Server
```bash
bun run dev
```

Buka browser di: **http://localhost:5173**

## 🎯 First Time Usage

### Test the Complete Flow

1. **Dashboard** (http://localhost:5173)
   - Lihat 20 spot parkir tersedia
   - Semua stats menunjukkan 0 (belum ada data)

2. **Kendaraan Masuk** (Menu: Kendaraan Masuk)
   - Input: `B 1234 ABC`
   - Pilih spot: `A1`
   - Klik "Catat Kendaraan Masuk"
   - ✅ Berhasil!

3. **Kelola Spot** (Menu: Kelola Spot)
   - Lihat spot A1 sekarang merah (terisi)
   - Status berubah real-time

4. **Dashboard** (Menu: Dashboard)
   - Stats update: Terisi = 1, Tersedia = 19
   - Activity table menampilkan kendaraan yang baru masuk

5. **Kendaraan Keluar** (Menu: Kendaraan Keluar)
   - Search: `B 1234 ABC`
   - Lihat detail durasi dan biaya
   - Klik "Proses Keluar & Bayar"
   - ✅ Spot A1 jadi tersedia lagi

6. **Riwayat** (Menu: Riwayat)
   - Lihat transaksi yang baru saja terjadi
   - Total pendapatan tercatat

## 📱 Page Tour

### Dashboard (/)
- **Stats Cards**: Total, Terisi, Tersedia, Okupansi, Kendaraan Hari Ini, Pendapatan
- **Chart**: Grafik okupansi per jam
- **Activity Table**: 10 aktivitas terbaru

### Kelola Spot (/spots)
- **Grid View**: Semua spot dengan warna status
- **Add Button**: Tambah spot baru (contoh: C1, D5)
- **Delete Button**: Hapus spot kosong

### Kendaraan Masuk (/entry)
- **Nomor Plat**: Input plat kendaraan
- **Waktu Masuk**: Auto-filled
- **Pilih Spot**: Dropdown spot tersedia
- **Submit**: Catat masuk

### Kendaraan Keluar (/exit)
- **Search**: Cari by nomor plat
- **Detail**: Tampilan durasi & biaya
- **Process**: Proses keluar dan bayar

### Riwayat (/history)
- **Filter**: Tanggal atau semua data
- **Summary**: Total kendaraan & revenue
- **Table**: Detail semua transaksi

## 💡 Tips & Tricks

### Test Data Generator
```bash
# Isi dengan beberapa kendaraan untuk testing
```

| Nomor Plat | Spot |
|-----------|------|
| B 1234 ABC | A1 |
| B 5678 DEF | A2 |
| B 9012 GHI | B1 |
| B 3456 JKL | B2 |

### Database Reset
```bash
# Hapus database dan seed ulang
rm parking.db
bun run src/lib/server/db/seed.ts
```

### Custom Port
Edit `package.json`:
```json
"dev": "vite dev --port 3000"
```

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill proses di port 5173
lsof -ti:5173 | xargs kill -9

# Atau gunakan port lain
bun run dev -- --port 3000
```

### Database Not Found
```bash
# Re-seed database
bun run src/lib/server/db/seed.ts
```

### Spot Already Occupied Error
- Database state mungkin inconsistent
- Reset dengan hapus parking.db dan seed ulang

### Module Not Found
```bash
# Reinstall dependencies
rm -rf node_modules bun.lock
bun install
```

## 📊 Demo Scenario

### Skenario Lengkap (5 menit)

**Pagi (08:00)**
1. 5 mobil masuk: B 1234 ABC, B 5678 DEF, B 9012 GHI, B 3456 JKL, B 7890 MNO
2. Dashboard menunjukkan: Terisi = 5, Tersedia = 15, Okupansi = 25%

**Siang (12:00)** - 4 jam kemudian
1. 2 mobil keluar: B 1234 ABC, B 5678 DEF
2. Biaya masing-masing: Rp 8.000 (4 jam × Rp 2.000)
3. Revenue: Rp 16.000
4. Terisi = 3, Tersedia = 17

**Sore (17:00)** - 5 jam kemudian
1. 3 mobil keluar: B 9012 GHI, B 3456 JKL, B 7890 MNO
2. Total durasi: ~9 jam
3. Biaya masing-masing: Rp 18.000
4. Total revenue hari ini: Rp 70.000

**Riwayat**
- Filter "Hari Ini"
- Lihat 5 transaksi
- Total kendaraan: 5
- Total pendapatan: Rp 70.000

## 🎯 Next Steps

1. ✅ Familiarize dengan semua halaman
2. ✅ Test complete flow (masuk → keluar)
3. ✅ Coba tambah/hapus spot parkir
4. ✅ Lihat grafik dan laporan
5. ✅ Test dengan multiple vehicles
6. ✅ Eksplorasi date filtering

## 🌟 Pro Tips

- **Bookmark**: Dashboard, Entry, Exit untuk akses cepat
- **Keyboard**: Enter untuk submit form
- **Mobile**: Test responsiveness di mobile view
- **Data**: Gunakan format plat konsisten (B 1234 ABC)

## 📞 Need Help?

Check:
1. README.md - Full documentation
2. PROJECT_SUMMARY.md - Technical details
3. Source code comments
4. Browser console untuk errors

---

**Happy Parking! 🚗💨**

