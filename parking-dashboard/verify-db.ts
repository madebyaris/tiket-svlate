import { Database } from 'bun:sqlite';

const db = new Database('./parking.db');

console.log('🔍 Verifying Database...\n');

// Check parking spots
const spotsResult = db.query('SELECT COUNT(*) as count FROM parking_spots').get() as { count: number };
console.log(`✅ Parking spots: ${spotsResult.count}`);

// Check vehicles
const vehiclesResult = db.query('SELECT COUNT(*) as count FROM vehicles').get() as { count: number };
console.log(`✅ Vehicles: ${vehiclesResult.count}`);

// Check transactions
const transactionsResult = db.query('SELECT COUNT(*) as count FROM transactions').get() as { count: number };
console.log(`✅ Transactions: ${transactionsResult.count}`);

// Show sample spots
console.log('\n📍 Sample parking spots:');
const spots = db.query('SELECT spot_number, status FROM parking_spots LIMIT 5').all();
console.table(spots);

console.log('\n✨ Database is ready!');

