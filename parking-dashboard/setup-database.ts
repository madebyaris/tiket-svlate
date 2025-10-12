import postgres from 'postgres';
import { DATABASE_CONFIG } from './database.config';

async function setupDatabase() {
  // Connect to postgres database (default) to create our database
  const sqlDefault = postgres({
    host: DATABASE_CONFIG.host,
    port: DATABASE_CONFIG.port,
    database: 'postgres', // Connect to default postgres database
    username: DATABASE_CONFIG.user,
    password: DATABASE_CONFIG.password,
  });

  try {
    console.log('🔍 Checking if database exists...\n');

    // Check if database exists
    const dbExists = await sqlDefault`
      SELECT 1 FROM pg_database WHERE datname = ${DATABASE_CONFIG.database}
    `;

    if (dbExists.length > 0) {
      console.log(`✅ Database '${DATABASE_CONFIG.database}' already exists\n`);
    } else {
      console.log(`📦 Creating database '${DATABASE_CONFIG.database}'...`);
      
      // Create database
      await sqlDefault.unsafe(`CREATE DATABASE ${DATABASE_CONFIG.database}`);
      
      console.log(`✅ Database '${DATABASE_CONFIG.database}' created successfully!\n`);
    }

    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('📊 Database Configuration:');
    console.log(`   Host: ${DATABASE_CONFIG.host}`);
    console.log(`   Port: ${DATABASE_CONFIG.port}`);
    console.log(`   Database: ${DATABASE_CONFIG.database}`);
    console.log(`   User: ${DATABASE_CONFIG.user}`);
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

    console.log('✨ Setup complete!\n');
    console.log('📝 Next steps:');
    console.log('   1. Run seed: bun run src/lib/server/db/seed.ts');
    console.log('   2. Start dev: bun run dev');
    console.log('   3. Open: http://localhost:5173\n');

  } catch (error) {
    console.error('❌ Error setting up database:', error);
    console.log('\n💡 Troubleshooting:');
    console.log('   1. Make sure PostgreSQL is running (DBngin)');
    console.log('   2. Check port 5438 is correct');
    console.log('   3. Verify username/password in database.config.ts');
    console.log('   4. Make sure you have permission to create databases\n');
    throw error;
  } finally {
    await sqlDefault.end();
  }
}

// Run setup
setupDatabase();

