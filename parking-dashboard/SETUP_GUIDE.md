# 🚀 Quick Setup Guide - Parkir Dashboard

## Prerequisites

### 1. Install Bun
```bash
curl -fsSL https://bun.sh/install | bash
```

### 2. Install DBngin
- Download from [dbngin.com](https://dbngin.com/)
- Install PostgreSQL 17
- Set port to **5438**

## Setup Steps

### Step 1: Install Dependencies
```bash
cd parking-dashboard
bun install
```

### Step 2: Start PostgreSQL
- Open DBngin
- Start PostgreSQL 17 instance (port 5438)

### Step 3: Create Database
```bash
bun run db:setup
```

Expected output:
```
✅ Database 'parking_dashboard' created successfully!
```

### Step 4: Seed Data
```bash
bun run db:seed
```

Expected output:
```
✅ Created 20 parking spots
✅ Created 5 active vehicles
✅ Created 10 transaction records
💰 Total Revenue: Rp 36.000
💵 Today's Revenue: Rp 26.000
```

### Step 5: Test Connection
```bash
bun run db:test
```

Expected output:
```
✅ PostgreSQL connection successful
✅ Parking Spots: 20
✅ Active Vehicles: 5
✅ Transactions: 10
```

### Step 6: Start Server
```bash
bun run dev
```

Visit: **http://localhost:5173**

## Troubleshooting

### Problem: Cannot connect to PostgreSQL
**Solution:** Make sure DBngin is running and PostgreSQL 17 is started

### Problem: Database already exists
**Solution:** This is normal! Just run `bun run db:seed` to add data

### Problem: Permission denied
**Solution:** Check `database.config.ts` - update username/password if needed

### Problem: Port 5173 in use
**Solution:** `lsof -ti:5173 | xargs kill -9` then restart server

## What You'll See

### Dashboard (http://localhost:5173)
- **Stats Cards**: Total spots (20), Available (15), Occupied (5)
- **Today's Revenue**: Rp 26.000
- **Today's Vehicles**: 7
- **Chart**: Hourly occupancy graph
- **Recent Activity**: Latest vehicle entries/exits

### Navigation (Sidebar)
- 📊 Dashboard - Main overview
- 🅿️ Kelola Spot - Manage parking spots
- ➡️ Kendaraan Masuk - Vehicle entry
- ⬅️ Kendaraan Keluar - Vehicle exit
- 📜 Riwayat Transaksi - Transaction history

## Database Contents

### Parking Spots (20)
- A1, A2, A3, A4, A5, A6, A7, A8, A9, A10
- B1, B2, B3, B4, B5, B6, B7, B8, B9, B10

### Active Vehicles (5)
- B 1234 ABC at A1 (2h ago)
- B 5678 DEF at A3 (1h ago)
- B 9012 GHI at B2 (4h ago)
- D 3456 JKL at B5 (30min ago)
- F 7890 MNO at A7 (3h ago)

### Transactions (10)
- 7 from today (Rp 26.000)
- 3 from yesterday (Rp 10.000)

## Reset Data

To start fresh:
```bash
bun run db:reset
```

This will:
1. Drop all tables
2. Recreate tables
3. Reseed with fresh data

## Useful Commands

```bash
# Development
bun run dev              # Start server
bun run build            # Build for production
bun run preview          # Preview build

# Database
bun run db:setup         # Create database
bun run db:seed          # Seed data
bun run db:reset         # Reset & reseed
bun run db:test          # Test connection

# PostgreSQL (direct)
psql -h localhost -p 5438 -U postgres -d parking_dashboard
```

## Configuration

Edit `database.config.ts` if needed:

```typescript
export const DATABASE_CONFIG = {
  host: 'localhost',
  port: 5438,           // Change if different
  database: 'parking_dashboard',
  user: 'postgres',     // Change if different
  password: 'postgres'  // Change if different
};
```

## Support

- **Full Documentation**: [README_POSTGRESQL.md](./README_POSTGRESQL.md)
- **Migration Guide**: [POSTGRESQL_MIGRATION.md](./POSTGRESQL_MIGRATION.md)
- **Complete Summary**: [POSTGRESQL_COMPLETE.md](./POSTGRESQL_COMPLETE.md)

---

**Ready to go!** 🎉

Open http://localhost:5173 and start managing your parking lot!

