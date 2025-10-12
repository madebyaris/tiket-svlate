import { sql, initializeDatabase } from './index';

export async function seedDatabase() {
  try {
    console.log('🌱 Starting database seed...\n');

    // Initialize tables first
    await initializeDatabase();

    // Check if already seeded
    const existingSpots = await sql`SELECT COUNT(*) as count FROM parking_spots`;
    const count = parseInt(existingSpots[0].count);

    if (count > 0) {
      console.log('⏭️  Database already seeded with', count, 'parking spots');
      console.log('   Run: bun run src/lib/server/db/reset-seed.ts to reset and reseed\n');
      return;
    }

    // Seed 20 parking spots (A1-A10, B1-B10)
    console.log('📍 Creating 20 parking spots...');
    const spots = [
      ...Array.from({ length: 10 }, (_, i) => `A${i + 1}`),
      ...Array.from({ length: 10 }, (_, i) => `B${i + 1}`)
    ];

    for (const spotNumber of spots) {
      await sql`
        INSERT INTO parking_spots (spot_number, status)
        VALUES (${spotNumber}, 'tersedia')
      `;
    }
    console.log(`✅ Created ${spots.length} parking spots\n`);

    // Create fake active vehicles (5 vehicles currently parked)
    console.log('🚗 Creating fake active vehicles...');
    const fakeVehicles = [
      { plate: 'B 1234 ABC', spot: 'A1', hoursAgo: 2 },
      { plate: 'B 5678 DEF', spot: 'A3', hoursAgo: 1 },
      { plate: 'B 9012 GHI', spot: 'B2', hoursAgo: 4 },
      { plate: 'D 3456 JKL', spot: 'B5', hoursAgo: 0.5 },
      { plate: 'F 7890 MNO', spot: 'A7', hoursAgo: 3 },
    ];

    for (const vehicle of fakeVehicles) {
      // Calculate entry time (hours ago from now)
      const entryTime = new Date();
      entryTime.setHours(entryTime.getHours() - vehicle.hoursAgo);

      // Get spot ID
      const spotResult = await sql`
        SELECT id FROM parking_spots WHERE spot_number = ${vehicle.spot}
      `;
      const spotId = spotResult[0].id;

      // Insert vehicle
      const vehicleResult = await sql`
        INSERT INTO vehicles (plate_number, entry_time, parking_spot_id)
        VALUES (${vehicle.plate}, ${entryTime.toISOString()}, ${spotId})
        RETURNING id
      `;
      const vehicleId = vehicleResult[0].id;

      // Update parking spot status
      await sql`
        UPDATE parking_spots
        SET status = 'terisi', vehicle_id = ${vehicleId}, updated_at = CURRENT_TIMESTAMP
        WHERE id = ${spotId}
      `;

      console.log(`   ✓ ${vehicle.plate} parked at ${vehicle.spot} (${vehicle.hoursAgo}h ago)`);
    }
    console.log(`✅ Created ${fakeVehicles.length} active vehicles\n`);

    // Create fake transaction history (past transactions)
    console.log('📜 Creating fake transaction history...');
    const fakeTransactions = [
      { plate: 'B 1111 AAA', spot: 'A2', entryHours: 10, durationMinutes: 120, fee: 4000 },
      { plate: 'B 2222 BBB', spot: 'A4', entryHours: 8, durationMinutes: 60, fee: 2000 },
      { plate: 'B 3333 CCC', spot: 'A5', entryHours: 7, durationMinutes: 90, fee: 4000 },
      { plate: 'D 4444 DDD', spot: 'A6', entryHours: 6, durationMinutes: 45, fee: 2000 },
      { plate: 'F 5555 EEE', spot: 'B1', entryHours: 5, durationMinutes: 180, fee: 6000 },
      { plate: 'B 6666 FFF', spot: 'B3', entryHours: 4, durationMinutes: 30, fee: 2000 },
      { plate: 'B 7777 GGG', spot: 'B4', entryHours: 3, durationMinutes: 150, fee: 6000 },
      { plate: 'D 8888 HHH', spot: 'B6', entryHours: 25, durationMinutes: 60, fee: 2000 }, // Yesterday
      { plate: 'F 9999 III', spot: 'B7', entryHours: 26, durationMinutes: 90, fee: 4000 }, // Yesterday
      { plate: 'B 0000 JJJ', spot: 'B8', entryHours: 27, durationMinutes: 120, fee: 4000 }, // Yesterday
    ];

    for (const transaction of fakeTransactions) {
      // Calculate times
      const entryTime = new Date();
      entryTime.setHours(entryTime.getHours() - transaction.entryHours);
      
      const exitTime = new Date(entryTime);
      exitTime.setMinutes(exitTime.getMinutes() + transaction.durationMinutes);

      // Create a completed vehicle record
      const vehicleResult = await sql`
        INSERT INTO vehicles (plate_number, entry_time, exit_time, parking_spot_id)
        VALUES (${transaction.plate}, ${entryTime.toISOString()}, ${exitTime.toISOString()}, NULL)
        RETURNING id
      `;
      const vehicleId = vehicleResult[0].id;

      // Create transaction record
      await sql`
        INSERT INTO transactions (
          vehicle_id, plate_number, entry_time, exit_time, 
          duration_minutes, fee, parking_spot_number, created_at
        )
        VALUES (
          ${vehicleId}, ${transaction.plate}, ${entryTime.toISOString()}, 
          ${exitTime.toISOString()}, ${transaction.durationMinutes}, 
          ${transaction.fee}, ${transaction.spot}, ${exitTime.toISOString()}
        )
      `;

      const timeAgo = transaction.entryHours < 24 ? `${transaction.entryHours}h ago` : `${Math.floor(transaction.entryHours / 24)}d ago`;
      console.log(`   ✓ ${transaction.plate} - ${transaction.spot} (${timeAgo}, Rp ${transaction.fee.toLocaleString('id-ID')})`);
    }
    console.log(`✅ Created ${fakeTransactions.length} transaction records\n`);

    // Display summary
    console.log('📊 Database Seed Summary:');
    console.log('   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log(`   📍 Total Parking Spots: ${spots.length}`);
    console.log(`   🟢 Available: ${spots.length - fakeVehicles.length}`);
    console.log(`   🔴 Occupied: ${fakeVehicles.length}`);
    console.log(`   🚗 Active Vehicles: ${fakeVehicles.length}`);
    console.log(`   📜 Transactions: ${fakeTransactions.length}`);
    
    const totalRevenue = fakeTransactions.reduce((sum, t) => sum + t.fee, 0);
    const todayRevenue = fakeTransactions
      .filter(t => t.entryHours < 24)
      .reduce((sum, t) => sum + t.fee, 0);
    
    console.log(`   💰 Total Revenue: Rp ${totalRevenue.toLocaleString('id-ID')}`);
    console.log(`   💵 Today's Revenue: Rp ${todayRevenue.toLocaleString('id-ID')}`);
    console.log('   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
    
    console.log('✨ Database seeding completed successfully!\n');
    console.log('🚀 You can now run: bun run dev');
    console.log('🌐 Then open: http://localhost:5173\n');

  } catch (error) {
    console.error('❌ Error seeding database:', error);
    throw error;
  } finally {
    // Close the connection
    await sql.end();
  }
}

// Run seed if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  seedDatabase();
}
