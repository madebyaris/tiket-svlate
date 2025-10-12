# 🚗 Parking Dashboard MVP

Sistem manajemen parkir modern untuk Indonesia menggunakan Bun, SvelteKit, dan SQLite.

## 🎯 Fitur Utama

- ✅ **Dashboard Real-time** - Statistik okupansi, pendapatan, dan aktivitas terbaru
- ✅ **Kelola Spot Parkir** - Tambah, hapus, dan monitor status spot parkir
- ✅ **Kendaraan Masuk** - Catat kendaraan masuk dengan validasi
- ✅ **Kendaraan Keluar** - Proses keluar dengan kalkulasi biaya otomatis (Rp 2.000/jam)
- ✅ **Riwayat Transaksi** - Laporan harian dan filter berdasarkan tanggal
- ✅ **Grafik Okupansi** - Visualisasi data parkir per jam
- ✅ **Responsive Design** - Mobile-friendly UI

## 🛠️ Tech Stack

- **Runtime**: Bun v1.3+ (30x lebih cepat dari npm)
- **Framework**: SvelteKit v2
- **Database**: SQLite (native Bun support)
- **UI**: Tailwind CSS + Flowbite Svelte
- **Charts**: Chart.js
- **Icons**: Lucide Svelte

## 📦 Instalasi

### Prerequisites

- [Bun](https://bun.sh) v1.3 atau lebih baru

### Setup

1. Clone atau download project ini

2. Install dependencies:
```bash
cd parking-dashboard
bun install
```

3. Database sudah otomatis terisi dengan 20 spot parkir (A1-A10, B1-B10)

4. Jalankan development server:
```bash
bun run dev
```

5. Buka browser di `http://localhost:5173`

## 📖 Penggunaan

### 1. Dashboard
- Lihat statistik real-time: total spot, terisi, tersedia, okupansi
- Grafik okupansi per jam
- Aktivitas terbaru kendaraan masuk/keluar
- Pendapatan hari ini

### 2. Kelola Spot Parkir
- Lihat semua spot dengan status (hijau = tersedia, merah = terisi)
- Tambah spot baru dengan nomor custom (contoh: C1, D5)
- Hapus spot yang tidak terpakai (hanya yang tersedia)

### 3. Kendaraan Masuk
- Input nomor plat kendaraan
- Pilih spot parkir yang tersedia
- Waktu masuk otomatis tercatat
- Validasi: tidak bisa parkir 2x dengan plat yang sama

### 4. Kendaraan Keluar
- Cari kendaraan berdasarkan nomor plat
- Lihat detail: waktu masuk, durasi, biaya
- Proses keluar dan pembayaran
- Spot otomatis jadi tersedia

### 5. Riwayat Transaksi
- Filter berdasarkan tanggal
- Lihat semua transaksi
- Summary: total kendaraan dan pendapatan
- Detail: nomor plat, spot, waktu masuk/keluar, durasi, biaya

## 💰 Tarif Parkir

- **Rp 2.000 per jam**
- Durasi dihitung pembulatan ke atas
- Contoh: 
  - 30 menit = 1 jam = Rp 2.000
  - 1 jam 15 menit = 2 jam = Rp 4.000
  - 2 jam 45 menit = 3 jam = Rp 6.000

## 📂 Struktur Database

### parking_spots
- `id` - Primary key
- `spot_number` - Nomor spot (A1, B5, dll)
- `status` - 'tersedia' atau 'terisi'
- `vehicle_id` - ID kendaraan yang parkir (jika terisi)

### vehicles
- `id` - Primary key
- `plate_number` - Nomor plat kendaraan
- `entry_time` - Waktu masuk
- `exit_time` - Waktu keluar (null jika masih parkir)
- `parking_spot_id` - ID spot parkir

### transactions
- `id` - Primary key
- `vehicle_id` - ID kendaraan
- `plate_number` - Nomor plat
- `entry_time` - Waktu masuk
- `exit_time` - Waktu keluar
- `duration_minutes` - Durasi dalam menit
- `fee` - Biaya parkir
- `parking_spot_number` - Nomor spot

## 🚀 Deployment

### Build untuk Production

```bash
bun run build
```

### Preview Production Build

```bash
bun run preview
```

### Deploy Options

- **Vercel** - Recommended untuk SvelteKit
- **Netlify** - Static adapter
- **VPS** - Dengan Node.js atau Bun runtime

## 🔧 Kustomisasi

### Ubah Tarif Parkir

Edit di `src/routes/api/vehicles/exit/+server.ts`:
```typescript
const fee = durationHours * 2000; // Ubah nilai 2000 sesuai tarif
```

### Tambah Spot Parkir Default

Edit di `src/lib/server/db/seed.ts`:
```typescript
const spots = [
  ...Array.from({ length: 10 }, (_, i) => `A${i + 1}`),
  ...Array.from({ length: 10 }, (_, i) => `B${i + 1}`),
  ...Array.from({ length: 10 }, (_, i) => `C${i + 1}`) // Tambah baris ini
];
```

## 📝 API Endpoints

- `GET /api/stats` - Dashboard statistics
- `GET /api/spots` - List parking spots
- `POST /api/spots` - Create parking spot
- `DELETE /api/spots` - Delete parking spot
- `POST /api/vehicles/entry` - Record vehicle entry
- `GET /api/vehicles/exit?plate_number=XXX` - Search vehicle
- `POST /api/vehicles/exit` - Process vehicle exit
- `GET /api/transactions?date=YYYY-MM-DD` - Get transactions

## 🐛 Troubleshooting

### Database tidak terisi
```bash
bun run src/lib/server/db/seed.ts
```

### Port sudah digunakan
Ubah port di `package.json`:
```json
"dev": "vite dev --port 3000"
```

## 📄 License

MIT License - Bebas digunakan untuk project komersial atau personal

## 🤝 Kontribusi

Silakan buat issue atau pull request untuk perbaikan dan fitur baru!

## 📧 Kontak

Untuk pertanyaan atau bantuan, silakan buat issue di repository ini.

---

**Built with ❤️ using Bun + SvelteKit**
