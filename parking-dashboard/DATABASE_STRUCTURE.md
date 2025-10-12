# 📊 Database Structure - Parking Dashboard

## Entity Relationship Diagram

```
┌─────────────────────┐
│     vehicles        │
├─────────────────────┤
│ id (PK)             │
│ plate_number        │
│ entry_time          │
│ exit_time           │
│ parking_spot_id (FK)│◄─────┐
│ created_at          │      │
└─────────────────────┘      │
         │                   │
         │                   │
         │                   │
         ▼                   │
┌─────────────────────┐      │
│   transactions      │      │
├─────────────────────┤      │
│ id (PK)             │      │
│ vehicle_id (FK)     │──────┘
│ plate_number        │
│ entry_time          │
│ exit_time           │
│ duration_minutes    │
│ fee                 │
│ parking_spot_number │
│ created_at          │
└─────────────────────┘
         │
         │
         │
         ▼
┌─────────────────────┐
│   parking_spots     │
├─────────────────────┤
│ id (PK)             │
│ spot_number (UNIQUE)│
│ status              │
│ vehicle_id (FK)     │──────┐
│ created_at          │      │
│ updated_at          │      │
└─────────────────────┘      │
         │                   │
         └───────────────────┘
```

## Tables Detail

### 1. parking_spots

**Purpose**: Store all parking spot information

| Column | Type | Description | Example |
|--------|------|-------------|---------|
| id | SERIAL | Auto-increment primary key | 1 |
| spot_number | VARCHAR(10) | Unique spot identifier | "A1" |
| status | VARCHAR(20) | Current status | "tersedia" or "terisi" |
| vehicle_id | INTEGER | Current vehicle (FK) | 5 or NULL |
| created_at | TIMESTAMP | Creation time | 2025-10-12 12:00:00 |
| updated_at | TIMESTAMP | Last update time | 2025-10-12 13:30:00 |

**Constraints**:
- `spot_number` must be UNIQUE
- `vehicle_id` references `vehicles(id)` ON DELETE SET NULL

**Sample Data**:
```sql
┌────┬─────────────┬──────────┬────────────┬─────────────────────┐
│ id │ spot_number │  status  │ vehicle_id │     updated_at      │
├────┼─────────────┼──────────┼────────────┼─────────────────────┤
│  1 │ A1          │ terisi   │ 1          │ 2025-10-12 12:30:00 │
│  2 │ A2          │ tersedia │ NULL       │ 2025-10-12 12:00:00 │
│  3 │ A3          │ terisi   │ 2          │ 2025-10-12 13:00:00 │
│  4 │ A4          │ tersedia │ NULL       │ 2025-10-12 12:00:00 │
│  5 │ A5          │ tersedia │ NULL       │ 2025-10-12 12:00:00 │
│... │ ...         │ ...      │ ...        │ ...                 │
│ 20 │ B10         │ tersedia │ NULL       │ 2025-10-12 12:00:00 │
└────┴─────────────┴──────────┴────────────┴─────────────────────┘
```

---

### 2. vehicles

**Purpose**: Track all vehicles (current and past)

| Column | Type | Description | Example |
|--------|------|-------------|---------|
| id | SERIAL | Auto-increment primary key | 1 |
| plate_number | VARCHAR(20) | Vehicle license plate | "B 1234 ABC" |
| entry_time | TIMESTAMP | Entry timestamp | 2025-10-12 10:30:00 |
| exit_time | TIMESTAMP | Exit timestamp (NULL if parked) | 2025-10-12 12:30:00 or NULL |
| parking_spot_id | INTEGER | Assigned spot (FK) | 1 |
| created_at | TIMESTAMP | Record creation | 2025-10-12 10:30:00 |

**Constraints**:
- `parking_spot_id` references `parking_spots(id)` ON DELETE SET NULL

**Sample Data (Active Vehicles)**:
```sql
┌────┬──────────────┬─────────────────────┬───────────┬─────────────────┐
│ id │ plate_number │     entry_time      │ exit_time │ parking_spot_id │
├────┼──────────────┼─────────────────────┼───────────┼─────────────────┤
│  1 │ B 1234 ABC   │ 2025-10-12 10:30:00 │ NULL      │ 1               │
│  2 │ B 5678 DEF   │ 2025-10-12 12:00:00 │ NULL      │ 3               │
│  3 │ B 9012 GHI   │ 2025-10-12 09:00:00 │ NULL      │ 12              │
│  4 │ D 3456 JKL   │ 2025-10-12 12:45:00 │ NULL      │ 15              │
│  5 │ F 7890 MNO   │ 2025-10-12 10:00:00 │ NULL      │ 7               │
└────┴──────────────┴─────────────────────┴───────────┴─────────────────┘
```

**Sample Data (Exited Vehicles)**:
```sql
┌────┬──────────────┬─────────────────────┬─────────────────────┬─────────────────┐
│ id │ plate_number │     entry_time      │     exit_time       │ parking_spot_id │
├────┼──────────────┼─────────────────────┼─────────────────────┼─────────────────┤
│  6 │ B 1111 AAA   │ 2025-10-12 03:00:00 │ 2025-10-12 05:00:00 │ NULL            │
│  7 │ B 2222 BBB   │ 2025-10-12 05:00:00 │ 2025-10-12 06:00:00 │ NULL            │
│  8 │ B 3333 CCC   │ 2025-10-12 06:00:00 │ 2025-10-12 07:30:00 │ NULL            │
│... │ ...          │ ...                 │ ...                 │ ...             │
└────┴──────────────┴─────────────────────┴─────────────────────┴─────────────────┘
```

---

### 3. transactions

**Purpose**: Historical record of all parking transactions

| Column | Type | Description | Example |
|--------|------|-------------|---------|
| id | SERIAL | Auto-increment primary key | 1 |
| vehicle_id | INTEGER | Reference to vehicle (FK) | 6 |
| plate_number | VARCHAR(20) | Copy of plate number | "B 1111 AAA" |
| entry_time | TIMESTAMP | Entry timestamp | 2025-10-12 03:00:00 |
| exit_time | TIMESTAMP | Exit timestamp | 2025-10-12 05:00:00 |
| duration_minutes | INTEGER | Parking duration | 120 |
| fee | INTEGER | Charged fee (Rp) | 4000 |
| parking_spot_number | VARCHAR(10) | Spot used | "A2" |
| created_at | TIMESTAMP | Transaction time | 2025-10-12 05:00:00 |

**Constraints**:
- `vehicle_id` references `vehicles(id)` ON DELETE CASCADE

**Sample Data**:
```sql
┌────┬────────────┬──────────────┬──────────────┬─────────┬──────┬──────────┐
│ id │ vehicle_id │ plate_number │   duration   │  fee    │ spot │  created │
├────┼────────────┼──────────────┼──────────────┼─────────┼──────┼──────────┤
│  1 │ 6          │ B 1111 AAA   │ 120 min (2h) │ 4.000   │ A2   │ Today    │
│  2 │ 7          │ B 2222 BBB   │  60 min (1h) │ 2.000   │ A4   │ Today    │
│  3 │ 8          │ B 3333 CCC   │  90 min (2h) │ 4.000   │ A5   │ Today    │
│  4 │ 9          │ D 4444 DDD   │  45 min (1h) │ 2.000   │ A6   │ Today    │
│  5 │ 10         │ F 5555 EEE   │ 180 min (3h) │ 6.000   │ B1   │ Today    │
│  6 │ 11         │ B 6666 FFF   │  30 min (1h) │ 2.000   │ B3   │ Today    │
│  7 │ 12         │ B 7777 GGG   │ 150 min (3h) │ 6.000   │ B4   │ Today    │
│  8 │ 13         │ D 8888 HHH   │  60 min (1h) │ 2.000   │ B6   │ Yesterday│
│  9 │ 14         │ F 9999 III   │  90 min (2h) │ 4.000   │ B7   │ Yesterday│
│ 10 │ 15         │ B 0000 JJJ   │ 120 min (2h) │ 4.000   │ B8   │ Yesterday│
└────┴────────────┴──────────────┴──────────────┴─────────┴──────┴──────────┘
```

## Relationships

### 1. parking_spots ↔ vehicles (One-to-One)
```
parking_spots.vehicle_id → vehicles.id
```
- One parking spot can have ONE active vehicle
- One vehicle can occupy ONE parking spot
- When vehicle exits: `parking_spots.vehicle_id = NULL`

### 2. vehicles ↔ parking_spots (Many-to-One)
```
vehicles.parking_spot_id → parking_spots.id
```
- One vehicle is assigned to ONE parking spot
- One parking spot can host MANY vehicles (over time)
- When spot deleted: `vehicles.parking_spot_id = NULL`

### 3. transactions ↔ vehicles (Many-to-One)
```
transactions.vehicle_id → vehicles.id
```
- One vehicle can have MANY transactions (multiple visits)
- One transaction belongs to ONE vehicle
- When vehicle deleted: ALL transactions deleted (CASCADE)

## Data Flow

### Scenario 1: Vehicle Entry

```
1. User enters plate number: "B 1234 ABC"
2. User selects spot: "A1"

Database Operations:
├─ INSERT INTO vehicles 
│  (plate_number, entry_time, parking_spot_id)
│  VALUES ('B 1234 ABC', NOW(), 1)
│  RETURNING id; -- Returns vehicle_id = 1
│
└─ UPDATE parking_spots
   SET status = 'terisi', 
       vehicle_id = 1,
       updated_at = NOW()
   WHERE id = 1;

Result:
✅ Vehicle recorded
✅ Spot A1 marked as occupied
```

### Scenario 2: Vehicle Exit

```
1. User enters plate number: "B 1234 ABC"
2. System finds vehicle_id = 1
3. System calculates:
   - Entry: 2025-10-12 10:30:00
   - Exit:  2025-10-12 12:30:00
   - Duration: 120 minutes (2 hours)
   - Fee: 2 hours × Rp 2.000 = Rp 4.000

Database Operations:
├─ UPDATE vehicles
│  SET exit_time = NOW()
│  WHERE id = 1;
│
├─ INSERT INTO transactions
│  (vehicle_id, plate_number, entry_time, exit_time, 
│   duration_minutes, fee, parking_spot_number)
│  VALUES (1, 'B 1234 ABC', '2025-10-12 10:30:00',
│          '2025-10-12 12:30:00', 120, 4000, 'A1');
│
└─ UPDATE parking_spots
   SET status = 'tersedia',
       vehicle_id = NULL,
       updated_at = NOW()
   WHERE id = 1;

Result:
✅ Vehicle marked as exited
✅ Transaction recorded (Rp 4.000)
✅ Spot A1 now available
```

## Common Queries

### 1. Get Available Spots
```sql
SELECT spot_number, status 
FROM parking_spots 
WHERE status = 'tersedia'
ORDER BY spot_number;
```

### 2. Get Occupied Spots with Vehicle Info
```sql
SELECT 
  ps.spot_number,
  v.plate_number,
  v.entry_time,
  EXTRACT(EPOCH FROM (NOW() - v.entry_time)) / 3600 as hours_parked
FROM parking_spots ps
JOIN vehicles v ON ps.vehicle_id = v.id
WHERE ps.status = 'terisi' AND v.exit_time IS NULL;
```

### 3. Get Today's Revenue
```sql
SELECT 
  COUNT(*) as total_transactions,
  SUM(fee) as total_revenue,
  AVG(fee) as avg_fee,
  MIN(fee) as min_fee,
  MAX(fee) as max_fee
FROM transactions
WHERE DATE(created_at) = CURRENT_DATE;
```

### 4. Get Parking Duration Statistics
```sql
SELECT 
  AVG(duration_minutes) as avg_duration,
  MIN(duration_minutes) as min_duration,
  MAX(duration_minutes) as max_duration
FROM transactions
WHERE DATE(created_at) = CURRENT_DATE;
```

### 5. Find Vehicle by Plate (Active)
```sql
SELECT 
  v.*,
  ps.spot_number
FROM vehicles v
LEFT JOIN parking_spots ps ON v.parking_spot_id = ps.id
WHERE v.plate_number = 'B 1234 ABC' 
  AND v.exit_time IS NULL;
```

## Data Integrity Rules

### Constraints
1. **Unique spot_number**: No duplicate parking spots
2. **Foreign keys**: Referential integrity enforced
3. **ON DELETE SET NULL**: Spot deletion doesn't break vehicles
4. **ON DELETE CASCADE**: Vehicle deletion removes all transactions

### Business Logic
1. **One vehicle per spot**: Enforced by `vehicle_id` uniqueness
2. **Active vehicle check**: `exit_time IS NULL`
3. **Fee calculation**: `CEIL(minutes / 60) * 2000`
4. **Minimum fee**: Rp 2.000 (1 hour minimum)

## Indexes (Performance)

```sql
-- Spot number lookup (UNIQUE automatically creates index)
CREATE UNIQUE INDEX idx_spot_number ON parking_spots(spot_number);

-- Active vehicles lookup
CREATE INDEX idx_vehicles_exit_time ON vehicles(exit_time);

-- Plate number search
CREATE INDEX idx_vehicles_plate ON vehicles(plate_number);

-- Transaction date queries
CREATE INDEX idx_transactions_created ON transactions(created_at);

-- Foreign key indexes (automatically created)
-- parking_spots.vehicle_id
-- vehicles.parking_spot_id
-- transactions.vehicle_id
```

## Summary Statistics

### Current State (After Seeding)
```
┌──────────────────────────┬─────────┐
│ Metric                   │ Value   │
├──────────────────────────┼─────────┤
│ Total Parking Spots      │ 20      │
│ Available Spots          │ 15      │
│ Occupied Spots           │ 5       │
│ Active Vehicles          │ 5       │
│ Total Transactions       │ 10      │
│ Today's Transactions     │ 7       │
│ Yesterday's Transactions │ 3       │
│ Total Revenue            │ 36.000  │
│ Today's Revenue          │ 26.000  │
│ Average Fee              │ 3.600   │
└──────────────────────────┴─────────┘
```

---

**Database**: PostgreSQL 17  
**Port**: 5438  
**Name**: `parking_dashboard`  
**Tables**: 3 (parking_spots, vehicles, transactions)  
**Foreign Keys**: 3  
**Indexes**: 5+ (including FK indexes)

