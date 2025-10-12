import { sql, testConnection } from './src/lib/server/db';

async function runTest() {
  console.log('🔍 Testing PostgreSQL connection...\n');

  try {
    // Test connection
    await testConnection();

    // Query data
    console.log('\n📊 Checking database data:\n');

    const spots = await sql`SELECT COUNT(*)::int as count FROM parking_spots`;
    console.log(`✅ Parking Spots: ${spots[0].count}`);

    const vehicles = await sql`SELECT COUNT(*)::int as count FROM vehicles WHERE exit_time IS NULL`;
    console.log(`✅ Active Vehicles: ${vehicles[0].count}`);

    const transactions = await sql`SELECT COUNT(*)::int as count FROM transactions`;
    console.log(`✅ Transactions: ${transactions[0].count}`);

    const revenue = await sql`SELECT COALESCE(SUM(fee), 0)::int as total FROM transactions`;
    console.log(`✅ Total Revenue: Rp ${revenue[0].total.toLocaleString('id-ID')}`);

    console.log('\n🎉 All tests passed!\n');

  } catch (error) {
    console.error('❌ Test failed:', error);
  } finally {
    await sql.end();
  }
}

runTest();

