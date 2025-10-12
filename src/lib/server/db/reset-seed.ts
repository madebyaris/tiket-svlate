import { sql } from './index';
import { seedDatabase } from './seed';

async function resetAndSeed() {
  try {
    console.log('🗑️  Resetting database...\n');

    // Drop tables in correct order (reverse of foreign key dependencies)
    console.log('Dropping tables...');
    await sql`DROP TABLE IF EXISTS transactions CASCADE`;
    await sql`DROP TABLE IF EXISTS vehicles CASCADE`;
    await sql`DROP TABLE IF EXISTS parking_spots CASCADE`;
    console.log('✅ Tables dropped\n');

    // Run seed
    await seedDatabase();

  } catch (error) {
    console.error('❌ Error resetting database:', error);
    throw error;
  }
}

// Run if executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  resetAndSeed();
}

