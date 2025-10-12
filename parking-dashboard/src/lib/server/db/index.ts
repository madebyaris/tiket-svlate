import postgres from 'postgres';
import { DATABASE_CONFIG } from '../../../../database.config';

// Create PostgreSQL connection
export const sql = postgres({
  host: DATABASE_CONFIG.host,
  port: DATABASE_CONFIG.port,
  database: DATABASE_CONFIG.database,
  username: DATABASE_CONFIG.user,
  password: DATABASE_CONFIG.password,
});

// Initialize database tables
export async function initializeDatabase() {
  try {
    // Create vehicles table first (no foreign key dependencies)
    await sql`
      CREATE TABLE IF NOT EXISTS vehicles (
        id SERIAL PRIMARY KEY,
        plate_number VARCHAR(20) NOT NULL,
        entry_time TIMESTAMP NOT NULL,
        exit_time TIMESTAMP,
        parking_spot_id INTEGER,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;

    // Create parking_spots table (references vehicles)
    await sql`
      CREATE TABLE IF NOT EXISTS parking_spots (
        id SERIAL PRIMARY KEY,
        spot_number VARCHAR(10) NOT NULL UNIQUE,
        status VARCHAR(20) NOT NULL DEFAULT 'tersedia',
        vehicle_id INTEGER,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (vehicle_id) REFERENCES vehicles(id) ON DELETE SET NULL
      )
    `;

    // Add foreign key constraint to vehicles table (references parking_spots)
    await sql`
      DO $$
      BEGIN
        IF NOT EXISTS (
          SELECT 1 FROM information_schema.table_constraints 
          WHERE constraint_name = 'vehicles_parking_spot_id_fkey'
        ) THEN
          ALTER TABLE vehicles 
          ADD CONSTRAINT vehicles_parking_spot_id_fkey 
          FOREIGN KEY (parking_spot_id) REFERENCES parking_spots(id) ON DELETE SET NULL;
        END IF;
      END $$;
    `;

    // Create transactions table (references vehicles)
    await sql`
      CREATE TABLE IF NOT EXISTS transactions (
        id SERIAL PRIMARY KEY,
        vehicle_id INTEGER NOT NULL,
        plate_number VARCHAR(20) NOT NULL,
        entry_time TIMESTAMP NOT NULL,
        exit_time TIMESTAMP NOT NULL,
        duration_minutes INTEGER NOT NULL,
        fee INTEGER NOT NULL,
        parking_spot_number VARCHAR(10),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (vehicle_id) REFERENCES vehicles(id) ON DELETE CASCADE
      )
    `;

    console.log('✅ PostgreSQL database tables initialized successfully');
    return true;
  } catch (error) {
    console.error('❌ Error initializing database:', error);
    throw error;
  }
}

// Test database connection
export async function testConnection() {
  try {
    const result = await sql`SELECT NOW() as current_time`;
    console.log('✅ PostgreSQL connection successful:', result[0].current_time);
    return true;
  } catch (error) {
    console.error('❌ PostgreSQL connection failed:', error);
    throw error;
  }
}
