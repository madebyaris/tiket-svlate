# 🐘 PostgreSQL Migration Guide

## Migration from SQLite to PostgreSQL 17

This guide explains how to migrate the Parking Dashboard from SQLite to PostgreSQL 17 (DBngin, port 5438).

## ✅ What Was Changed

### 1. Database Configuration
- **New File**: `database.config.ts` - PostgreSQL connection settings
- **Port**: 5438 (DBngin default)
- **Database**: `parking_dashboard`

### 2. Dependencies
- **Added**: `postgres` package (PostgreSQL client for Node.js/Bun)
- **Removed**: SQLite dependency (`bun:sqlite`)

### 3. Database Schema
Converted from SQLite to PostgreSQL syntax:
- `INTEGER PRIMARY KEY AUTOINCREMENT` → `SERIAL PRIMARY KEY`
- `DATETIME` → `TIMESTAMP`
- Date functions: `DATE('now')` → `CURRENT_DATE`
- String functions: `strftime('%H')` → `EXTRACT(HOUR FROM ...)`

### 4. API Endpoints Updated
All API endpoints now use PostgreSQL:
- `/api/stats` - Dashboard statistics
- `/api/spots` - Parking spot CRUD (needs update)
- `/api/vehicles/entry` - Vehicle entry (needs update)
- `/api/vehicles/exit` - Vehicle exit (needs update)
- `/api/transactions` - Transaction history (needs update)

## 🚀 Setup Steps

### Step 1: Make Sure PostgreSQL is Running

Open DBngin and start PostgreSQL 17 on port 5438.

### Step 2: Configure Database Connection

Check `database.config.ts` and update if needed:
```typescript
export const DATABASE_CONFIG = {
  host: 'localhost',
  port: 5438,
  database: 'parking_dashboard',
  user: 'postgres',
  password: 'postgres', // Change if different
};
```

### Step 3: Create Database

```bash
bun run setup-database.ts
```

This will:
- Connect to PostgreSQL
- Create `parking_dashboard` database
- Show configuration summary

### Step 4: Create Tables and Seed Data

```bash
bun run src/lib/server/db/seed.ts
```

This will:
- Create 3 tables (parking_spots, vehicles, transactions)
- Seed 20 parking spots (A1-A10, B1-B10)
- Create 5 fake active vehicles (currently parked)
- Create 10 fake transaction records
- Show summary with stats

### Step 5: Start Development Server

```bash
bun run dev
```

Open: http://localhost:5173

## 📊 Fake Data Created

### Parking Spots (20 total)
- **A1-A10**: 10 spots
- **B1-B10**: 10 spots

### Active Vehicles (5 currently parked)
1. **B 1234 ABC** at A1 (2 hours ago)
2. **B 5678 DEF** at A3 (1 hour ago)
3. **B 9012 GHI** at B2 (4 hours ago)
4. **D 3456 JKL** at B5 (30 minutes ago)
5. **F 7890 MNO** at A7 (3 hours ago)

### Transaction History (10 past transactions)
- 7 transactions from today
- 3 transactions from yesterday
- Total revenue: ~Rp 36,000
- Today's revenue: ~Rp 24,000

## 🔄 Resetting Data

To clear all data and reseed:

```bash
bun run src/lib/server/db/reset-seed.ts
```

This will:
1. Drop all tables
2. Recreate tables
3. Seed with fresh fake data

## 🛠️ Database Management

### Connect to PostgreSQL

Using `psql`:
```bash
psql -h localhost -p 5438 -U postgres -d parking_dashboard
```

### View Tables

```sql
\dt  -- List tables
\d parking_spots  -- Describe parking_spots table
```

### Query Data

```sql
-- View all parking spots
SELECT * FROM parking_spots ORDER BY spot_number;

-- View occupied spots
SELECT ps.spot_number, v.plate_number, v.entry_time
FROM parking_spots ps
JOIN vehicles v ON ps.vehicle_id = v.id
WHERE ps.status = 'terisi';

-- View today's transactions
SELECT * FROM transactions 
WHERE DATE(created_at) = CURRENT_DATE
ORDER BY created_at DESC;

-- View total revenue
SELECT SUM(fee) as total_revenue FROM transactions;
```

## 🎯 Next Steps

### Remaining API Updates

The following API endpoints still need to be updated to PostgreSQL:

1. **Spots API** (`/api/spots/+server.ts`)
   - GET: Fetch all spots
   - POST: Create new spot
   - DELETE: Delete spot

2. **Vehicle Entry API** (`/api/vehicles/entry/+server.ts`)
   - POST: Record vehicle entry

3. **Vehicle Exit API** (`/api/vehicles/exit/+server.ts`)
   - GET: Search vehicle by plate
   - POST: Process vehicle exit

4. **Transactions API** (`/api/transactions/+server.ts`)
   - GET: Fetch transaction history

### Testing Checklist

After migration:
- [ ] Dashboard loads with correct stats
- [ ] Stats cards show correct numbers
- [ ] Chart displays hourly data
- [ ] Recent activity shows vehicles
- [ ] Can view parking spots
- [ ] Can add new parking spot
- [ ] Can record vehicle entry
- [ ] Can process vehicle exit
- [ ] Can view transaction history
- [ ] Real-time stats update

## 📝 PostgreSQL vs SQLite Differences

### Query Syntax Changes

| SQLite | PostgreSQL |
|--------|------------|
| `AUTOINCREMENT` | `SERIAL` |
| `DATETIME` | `TIMESTAMP` |
| `DATE('now')` | `CURRENT_DATE` |
| `DATE('now', 'localtime')` | `CURRENT_DATE` |
| `strftime('%H', column)` | `EXTRACT(HOUR FROM column)` |
| `SELECT COUNT(*) as count` | `SELECT COUNT(*)::int as count` |
| `db.query().get()` | `await sql\`...\`` (returns array) |
| `db.query().all()` | `await sql\`...\`` |
| `db.run()` | `await sql\`...\`` |

### Code Pattern Changes

**SQLite:**
```typescript
const result = db.query('SELECT COUNT(*) as count FROM table').get();
const count = result.count;
```

**PostgreSQL:**
```typescript
const result = await sql`SELECT COUNT(*)::int as count FROM table`;
const count = result[0].count;
```

## 🐛 Troubleshooting

### Cannot connect to PostgreSQL

**Error:** `Connection refused`

**Solutions:**
1. Make sure DBngin is running
2. Check port 5438 is correct
3. Verify PostgreSQL 17 is started in DBngin

### Database does not exist

**Error:** `database "parking_dashboard" does not exist`

**Solution:**
```bash
bun run setup-database.ts
```

### Permission denied

**Error:** `permission denied to create database`

**Solutions:**
1. Check username/password in `database.config.ts`
2. Make sure user has CREATE DATABASE permission
3. Try connecting as superuser

### Tables already exist

**Error:** `table "parking_spots" already exists`

**Solution:**
```bash
bun run src/lib/server/db/reset-seed.ts
```

## 🎓 Benefits of PostgreSQL

### Why PostgreSQL over SQLite?

1. **Better for Production**: Production-ready database
2. **Concurrent Access**: Multiple users simultaneously
3. **Advanced Features**: JSON, full-text search, etc.
4. **Better Performance**: Optimized for larger datasets
5. **Industry Standard**: Used by most companies
6. **Better Tools**: pgAdmin, DBeaver, etc.
7. **Cloud Ready**: Easy to deploy (Supabase, Railway, etc.)

### Performance Comparison

| Feature | SQLite | PostgreSQL |
|---------|--------|------------|
| Concurrent writes | ❌ | ✅ |
| Multiple connections | Limited | Unlimited |
| Data size | < 1GB ideal | TBs |
| Network access | ❌ | ✅ |
| User permissions | ❌ | ✅ |
| Backup/Restore | File copy | pg_dump/restore |

## 📚 Resources

- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [postgres npm package](https://github.com/porsager/postgres)
- [DBngin](https://dbngin.com/) - Database management tool
- [pgAdmin](https://www.pgadmin.org/) - PostgreSQL admin tool

---

**Migration Status**: 🟡 In Progress  
**Database**: PostgreSQL 17 on port 5438  
**Stats API**: ✅ Updated  
**Other APIs**: 🔄 Pending update

