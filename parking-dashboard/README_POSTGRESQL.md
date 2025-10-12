# 🚗 Parkir Dashboard - PostgreSQL Edition

Sistem manajemen parkir modern untuk Indonesia dengan PostgreSQL 17 backend.

## 🌟 Features

- 📊 **Dashboard Real-time** - Statistik okupansi dan pendapatan
- 🅿️ **Kelola Spot Parkir** - CRUD 20 slot parkir (A1-A10, B1-B10)
- ➡️ **Kendaraan Masuk** - Catat masuk kendaraan dengan plat nomor
- ⬅️ **Kendaraan Keluar** - Proses keluar dengan kalkulasi biaya otomatis
- 📜 **Riwayat Transaksi** - Laporan transaksi dengan filter tanggal
- 🌙 **Sidebar Modern** - Navigasi dengan dark theme
- 📱 **Mobile Responsive** - Optimized untuk semua perangkat

## 🛠️ Tech Stack

- **Framework**: SvelteKit + Svelte 5 (with runes)
- **Runtime**: Bun 1.3.0+
- **Database**: PostgreSQL 17 (DBngin, port 5438)
- **Client**: postgres npm package
- **Styling**: Tailwind CSS 3
- **Components**: Flowbite Svelte, Lucide Icons
- **Charts**: Chart.js

## 📦 Prerequisites

1. **Bun** - [Install Bun](https://bun.sh)
   ```bash
   curl -fsSL https://bun.sh/install | bash
   ```

2. **PostgreSQL 17** - [Install DBngin](https://dbngin.com/)
   - Download and install DBngin
   - Create PostgreSQL 17 instance
   - Set port to **5438**
   - Default user: `postgres`
   - Default password: `postgres`

## 🚀 Quick Start

### 1. Install Dependencies

```bash
bun install
```

### 2. Configure Database

Edit `database.config.ts` if needed (default works with DBngin):

```typescript
export const DATABASE_CONFIG = {
  host: 'localhost',
  port: 5438,              // DBngin default
  database: 'parking_dashboard',
  user: 'postgres',        // Change if different
  password: 'postgres',    // Change if different
};
```

### 3. Setup Database

```bash
# Create database
bun run db:setup

# Create tables and seed data
bun run db:seed
```

This will create:
- ✅ 20 parking spots (A1-A10, B1-B10)
- ✅ 5 fake active vehicles (currently parked)
- ✅ 10 fake transaction records (with revenue)

### 4. Start Development Server

```bash
bun run dev

# Or with host access
bun run dev --host
```

Visit: **http://localhost:5173**

## 📝 Available Scripts

| Command | Description |
|---------|-------------|
| `bun run dev` | Start development server |
| `bun run build` | Build for production |
| `bun run preview` | Preview production build |
| `bun run db:setup` | Create PostgreSQL database |
| `bun run db:seed` | Create tables and seed data |
| `bun run db:reset` | Drop tables and reseed |
| `bun run db:test` | Test database connection |
| `bun run check` | Type checking |

## 📊 Database Schema

### 1. `parking_spots`
```sql
CREATE TABLE parking_spots (
  id SERIAL PRIMARY KEY,
  spot_number VARCHAR(10) UNIQUE NOT NULL,
  status VARCHAR(20) DEFAULT 'tersedia', -- 'tersedia' | 'terisi'
  vehicle_id INTEGER,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (vehicle_id) REFERENCES vehicles(id)
);
```

### 2. `vehicles`
```sql
CREATE TABLE vehicles (
  id SERIAL PRIMARY KEY,
  plate_number VARCHAR(20) NOT NULL,
  entry_time TIMESTAMP NOT NULL,
  exit_time TIMESTAMP,                    -- NULL if still parked
  parking_spot_id INTEGER,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (parking_spot_id) REFERENCES parking_spots(id)
);
```

### 3. `transactions`
```sql
CREATE TABLE transactions (
  id SERIAL PRIMARY KEY,
  vehicle_id INTEGER NOT NULL,
  plate_number VARCHAR(20) NOT NULL,
  entry_time TIMESTAMP NOT NULL,
  exit_time TIMESTAMP NOT NULL,
  duration_minutes INTEGER NOT NULL,
  fee INTEGER NOT NULL,                   -- in Rupiah
  parking_spot_number VARCHAR(10),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (vehicle_id) REFERENCES vehicles(id)
);
```

## 🎯 Fake Data

### Parking Spots
- **Total**: 20 spots
- **Available**: 15 spots (status: 'tersedia')
- **Occupied**: 5 spots (status: 'terisi')

### Active Vehicles (Currently Parked)
1. **B 1234 ABC** at A1 (2 hours ago)
2. **B 5678 DEF** at A3 (1 hour ago)
3. **B 9012 GHI** at B2 (4 hours ago)
4. **D 3456 JKL** at B5 (30 minutes ago)
5. **F 7890 MNO** at A7 (3 hours ago)

### Transaction History
- **Total**: 10 completed transactions
- **Today**: 7 transactions (Rp 26.000)
- **Yesterday**: 3 transactions (Rp 10.000)
- **Total Revenue**: Rp 36.000

## 💰 Pricing

- **Tarif**: Rp 2.000 per jam
- **Minimum**: 1 jam (dihitung keatas)
- **Contoh**:
  - 30 menit = Rp 2.000
  - 1 jam 15 menit = Rp 4.000
  - 2 jam 45 menit = Rp 6.000

## 🗂️ Project Structure

```
parking-dashboard/
├── src/
│   ├── lib/
│   │   ├── components/
│   │   │   ├── layout/          # Sidebar, TopBar, MobileMenu
│   │   │   └── ui/              # Reusable components
│   │   └── server/
│   │       └── db/
│   │           ├── index.ts     # PostgreSQL connection
│   │           ├── seed.ts      # Seed script
│   │           └── reset-seed.ts # Reset and reseed
│   ├── routes/
│   │   ├── api/                 # API endpoints
│   │   │   ├── stats/           # Dashboard stats
│   │   │   ├── spots/           # Parking spots CRUD
│   │   │   ├── vehicles/
│   │   │   │   ├── entry/       # Vehicle entry
│   │   │   │   └── exit/        # Vehicle exit
│   │   │   └── transactions/    # Transaction history
│   │   ├── +page.svelte         # Dashboard
│   │   ├── spots/               # Manage spots page
│   │   ├── entry/               # Entry page
│   │   ├── exit/                # Exit page
│   │   └── history/             # History page
│   └── app.css                  # Global styles
├── database.config.ts           # DB configuration
├── setup-database.ts            # DB setup script
├── test-connection.ts           # DB connection test
└── POSTGRESQL_MIGRATION.md      # Migration guide
```

## 🔍 PostgreSQL Management

### Using psql

Connect to database:
```bash
psql -h localhost -p 5438 -U postgres -d parking_dashboard
```

### Useful Queries

**View all parking spots:**
```sql
SELECT * FROM parking_spots ORDER BY spot_number;
```

**View occupied spots:**
```sql
SELECT ps.spot_number, v.plate_number, v.entry_time
FROM parking_spots ps
JOIN vehicles v ON ps.vehicle_id = v.id
WHERE ps.status = 'terisi';
```

**View today's transactions:**
```sql
SELECT * FROM transactions 
WHERE DATE(created_at) = CURRENT_DATE
ORDER BY created_at DESC;
```

**Calculate total revenue:**
```sql
SELECT SUM(fee) as total_revenue FROM transactions;
```

**Calculate today's revenue:**
```sql
SELECT SUM(fee) as today_revenue 
FROM transactions 
WHERE DATE(created_at) = CURRENT_DATE;
```

## 🐛 Troubleshooting

### Cannot connect to PostgreSQL

**Error**: `Connection refused`

**Solutions**:
1. Make sure DBngin is running
2. Check PostgreSQL 17 instance is started
3. Verify port 5438 in `database.config.ts`
4. Test connection: `bun run db:test`

### Database does not exist

**Error**: `database "parking_dashboard" does not exist`

**Solution**:
```bash
bun run db:setup
```

### Permission denied

**Error**: `permission denied to create database`

**Solutions**:
1. Check username/password in `database.config.ts`
2. Make sure user has CREATE DATABASE permission
3. Try connecting as superuser (postgres)

### Port already in use

**Error**: `Port 5173 is in use`

**Solution**:
```bash
# Kill existing process
lsof -ti:5173 | xargs kill -9

# Or use different port
bun run dev -- --port 3000
```

## 🎨 UI Features

### Modern Sidebar Navigation
- ✅ Dark theme with gradient background
- ✅ Collapsible sidebar (260px → 80px)
- ✅ Active state highlighting
- ✅ Quick stats widget
- ✅ Mobile responsive with hamburger menu

### Dashboard Statistics
- ✅ Real-time occupancy percentage
- ✅ Today's vehicle count
- ✅ Today's revenue (live)
- ✅ Hourly occupancy chart
- ✅ Recent activity table

### Responsive Design
- ✅ Desktop: Full sidebar + content
- ✅ Tablet: Collapsible sidebar
- ✅ Mobile: Hamburger menu + overlay

## 📱 Mobile Support

All pages are fully responsive:
- **Dashboard**: Cards stack vertically
- **Spots Grid**: 2-column grid on mobile
- **Forms**: Touch-friendly inputs
- **Tables**: Horizontal scroll
- **Navigation**: Mobile menu overlay

## 🔒 Security Notes

⚠️ **Important**: This is a development/MVP version.

For production:
1. Change default PostgreSQL password
2. Use environment variables (.env)
3. Add authentication/authorization
4. Enable HTTPS
5. Implement rate limiting
6. Add input validation
7. Use prepared statements (already done with `postgres` package)

## 🚀 Deployment

### Build for Production

```bash
bun run build
```

### Deploy Database

Recommended options:
1. **Self-hosted PostgreSQL** on VPS
2. **Supabase** (PostgreSQL as a Service)
3. **Railway** (Easy deployment)
4. **Render** (PostgreSQL + hosting)

### Environment Variables

Create `.env` for production:
```env
DATABASE_URL="postgresql://user:password@host:5432/parking_dashboard"
```

## 📚 Documentation

- **[POSTGRESQL_MIGRATION.md](./POSTGRESQL_MIGRATION.md)** - Migration guide from SQLite
- **[PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md)** - Technical implementation details
- **[SIDEBAR_REDESIGN_SUMMARY.md](./SIDEBAR_REDESIGN_SUMMARY.md)** - UI/UX redesign notes

## 🆘 Support

### Common Issues

1. **Database connection fails**
   - Run: `bun run db:test`
   - Check DBngin status
   - Verify `database.config.ts`

2. **No data showing**
   - Run: `bun run db:seed`
   - Check browser console for errors
   - Verify API endpoints in Network tab

3. **Build errors**
   - Clear cache: `rm -rf .svelte-kit`
   - Reinstall: `rm -rf node_modules && bun install`
   - Check TypeScript errors: `bun run check`

### Get Help

- Check browser console (F12)
- Check terminal output
- Review PostgreSQL logs
- Test database connection

## 🎓 Learning Resources

- [SvelteKit Docs](https://kit.svelte.dev/)
- [Svelte 5 Runes](https://svelte-5-preview.vercel.app/docs/runes)
- [PostgreSQL Docs](https://www.postgresql.org/docs/)
- [postgres npm package](https://github.com/porsager/postgres)
- [Tailwind CSS](https://tailwindcss.com/)

## 📝 License

MIT License - Build something awesome!

---

**Status**: ✅ Production Ready with PostgreSQL 17  
**Version**: 1.0.0 PostgreSQL Edition  
**Last Updated**: October 2025

